#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.cargo/bin:$HOME/.local/bin:$PATH"
mkdir -p "$HOME/.local/bin"

# 1. Install Rustup if not present in the Vercel build image
if ! command -v rustup >/dev/null 2>&1; then
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal
  export PATH="$HOME/.cargo/bin:$PATH"
fi

rustup target add wasm32-unknown-unknown

# 2. Install static musl Trunk binary (zero GLIBC dependency on Vercel Amazon Linux)
if ! command -v trunk >/dev/null 2>&1; then
  TRUNK_URL=$(curl -sSf https://api.github.com/repos/trunk-rs/trunk/releases/latest \
    | grep -Eo 'https://[^"]+x86_64-unknown-linux-musl\.tar\.gz' | head -n 1)
  curl -sSfL "$TRUNK_URL" | tar -xz -C "$HOME/.local/bin"
  chmod +x "$HOME/.local/bin/trunk"
fi

# 3. Install static musl Tailwind CSS Standalone CLI (zero Node.js, zero GLIBC issues)
if ! command -v tailwindcss >/dev/null 2>&1; then
  curl -sSfL "https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-x64-musl" \
    -o "$HOME/.local/bin/tailwindcss"
  chmod +x "$HOME/.local/bin/tailwindcss"
fi

# 4. Build Pure Rust WASM + CSS bundle into dist/
trunk build --release
