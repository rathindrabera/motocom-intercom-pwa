# MotoCom

**MotoCom** is a lightweight, offline-first Progressive Web App (PWA) bike intercom built for both Android and iOS riders. It delivers real-time voice communication over mobile data using WebRTC, with a manual **Hotspot / LAN SDP pairing fallback** for low-signal or offline rides.

**Live Demo:** [https://rathindrabera.github.io/motocom/](https://rathindrabera.github.io/motocom/)

---

## Purpose
Dedicated helmet intercom hardware can be expensive and ecosystem-locked, while standard calling apps don't always suit glove-friendly riding controls. MotoCom gives riders a quick, installable browser-based intercom with no app-store install required.

## Key Features
- **Cross-Platform PWA:** Runs on Android Chrome and iOS Safari; installable via `manifest.webmanifest` and `sw.js`.
- **Glove-Friendly Riding UI:** Dark-mode interface with large Push-to-Talk (PTT) and Open-Mic controls.
- **Online WebRTC Mode:** Uses PeerJS signaling and Google's public STUN server (`stun.l.google.com:19302`) for direct peer-to-peer audio via a shared room code.
- **Offline Hotspot / LAN Fallback:** Manual SDP exchange when mobile data is unavailable and both phones share a local hotspot.
- **Built-in Audio DSP & Recovery:** 180 Hz high-pass wind filter, gain control, dynamics compressor, live RTT stats, and automatic ICE restart watchdogs.
- **Ride Utilities:** Screen Wake Lock support and an editable emergency `tel:` call button.

---

## Setup & Deployment (GitHub Pages)
1. Create a **Public** repository named `motocom` on GitHub.
2. Upload `index.html`, `manifest.webmanifest`, `sw.js`, and `README.md` to the root of the repository.
3. In GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Wait ~1–2 minutes and open `https://rathindrabera.github.io/motocom/`.

---

## How to Use
### Online Mode (Cell Signal Available)
1. Open the app on both phones and grant **microphone permissions**.
2. Enter the same unique room code (e.g., `RB-RIDE-99`) on both devices.
3. One rider taps **Host Room**; the other taps **Join Room**.
4. Hold **PTT** or toggle **Open-Mic**. Keep **Wake Lock** enabled on iOS Safari to reduce background suspension.

### Offline / Dead Zone Mode (Hotspot LAN)
1. Turn on a mobile hotspot on one phone and connect the other phone to it.
2. Switch MotoCom to **Hotspot LAN** mode.
3. Exchange the generated SDP offer/answer to connect directly without internet access.

---

## Author
Built by [Rathindra Bera](https://github.com/rathindrabera)
