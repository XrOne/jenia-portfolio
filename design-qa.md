# Portfolio design QA

Date: 2026-08-27

## Surfaces reviewed

- Desktop: 1440 × 1024
- Mobile: 390 × 844
- Live in-app browser: rendered video and interaction checks
- Headless Chromium: layout, image and runtime checks

## Results

- Hero film autoplays muted, loops, and remains playing when sound is enabled.
- Source video is 3840 × 2160, 30.08 seconds, with its audio track preserved.
- No play button is present; preview controls are limited to expand and sound icons.
- Clicking the hero opens the unfiltered 4K film in a title-free, full-viewport `contain` view.
- Full-screen playback preserves the current timecode and sound state when entering and leaving.
- The fallback poster is a clean film frame with no player chrome.
- No horizontal overflow at either viewport.
- No clipped headings, labels, links, captions or buttons.
- No broken images after lazy-loading traversal.
- No browser console or page runtime errors.
- Desktop and mobile crops keep focal content visible and avoid frame-within-frame truncation.
- Selected-work images are distinct from the visuals used in detailed project sections.
- Jenial and CinemIA read as one suite, with CinemIA clearly marked in development.
- Déclics shows storyboard, final frame, production stages and an enlarged ControlNet workflow crop.
- All 12 portfolio images open in a full-screen viewer without changing their crop.
- The viewer supports close, previous and next controls plus Escape and arrow-key navigation.
- Zoom works through controls, keyboard, wheel and double-click; enlarged images can be dragged or touch-panned.
- The complete Déclics ComfyUI graph loads at 9006 × 2705 and reaches its native detail on desktop and mobile.
- Page scrolling is locked while the viewer is open and restored when it closes.
- Full-screen controls remain reachable at 390 × 844 with no horizontal overflow.

Open P0 issues: none

Open P1 issues: none

Open P2 issues: none

final result: passed
