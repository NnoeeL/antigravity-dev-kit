#!/usr/bin/env node
/**
 * Standalone KNN Hand-Sign Dataset Auditor & LOOCV Accuracy Evaluator
 * Usage: node evaluate-knn-dataset.mjs <path-to-dataset.json>
 */

import fs from 'node:fs';
import path from 'node:path';

const datasetPath = path.resolve(process.argv[2] || 'public/models/default-dataset.json');
if (!fs.existsSync(datasetPath)) {
  console.error(`[ERROR] Dataset file not found: ${datasetPath}`);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));
const samples = Array.isArray(raw) ? raw : raw.samples || [];

const EXPECTED_DIM = 63;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const validSamples = [];
const corruptSamples = [];
const labelCounts = {};

samples.forEach((s, idx) => {
  const label = String(s?.label || '').trim().toUpperCase();
  const vec = s?.vector;
  if (
    !label ||
    !Array.isArray(vec) ||
    vec.length !== EXPECTED_DIM ||
    vec.some((v) => typeof v !== 'number' || !Number.isFinite(v))
  ) {
    corruptSamples.push({ index: idx, label: label || 'MISSING' });
    return;
  }
  const norm = Math.hypot(...vec);
  if (norm < 1e-6) {
    corruptSamples.push({ index: idx, label, reason: 'zero-vector' });
    return;
  }
  validSamples.push({ label, vector: vec });
  labelCounts[label] = (labelCounts[label] || 0) + 1;
});

const allLabels = Object.keys(labelCounts).sort();
const presentLetters = ALPHABET.filter((ch) => labelCounts[ch] > 0);
const missingLetters = ALPHABET.filter((ch) => !labelCounts[ch]);
const wordLabels = allLabels.filter((l) => l.length > 1);

function distSq(a, b) {
  let sum = 0;
  for (let i = 0; i < EXPECTED_DIM; i++) {
    const d = a[i] - b[i];
    sum += d * d;
  }
  return sum;
}

function runLOOCV(k = 3) {
  let correct = 0;
  const perClass = {};
  const confusions = {};

  for (const l of allLabels) {
    perClass[l] = { total: 0, correct: 0 };
  }

  for (let i = 0; i < validSamples.length; i++) {
    const test = validSamples[i];
    const neighbors = [];

    for (let j = 0; j < validSamples.length; j++) {
      if (i === j) continue;
      const d = distSq(test.vector, validSamples[j].vector);
      neighbors.push({ label: validSamples[j].label, d });
    }

    neighbors.sort((a, b) => a.d - b.d);
    const topK = neighbors.slice(0, k);
    const votes = {};
    for (const n of topK) {
      const w = 1 / (n.d + 1e-6);
      votes[n.label] = (votes[n.label] || 0) + w;
    }

    let pred = null;
    let bestScore = -1;
    for (const [lbl, score] of Object.entries(votes)) {
      if (score > bestScore) {
        bestScore = score;
        pred = lbl;
      }
    }

    perClass[test.label].total++;
    if (pred === test.label) {
      correct++;
      perClass[test.label].correct++;
    } else {
      const pairKey = `${test.label} -> ${pred}`;
      confusions[pairKey] = (confusions[pairKey] || 0) + 1;
    }
  }

  return {
    k,
    accuracy: validSamples.length ? (correct / validSamples.length) * 100 : 0,
    perClass,
    confusions,
  };
}

console.log('==========================================================');
console.log(' 🤟 KNN HAND-SIGN DATASET AUDIT & LOOCV REPORT');
console.log('==========================================================');
console.log(` Dataset File     : ${datasetPath}`);
console.log(` Total Samples    : ${samples.length} (${validSamples.length} valid, ${corruptSamples.length} corrupt)`);
console.log(` Total Classes    : ${allLabels.length} (${presentLetters.length}/26 letters, ${wordLabels.length} words)`);
console.log(` Missing A-Z      : ${missingLetters.length === 0 ? 'None (All A-Z complete!)' : missingLetters.join(', ')}`);

if (validSamples.length > 1) {
  for (const kVal of [1, 3, 5]) {
    const res = runLOOCV(kVal);
    console.log(` LOOCV Accuracy (k=${kVal}) : ${res.accuracy.toFixed(2)}%`);
    if (kVal === 3) {
      const weak = Object.entries(res.perClass)
        .map(([lbl, st]) => ({ lbl, acc: (st.correct / st.total) * 100, total: st.total }))
        .filter((x) => x.acc < 80)
        .sort((a, b) => a.acc - b.acc);

      console.log('----------------------------------------------------------');
      console.log(` Classes Below 80% Accuracy (k=3): ${weak.length === 0 ? 'None (All >= 80%!)' : weak.length}`);
      for (const w of weak.slice(0, 10)) {
        console.log(`   - ${w.lbl.padEnd(14)} : ${w.acc.toFixed(1)}% (${w.total} samples)`);
      }

      const topConf = Object.entries(res.confusions)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);
      if (topConf.length > 0) {
        console.log(' Top Confusion Pairs (True -> Predicted):');
        for (const [pair, count] of topConf) {
          console.log(`   - ${pair.padEnd(22)} : ${count}x`);
        }
      }
    }
  }
}
console.log('==========================================================');
