---
name: local-vision-mediapipe-builder
description: >-
  Use this skill when building or auditing real-time Computer Vision / MediaPipe applications
  that run 100% locally (Chrome Extension Manifest V3, Web Canvas/Photobooth apps, or Python desktop
  apps). Covers 21-point hand landmark normalization, lightweight KNN/RandomForest classifiers,
  stability smoothing buffers, dataset health & LOOCV accuracy audits, and Chrome MV3 Shadow DOM + IIFE bundling.
---

# 100% Local Vision & MediaPipe Builder (Web, Chrome MV3 & Python)

This skill provides a complete engineering playbook for building **zero-server, zero-latency Computer Vision applications** using `@mediapipe/tasks-vision` (HandLandmarker / FaceLandmarker) in the browser, Chrome Extensions (Manifest V3), and Python desktop apps.

## Bundled Evaluation Script (`./scripts/`)
- **Standalone KNN & Landmark Dataset Evaluator**: [scripts/evaluate-knn-dataset.mjs](./scripts/evaluate-knn-dataset.mjs)
  - Audits any 21-point / 63-D hand-landmark JSON dataset (`default-dataset.json`) for:
    1. A–Z alphabet and word label completeness
    2. Corrupt samples (`NaN`, `null`, wrong vector dimension, zero vectors, class imbalance)
    3. **Leave-One-Out Cross-Validation (LOOCV)** overall accuracy, per-class accuracy, low-performing classes (`< 80%`), and top confusion pairs across multiple `k` values (`k = 1, 3, 5`).

```powershell
node "$HOME\.gemini\config\plugins\farrel-dev-kit\skills\local-vision-mediapipe-builder\scripts\evaluate-knn-dataset.mjs" ./public/models/default-dataset.json
```

---

## 1. 21-Point Hand Landmark Normalization (Translation & Scale Invariant)

To make hand gesture / sign language recognition (SIBI / BISINDO / ASL) invariant to hand position and camera distance (`LANDMARK_COUNT = 21`, `FEATURE_DIMENSION = 63`):
1. **Wrist Translation (Index 0 -> Origin)**:
   - Subtract the wrist `(x0, y0, z0)` coordinates from all 21 landmarks so landmark `0` is always at `(0, 0, 0)`.
2. **Scale Normalization (Max Euclidean Distance)**:
   - Compute the maximum Euclidean distance `maxDist = max(hypot(dx, dy, dz))` from the wrist across all 21 points.
   - Divide every relative coordinate by `maxDist` (fallback to `1` if `maxDist < 1e-6`).
3. **Output**: A flat 63-element vector in `[-1, 1]` ready for sub-5ms KNN or RandomForest classification.

---

## 2. Fast Classification (<5ms) & Stability Smoothing Buffer

Raw frame-by-frame predictions flicker when the hand moves between signs. Always pair the classifier with a `StabilityBuffer`:
1. **Distance-Weighted KNN Classifier**:
   - Vote weight per neighbor: `weight = 1 / (distanceSq + 1e-6)`.
   - Reject out-of-distribution poses if `bestDistance > maxDistance` or `confidence < minConfidence`.
2. **Sliding Window Consensus (`StabilityBuffer`)**:
   - Maintain a circular buffer of the last `windowSize` frames (`6–12` frames).
   - Only commit a label to the output transcript when it appears at least `minConsensus` times inside the window, and enforce `cooldownMs` (e.g. `1000ms`) before allowing the same label to repeat consecutively.

---

## 3. Chrome Extension Manifest V3 + Local MediaPipe Rules

When deploying MediaPipe inside a Chrome MV3 Content Script (e.g. for Google Meet, WhatsApp Web, or Umingle):
1. **Bundle Content Script as a Self-Contained IIFE**:
   - Chrome MV3 content scripts do not allow top-level ES module `import` statements without dynamic shims. Use a dedicated Vite build script (`format: 'iife'`, `inlineDynamicImports: true`) to produce a single `dist/content.js`.
2. **100% Local WASM & `.task` Models**:
   - Bundle `wasm/*` and `models/*.task` inside `public/`, expose them in `manifest.json` under `web_accessible_resources`, and load them via `chrome.runtime.getURL('wasm')`.
   - Set MV3 CSP: `"extension_pages": "script-src 'self' 'wasm-unsafe-eval'; object-src 'self'"`.
3. **Shadow DOM UI Isolation**:
   - Mount the floating overlay inside `host.attachShadow({ mode: 'open' })` with `:host { all: initial; }` so the host website's CSS never collides with your overlay.
4. **Strictly Monotonic Video Timestamps**:
   - MediaPipe `VIDEO` mode throws if two frames share the same timestamp. Always enforce:
     `const safeTs = timestampMs <= this.lastTs ? this.lastTs + 1 : timestampMs;`
     before calling `landmarker.detectForVideo(videoEl, safeTs)`.

---

## 4. Center-Cover Canvas Cropping & AR Face Sticker Math

When building Web Photobooths with `@mediapipe/tasks-vision` (`FaceLandmarker`):
1. Transform normalized video landmarks `(0..1)` through the **center-cover crop rectangle** (`sx, sy, sw, sh`) to target canvas pixel coordinates before applying horizontal mirror (`canvasWidth - x`).
2. Compute inter-ocular distance (`Math.hypot(rightEye.x - leftEye.x, rightEye.y - leftEye.y)`) and head tilt angle (`Math.atan2(dy, dx)`) so AR stickers (glasses, cat ears, crowns, blush) scale and rotate naturally with the user's head.
