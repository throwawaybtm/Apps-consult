# SITARI demo video

A walkthrough of the finished SI-TARI DISKUM app with Indonesian captions, subtle sound effects and quiet music (82 seconds, 1920 × 1080, 30 fps), built with Remotion from the real app's screens (fictional data) in `../presentation/assets/`. It is **our own deliverable** (Remotion licence: see CLAUDE.md, "Optional: demo video"); do not build Remotion into the client's app.

Output: `out/sitari-demo.mp4` (committed; re-render it with the command below after any change).

## Rules it follows

- Only features that exist in the PRD (`../prd.md`); F-numbers are shown as chips on the screen scenes.
- Story for everyone: guest, meeting, report. Finished-product tone, no pricing.
- Fictional data only: the screenshots come from SITARI's local preview with a fictional seed (see `../presentation/README.md`); the closing caption says so.
- Colours and font follow `../DESIGN.md` (Plus Jakarta Sans, the app's own font; TrueType files in `public/fonts/`, SIL OFL).

## Storyboard

See `storyboard.md`.

## Sound

Subtle effects and quiet music (music about −21 dB, faded in and out); the video works the same on mute. Every sound is **CC0**, so **no credits are needed** (`npm run sfx -- status sitari` says so). Source pages and credit lines are in `public/sfx/credits.json`; cues and volumes are in `src/sfx.ts`.

| Moment | Sound | Creator | License |
|---|---|---|---|
| Each scene change (12) | Whoosh #1 | Kinoton | CC0 |
| A card or screenshot arriving (7 cues) | Pop 2 | greenvwbeetle | CC0 |
| Moving to the next workflow tab (2 cues) | Soft UI Button Click | Jummit | CC0 |
| Validation and the finished archive | [UI Sound] Approval - High Pitched Bell Synth | GabFitzgerald | CC0 |
| Closing screen | gentle chime tree | johnnyguitar01 | CC0 |
| Whole video (faded in and out, trimmed from 118 s) | April Showers | kjartan_abel | CC0 |

Add sounds only with `npm run sfx` (never by hand). If a CC BY sound is ever used, the video needs a credits end card that reads `credits.json`, or the sound must be swapped for a CC0 one.

## Commands

Run these from this folder (`projects/sitari/video`).

```bash
# after the screenshots change: copy the shots the scenes use
for f in dashboard tld-form tdd-form buku-tamu visit-konfirmasi-bottom-crop visit-disposisi-crop visit-kedatangan-crop visit-sppd-crop visit-selesai-crop jadwal-rapat kalender-agenda-crop presensi-qr-crop e-notula-crop lainnya m-tdd-form m-presensi; do cp ../presentation/assets/$f.webp public/shots/; done
# then crop the room-booking part of the NOTIFIKASI tab (leaves out the simulated "sent" lines)
python -I make-booking-shot.py
```

```bash
# check a key frame (scene id and frame number)
npm run video:still -- src/index.ts S6Konfirmasi out/check.png --frame=160 --public-dir=$PWD/public --bundle-cache=false
```

```bash
# render the full video
npm run video -- src/index.ts SitariDemo out/sitari-demo.mp4 --public-dir=$PWD/public --bundle-cache=false
```

Remotion Studio cannot be viewed from a cloud session; use stills instead.

## Windows PC without a preinstalled headless Chromium

Point Remotion at the installed Google Chrome:

```bash
REMOTION_BROWSER_EXECUTABLE="C:/Program Files/Google/Chrome/Application/chrome.exe" npm run video -- src/index.ts SitariDemo out/sitari-demo.mp4 --chrome-mode=chrome-for-testing --public-dir=$PWD/public --bundle-cache=false
```
