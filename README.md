# URSABASTIN (`ursabastin.me`) — v0.2.0 (100% Pure Rust)

> Personal product showcase, verified execution dossier, and statutory policies for **URSABASTIN** (`ursabastin.me`), built with **100% Pure Rust (Leptos 0.7 CSR WASM + Trunk + Tailwind CSS Standalone CLI)** — zero Electron, zero Chromium, zero Node.js.

## Architecture & Routes
- `/` — Overview dossier, 3-part framework, expandable product showcase (`BRAIN OS`, `OMNIFLOW PRO v3.0`), 30-day D2C commerce proof archive, active `logs` showcase, and *Wuthering Waves* + viewport-aware loop video.
- `/systems` — Full product breakdowns, verified 30-day D2C proof gallery with lightbox modal, and active showcase.
- `/policies`, `/policies/privacy`, `/policies/terms` — Statutory defense charter and DPDPA 2023 privacy policy.

## Local Development & Build
```bash
# Run local dev server
trunk serve --open

# Build production static + WASM bundle into dist/
trunk build --release

# Lint & format checks
cargo fmt --check
cargo clippy --target wasm32-unknown-unknown -- -D warnings
```

## Deployment
Connected to **Vercel** via GitHub `main` (`vercel.json` + `build-vercel.sh`). Pushing to `main` automatically builds `dist/` with `trunk build --release` and deploys to `ursabastin.me`.
