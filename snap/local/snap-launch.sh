#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$SNAP"
ELECTRON_BIN="$SNAP/node_modules/electron/dist/electron"

ARGS=("--no-sandbox" "--disable-dev-shm-usage" "--disable-features=HardwareMediaKeyHandling,Translate")
if [[ -n "${WAYLAND_DISPLAY:-}" || "${XDG_SESSION_TYPE:-}" == "wayland" ]]; then
  ARGS+=("--ozone-platform=wayland" "--enable-features=WebRTCPipeWireCapturer" "--enable-webrtc-pipewire-capturer")
else
  ARGS+=("--enable-features=WebRTCPipeWireCapturer")
fi

exec "$ELECTRON_BIN" "${ARGS[@]}" "$APP_DIR" "$@"
