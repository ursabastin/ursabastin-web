#!/usr/bin/env bash
set -euo pipefail

BIN_DIR="/tmp/ursabastin-bin"
mkdir -p "$BIN_DIR"
export PATH="$BIN_DIR:$HOME/.cargo/bin:$PATH"

# 1. Install Rustup if not present in the Vercel build image
if ! command -v rustup >/dev/null 2>&1; then
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal
  export PATH="$BIN_DIR:$HOME/.cargo/bin:$PATH"
fi

rustup target add wasm32-unknown-unknown

# 2. Install static musl Trunk binary (zero GLIBC dependency on Vercel Amazon Linux)
TRUNK_URL=$(curl -sSf https://api.github.com/repos/trunk-rs/trunk/releases/latest \
  | grep -Eo 'https://[^"]+x86_64-unknown-linux-musl\.tar\.gz' | head -n 1)
curl -sSfL "$TRUNK_URL" | tar -xz -C "$BIN_DIR"
chmod +x "$BIN_DIR/trunk"

# 3. Install static musl Tailwind CSS Standalone CLI (zero Node.js, zero GLIBC issues)
curl -sSfL "https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-x64-musl" \
  -o "$BIN_DIR/tailwindcss"
chmod +x "$BIN_DIR/tailwindcss"

# Verify tools are executable before Trunk runs
"$BIN_DIR/trunk" --version
"$BIN_DIR/tailwindcss" --help | head -n 1

# 4. Build Pure Rust WASM + CSS bundle into dist/
"$BIN_DIR/trunk" build --release
