---
description: Project workflow and deployment preferences for Medical Laboratory Simulator
---

# Workspace Agent Rules

## Deployment & Git Policy (Auto-Deploy After Changes)

- **Automatically deploy and push after making code changes.** After editing code:
  1. Bump `?v=` cache-busting query strings in `index.html` for modified assets (`app.js`, `styles.css`, `firebase-features.js`).
  2. Run local syntax validation (such as `node --check`).
  3. Deploy to Firebase Hosting (`medical-laboratory-simulator`).
  4. Commit and push to GitHub (`origin main`).

## Project Conventions

- Avoid real commercial/trademarked vendor, analyzer, LIS, or brand names (keep analyzer tiers and vendor labels generic).
- Any edits to `firestore.rules` must be authored through the Firestore security rules specialist workflow.
