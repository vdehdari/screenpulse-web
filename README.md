# ScreenPulse web

Browser app: https://vdehdari.github.io/screenpulse-web/

On iPhone, open the website in Safari and choose **Share → Add to Home Screen**. No Apple Developer membership or computer connection is required.

**Add screenshot** reads a picture on your device. ScreenPulse highlights its best match among ten category icons. Tap another icon to see its fields without scanning again. Tap the title or any detail to edit it, or open **Edit details** for optional fields. **Add photos** combines another angle or a close-up with the same card.

**Event** is for something you attend. **Reminder** is for a task or deadline. A document with a labeled expiry date suggests a reminder for that date. Check any ambiguous dates before saving. A coverage certificate with only an effective date stays a note.

For an appointment with a date, choose **Save & add to Calendar**. For a named contact, choose **Save & add to Contacts**. Check the details and confirm, then open the downloaded file and finish importing it in the destination app. **Save capture** keeps the card in ScreenPulse without exporting it. You can export from the saved card later.

Tap a suggested time to correct it or enter a range. You can keep a time without a date and choose a day later. Parking passes can include a plate, zone, space and expiry. Switch categories during photo review without losing your corrections. **Preview sharing** on the review screen or a saved capture lets you select fields and edit the final message. Check it for personal details before sending.

Finished appointments leave Today at the end of the event and remain editable in Inbox. Overdue tasks stay visible.

Use **Add photos** for more angles on a single card. Repeated files on that card are skipped. Pair garage signs with **Find my car**, or combine a garment and its tag. A reviewed contact or appointment can be saved and exported in one step.

**Save & compare prices** searches a sample of recent products at four Canadian stores. The photos and search terms stay on your device. Confirm currency, variant, shipping and taxes before buying. **Track this option** checks a selected listing while the app is open and catches up when you return. Check **Watch** for price drops. Closed-app alerts are unavailable here.

Open **Settings → About ScreenPulse** to see the version, build number and short web revision. **Copy version** gives you a short line for bug reports, even when you are using a saved offline copy.

## Use your saved cards

- **Today → Ask my cards** searches saved text, photo labels, tags and dates on your device. Try “Where did I park?”, “What can I still return?”, “Receipts last month”, “Warranties expiring soon” or “When is my next dentist appointment?” The search understands common English phrases. To find a blue jacket without readable text, add a color or style tag.
- **Today → Shopping** highlights confirmed return and warranty dates over the next 30 days and lower prices from your last successful checks. **Past events** keeps completed visits out of your action list.
- **Check scan sources** opens field ratings during photo review. Tap a field to see the original, with a close-up when its location is available. A strong reading can still be wrong. Use **Edit details** to correct it.
- After saving a matching update, open **Review changes**. Compare the two cards, keep the existing time or select a new one, then confirm **Combine cards**. The original keeps its edits, attachments and update history. The second card moves to Archived. Check Calendar separately if you already added the event. Importing another calendar file can create a duplicate.
- **Find my car → Pin my location** uses your position at the time you tap it. Save the pin only if you are beside your car. GPS can drift indoors, so keep the garage and level photos. You can enter coordinates by hand or remove the pin. Opening walking directions sends the destination to the selected map provider.
- **Plans → Review itinerary** suggests groups of travel cards with a matching reference or shared location clues and nearby dates. Check each stop and rename the trip before saving it. Later bookings can be added to the same itinerary.
- **Preview sharing → Hide sensitive lines** removes flagged lines from a message. For a photo, choose **Share a redacted copy → Hide sensitive details**, check the masks and generate a flattened preview. Detection can miss names, QR codes and barcodes. Cover missed areas by hand. The original stays unchanged.

## Review photo titles

New photos get a short, editable title based on recognizable subjects, card type and dates or location markers. The app keeps recognized text available for review and search. It never uses an arbitrary line of that text as the photo title. For unclear scenes, a small visual model runs in your browser. A row of vehicles can suggest parking. Check the suggestion and add a sign photo if the garage or level is missing. You can tap **Rename** before saving. On an existing photo, use **Rename card** or choose **Remember parking** on a simple product or note to correct the category and remove a mistaken price. The app leaves saved cards unchanged until you confirm.

## Set up offline access and recovery

In **Settings → File backup & restore**, choose **Make available offline** while connected. Wait for **Available offline** in the browser or Home Screen app you plan to use. The app downloads about 40 MB of public files including the English text reader and object detector. The browser stores your private library separately. Map directions and online price checks still need a connection. Some browsers can grant persistent storage, although clearing website data still removes local data.

Choose **Create encrypted backup** and save the downloaded file outside this site. Keep the passphrase separately. To restore, use **Choose backup file**, unlock it in the web app, review the counts and confirm the merge. The passphrase cannot be recovered. **Download backup file** creates an unencrypted copy. Both formats include saved pins and can omit photos over the 30 MB encoded image budget. Check the omission notice and keep original photos separately. Today reminds you weekly after a complete file is prepared. Only you can verify where the download was saved.

The published app includes local printed-English OCR, explicit camera/photo capture, reviewed contact/calendar files, manual file backups, browser passcode controls and visible-page reminders. Open **Settings → Browser features & alternatives** for instructions and platform differences. Apple-only services are replaced by these browser paths; browser storage is not encrypted by the screen passcode and does not automatically synchronize between devices.

This repository contains only the compiled website in `site/`, licensing notices, a live-site check and its GitHub Pages deployment workflow. Development source, native/server code, signing credentials, advertising projects and personal captures remain separate. The public website does not upload your images for OCR.

`site/build.json` records the source revision, version, build number, base path and build time. The deployment workflow verifies the actual published welcome screen and checks that the bundled fictional receipt is read automatically, filed and available after a reload.
