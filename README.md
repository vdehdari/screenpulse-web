# ScreenPulse web

Browser app: https://vdehdari.github.io/screenpulse-web/

On iPhone, open the website in Safari and choose **Share → Add to Home Screen**. No Apple Developer membership or computer connection is required.

Choose **Add screenshot** to read a photo automatically on this device. Review the populated details, tap the category to change it, then select **Save capture**. Leave the filing switch on to add the photo to the suggested collection. Tap a date when several interpretations are possible. You can open the saved capture to send a reviewed contact or event to another app.

The published app includes local printed-English OCR, explicit camera/photo capture, reviewed contact/calendar files, manual file backups, browser passcode controls and visible-page reminders. Open **Settings → Browser features & alternatives** for instructions and platform differences. Apple-only services are replaced by these browser paths; browser storage is not encrypted by the screen passcode and does not automatically synchronize between devices.

This repository contains only the compiled website in `site/`, licensing notices, a live-site check and its GitHub Pages deployment workflow. Development source, native/server code, signing credentials, advertising projects and personal captures remain separate. The public website does not upload your images for OCR.

`site/build.json` records the source revision, version, base path and build time. The deployment workflow verifies the actual published welcome screen and checks that the bundled fictional receipt is read automatically, filed and available after a reload.
