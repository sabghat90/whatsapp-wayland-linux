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

## Disclaimer

Unofficial community wrapper around `web.whatsapp.com`. Not affiliated with or endorsed by Meta Platforms, Inc. or WhatsApp LLC.

## License

MIT
