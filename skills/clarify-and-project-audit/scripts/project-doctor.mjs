#!/usr/bin/env node
/**
 * Project Doctor (project-doctor.mjs)
 * Zero-dependency repository health, cloud-sync conflict, Python shadowing,
 * and environment auditor for Antigravity / Gemini Desktop.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const targetDir = path.resolve(process.argv[2] || '.');
const hostname = os.hostname();

const IGNORED_DIRS = new Set([
  'node_modules', '.git', '.next', 'dist', 'build', 'vendor',
  '__pycache__', '.venv', 'venv', '.wrangler', '.pytest_cache'
]);

const PYTHON_STDLIB_SHADOW_NAMES = new Set([
  'math.py', 'random.py', 'json.py', 'datetime.py', 'os.py', 'sys.py',
  'time.py', 're.py', 'socket.py', 'http.py', 'email.py', 'csv.py',
  'string.py', 'collections.py', 'pathlib.py', 'typing.py', 'unittest.py'
]);

const SECRET_PATTERNS = [
  { name: 'Groq API Key', regex: /\bgsk_[A-Za-z0-9]{20,}\b/ },
  { name: 'Google Gemini API Key', regex: /\bAIzaSy[A-Za-z0-9_-]{30,}\b/ },
  { name: 'Meta Graph Access Token', regex: /\bEAA[A-Za-z0-9]{40,}\b/ },
  { name: 'OpenAI API Key', regex: /\bsk-(?:proj-)?[A-Za-z0-9]{25,}\b/ }
];

const conflictFiles = [];
const shadowFiles = [];
const secretLeaks = [];
let totalFiles = 0;

function walk(dir, depth = 0) {
  if (depth > 4) return;
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(targetDir, fullPath);

    if (entry.isDirectory()) {
      walk(fullPath, depth + 1);
    } else if (entry.isFile()) {
      totalFiles++;

      // 1. Cloud sync conflict detection (OneDrive *-Legion, *-<hostname>, * (1).ext, *-conflict*)
      const escapedHost = hostname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const conflictRegex = new RegExp(
        `(-Legion|-${escapedHost}|\\s+\\(\\d+\\)|-conflict|\\s+copy)(?=\\.[^.]+$|$)`,
        'i'
      );
      if (conflictRegex.test(entry.name)) {
        conflictFiles.push(relPath);
      }

      // 2. Python stdlib shadowing detection
      if (PYTHON_STDLIB_SHADOW_NAMES.has(entry.name.toLowerCase())) {
        shadowFiles.push(relPath);
      }

      // 3. Hardcoded secret scan on code files (skip .env)
      if (
        !entry.name.startsWith('.env') &&
        /\.(js|mjs|ts|tsx|py|php|html|json)$/i.test(entry.name) &&
        !entry.name.endsWith('lock.json')
      ) {
        try {
          const stat = fs.statSync(fullPath);
          if (stat.size < 250_000) {
            const content = fs.readFileSync(fullPath, 'utf8');
            for (const pat of SECRET_PATTERNS) {
              if (pat.regex.test(content)) {
                secretLeaks.push(`${relPath} (${pat.name})`);
              }
            }
          }
        } catch {}
      }
    }
  }
}

walk(targetDir);

const hasFile = (name) => fs.existsSync(path.join(targetDir, name));
const stacks = [];
if (hasFile('package.json')) stacks.push('Node.js');
if (hasFile('composer.json')) stacks.push('PHP/Laravel');
if (hasFile('pyproject.toml') || hasFile('requirements.txt')) stacks.push('Python');
if (hasFile('firebase.json') || hasFile('firestore.rules')) stacks.push('Firebase');
if (hasFile('manifest.webmanifest') || hasFile('sw.js')) stacks.push('PWA');
if (hasFile('public/manifest.json')) stacks.push('Chrome Extension MV3');

console.log('====================================================');
console.log(` 🩺 PROJECT DOCTOR REPORT: ${path.basename(targetDir)}`);
console.log('====================================================');
console.log(` Path          : ${targetDir}`);
console.log(` Detected Stack: ${stacks.length ? stacks.join(' + ') : 'Generic / Plain Files'}`);
console.log(` Scanned Files : ${totalFiles} (excluding node_modules/vendor/dist)`);
console.log('----------------------------------------------------');

// Environment & Dependencies Check
const setupNotes = [];
if (hasFile('.env.example') && !hasFile('.env') && !hasFile('.env.local')) {
  setupNotes.push('Missing .env file (.env.example exists -> copy to .env)');
}
if (hasFile('package.json') && !hasFile('node_modules')) {
  setupNotes.push('Missing node_modules/ -> run: npm.cmd install');
}
if (hasFile('composer.json') && !hasFile('vendor')) {
  setupNotes.push('Missing vendor/ -> run: composer install (or use UI-Only Preview mode)');
}

console.log(` [1] Setup & Env Checks       : ${setupNotes.length === 0 ? '✅ OK' : `⚠️  ${setupNotes.length} issue(s)`}`);
for (const n of setupNotes) console.log(`     - ${n}`);

console.log(` [2] Cloud Sync Conflicts     : ${conflictFiles.length === 0 ? '✅ Clean (0 conflict files)' : `⚠️  ${conflictFiles.length} duplicate file(s)`}`);
for (const c of conflictFiles) console.log(`     - ${c}`);

console.log(` [3] Python Module Shadowing  : ${shadowFiles.length === 0 ? '✅ Clean' : `❌ ${shadowFiles.length} shadowing file(s) found!`}`);
for (const s of shadowFiles) console.log(`     - ${s} (shadows Python built-in module, rename it!)`);

console.log(` [4] Hardcoded API Key Scan   : ${secretLeaks.length === 0 ? '✅ Clean' : `❌ ${secretLeaks.length} potential leaked key(s)!`}`);
for (const l of secretLeaks) console.log(`     - ${l}`);

console.log('====================================================');
