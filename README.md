# MotoCom

**MotoCom** is a lightweight, offline-first Progressive Web App (PWA) bike intercom built for both Android and iOS riders. It delivers real-time voice communication over mobile data using WebRTC, with a manual **Hotspot / LAN SDP pairing fallback** for low-signal or offline rides.

**Live Demo:** [https://rathindrabera.github.io/motocom-intercom-pwa/](https://rathindrabera.github.io/motocom-intercom-pwa/)

---

## Purpose
Dedicated helmet intercom hardware can be expensive and ecosystem-locked, while standard calling apps don't always suit glove-friendly riding controls. MotoCom gives riders a quick, installable browser-based intercom with no app-store install required.

## Key Features
- **Cross-Platform PWA:** Runs on Android Chrome and iOS Safari; installable via `manifest.webmanifest`, `sw.js`, and 192×192 / 512×512 PNG icons.
- **Glove-Friendly Riding UI:** Dark-mode interface with large Push-to-Talk (PTT) and Open-Mic controls.
- **Online WebRTC Mode:** Uses PeerJS signaling and Google's public STUN server (`stun.l.google.com:19302`) for direct peer-to-peer audio via a shared room code.
- **Offline Hotspot / LAN Fallback:** Manual SDP exchange when mobile data is unavailable and both phones share a local hotspot.
- **Built-in Audio DSP & Recovery:** 180 Hz high-pass wind filter, gain control, dynamics compressor, live RTT stats, and automatic ICE restart watchdogs.
- **Ride Utilities:** Screen Wake Lock support and an editable emergency `tel:` call button.

---

## Setup & Deployment (GitHub Pages)
1. Upload `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, and `README.md` to the root of your `motocom-intercom-pwa` repository.
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Wait ~1–2 minutes and open `https://rathindrabera.github.io/motocom-intercom-pwa/`.

---

## Author
Built by [Rathindra Bera](https://github.com/rathindrabera)
