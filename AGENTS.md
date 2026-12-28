---
description: Project workflow and deployment preferences for Medical Laboratory Simulator
---

# Workspace Agent Rules

## Deployment & Git Policy (Wait for Explicit User Command)

- **Do NOT auto-deploy or auto-push after making changes.** After editing code, run local validation (such as `node --check`), summarize what changed, and stop.
- **Wait for the user's explicit command** before running `firebase deploy`, `git commit`, or `git push`.
- When the user explicitly requests deployment:
  - **"deploy"** or **"push and deploy"**: Bump `?v=` cache-busting query strings in `index.html` for modified assets, deploy to Firebase Hosting (`medical-laboratory-simulator`), and commit + push to GitHub (`origin main`).
  - **"push to GitHub only"**: Commit and push to GitHub (`origin main`) without deploying to Firebase Hosting.

## Project Conventions

- Avoid real commercial/trademarked vendor, analyzer, LIS, or brand names (keep analyzer tiers and vendor labels generic).
- Any edits to `firestore.rules` must be authored through the Firestore security rules specialist workflow.
