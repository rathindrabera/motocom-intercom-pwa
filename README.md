# MotoCom

**MotoCom** is a lightweight, offline-first Progressive Web App (PWA) bike intercom built for both Android and iOS riders. It delivers real-time voice communication over mobile data using WebRTC, with a manual **Hotspot / LAN SDP pairing fallback** for low-signal or offline rides.

**Live Demo:** [https://rathindrabera.github.io/motocom-intercom-pwa/](https://rathindrabera.github.io/motocom-intercom-pwa/)

---

## Key Features
- **Rider Name & Shared Room Roster:** Prompts for your name on first visit (stored in `localStorage`) and shows the live list of everyone in the room to **both** the host and all joined riders (with a `(You)` tag). Also syncs rider names over `RTCDataChannel` in Hotspot LAN mode.
- **Cross-Platform PWA:** Runs on Android Chrome and iOS Safari; installable via `manifest.webmanifest`, `sw.js`, and 192×192 / 512×512 PNG icons.
- **Glove-Friendly Riding UI:** Dark-mode interface with large Push-to-Talk (PTT), Open-Mic controls, and clear active focus states on Host / Join buttons.
- **Online WebRTC Mode:** Uses PeerJS signaling and Google's public STUN server (`stun.l.google.com:19302`).
- **Offline Hotspot / LAN Fallback:** Manual SDP exchange when mobile data is unavailable.

---

## Author
Built by [Rathindra Bera](https://github.com/rathindrabera)
