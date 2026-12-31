# whatsapp-wayland

> A lightweight, unofficial WhatsApp Web desktop client for Linux built for **native Wayland** with zero DOM injection.

![Platform](https://img.shields.io/badge/platform-Linux%20(Wayland%20%7C%20X11)-informational)
![Electron](https://img.shields.io/badge/electron-37-47848F)
![Snap](https://img.shields.io/badge/snap-core24%20%7C%20strict-82BEA0)
![License](https://img.shields.io/badge/license-MIT-blue)

[![Get it from the Snap Store](https://snapcraft.io/en/light/install.svg)](https://snapcraft.io/whatsapp-wayland)

[![whatsapp-wayland](https://snapcraft.io/whatsapp-wayland/badge.svg)](https://snapcraft.io/whatsapp-wayland)
[![whatsapp-wayland](https://snapcraft.io/whatsapp-wayland/trending.svg?name=0)](https://snapcraft.io/whatsapp-wayland)

![WhatsApp Wayland screenshot](assets/screenshot.png)

## Why `whatsapp-wayland`?

Many unofficial Linux Electron wrappers default to XWayland (causing blurry text on fractional scaling), stay on older bases (`core18`/`core20`/`core22`), inject brittle CSS/JS into the page, or burn CPU in the background. `whatsapp-wayland` is built differently:

- **Native Wayland + PipeWire ready:** Launches with `--ozone-platform=wayland` and `WebRTCPipeWireCapturer` on `core24` + `extensions: [gnome]` for crisp rendering at 125%/150% scaling.
- **Zero DOM injection:** Uses Electron 37's `BaseWindow` + separate `WebContentsView`s — **0** calls to `executeJavaScript` or `insertCSS` — so WhatsApp Web updates won't break the app.
- **Hardened & strictly confined:** Snap `confinement: strict` on Ubuntu 24.04 (`core24`), plus renderer hardening (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`), explicit host allowlist (`ALLOWED_HOST_SUFFIXES`), and explicit permission allowlist (`ALLOWED_PERMISSIONS`). External links open safely in your default browser.
- **Ultra-low background CPU:** `backgroundThrottling: true` drops live CPU from **43.2%** (open) down to **0.5%** in the tray while keeping live notifications working.
- **Lean, modern package:** Trimmed Electron 37.10.3 build (~**102 MB** `.snap`) sharing the host `gnome-46-2404` and `mesa-2404` runtimes.

## Features

- **Native Wayland support** (`core24` + `extensions: [gnome]` for Snap packaging)
- **Zero DOM injection** — uses Electron `BaseWindow` with separate `WebContentsView`s for the custom title bar and WhatsApp Web
- **GNOME-matching custom title bar** — right-side **Minimize / Maximize / Close** and **Always-on-top pin**, left-side **Back / Forward / Reload**
- **Unread count & tray badge** — parses `(N)` from the page title, updates the tray tooltip, and renders a red unread dot
- **Keep screen awake** (`powerSaveBlocker`) toggle
- **Persistent zoom** (`Ctrl+=` / `Ctrl+-` / `Ctrl+0`)
- **Clear Cache & Log Out** — resets `persist:whatsapp` storage and HTTP cache with confirmation
- **Launch at login + start minimized** *(source install)*

## Run from Source

```bash
git clone https://github.com/sabghat90/whatsapp-wayland-linux.git
cd whatsapp-wayland-linux
npm install
./launch.sh
```

## Build & Publish Snap

```bash
snapcraft pack
snapcraft login
snapcraft register whatsapp-wayland
snapcraft upload --release=edge whatsapp-wayland_1.0.0_amd64.snap
```

## Resource Usage (Measured)

Measured on a 4-core Linux Wayland system (real RAM from cgroup v2 `memory.stat` `anon` + `shmem`; CPU from a 2s `/proc` sample on a 400% max 4-core scale) with `backgroundThrottling: true` enabled:

| State | Processes | Real RAM | Live CPU% |
| :--- | ---: | ---: | ---: |
| **Open (active window)** | 8 | 611.4 MiB | 43.2% |
| **Closed to tray (background)** | 8 | 613.9 MiB | **0.5%** |

> Across all 6 `*-wayland` snaps running simultaneously, closing them to the tray dropped combined live CPU from **51.3% → 2.6%** (~95% reduction, <0.7% of total 4-core capacity).

## Disclaimer

Unofficial community wrapper around `web.whatsapp.com`. Not affiliated with or endorsed by Meta Platforms, Inc. or WhatsApp LLC.

## License

MIT
