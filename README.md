# Permission Lens

A small, client-side Android browser permission checker. It demonstrates transparent permission handling and a user-initiated camera test. It does not collect or transmit data.

## Features

- Reports whether the page is in a secure context.
- Displays browser-reported camera and notification permission states when supported.
- Starts a camera preview only after the user taps **Ask to use camera** and accepts the browser prompt.
- Stops camera tracks when the user taps **Stop camera** or leaves the page.
- Explains why a web page cannot inspect chats from other Android apps.
- Makes no analytics, storage, or network requests from application code.

## Run it

Open `index.html` for the permission overview. Camera testing requires HTTPS (or localhost) in a compatible browser. To publish it as a link, create a GitHub repository, add these files, then enable GitHub Pages for the repository's main branch and root folder. Use the HTTPS Pages URL on the Android device.

## Manual test checklist

1. Open the HTTPS page on Android Chrome and verify the secure context check is positive.
2. Tap **Ask to use camera**. Confirm Android/browser displays a permission prompt and no camera starts before consent.
3. Allow access and confirm a live preview appears. Tap **Stop camera** and confirm the preview ends.
4. Reload and deny camera access. Confirm the page reports denial and offers no bypass.
5. In Chrome site settings, change camera access and tap **Refresh checks**. Confirm the displayed state updates where supported.
6. Open over plain HTTP on a non-localhost host. Confirm camera API reports unavailable or secure context is flagged.
7. Confirm the page never asks for chat, SMS, contacts, or microphone access.
8. Test keyboard navigation and a narrow mobile viewport; buttons must remain usable and focus visible.

Permission labels are browser-reported signals, not a complete device security verdict. Browser support for querying individual permission states varies.

## CV description

**Permission Lens — Android browser security demo** · Built a privacy-first, mobile web tool that surfaces browser permission states and demonstrates user-consented camera access with explicit start/stop controls. Documented secure-context requirements, platform limits, and a manual security test plan. Implemented in vanilla HTML, CSS, and JavaScript for GitHub Pages.

## License

MIT. See `LICENSE`.
