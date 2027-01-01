# ScreenPulse web

Browser app: https://vdehdari.github.io/screenpulse-web/

[Watch the one-minute demo](https://vdehdari.github.io/screenpulse-web/videos/) · [با زیرنویس فارسی](https://vdehdari.github.io/screenpulse-web/videos/#fa) · [Widescreen](https://vdehdari.github.io/screenpulse-web/videos/#wide) · [Price Watch in 15 seconds](https://vdehdari.github.io/screenpulse-web/videos/#watch)

Choose **Settings → Watch demo video** in ScreenPulse. The player opens the full film, or the captioned edition when the app language is Persian. All four videos stream at 720p. **Open video** plays the mobile file directly. **Download MP4** saves the original edition, including the Full HD copies of the three English edits. Videos stream on demand and use sample prices and flight data. [Browse the public files](site/videos/).

[Illustrated iPhone guide (PDF)](https://vdehdari.github.io/screenpulse-web/iphone.pdf) · [Read the steps on this page](#use-apple-text-recognition-on-iphone)

If a link fails in another app, open Safari and enter `vdehdari.github.io/screenpulse-web/` in the address bar. For the guide, add `iphone.pdf` after the final slash. If you already use the Home Screen icon, open it to see your saved cards. Clearing website data can remove them.

## Use Apple text recognition on iPhone

Open [ScreenPulse](https://vdehdari.github.io/screenpulse-web/) in Safari. For a Home Screen icon, tap **Share → Add to Home Screen**. Use the same browser or Home Screen app for your saved cards. This option needs no computer, developer membership or weekly signing. ScreenPulse remains a web app.

### Scan with the built-in tools

On **Today**, tap **Add photo** or **Camera**. ScreenPulse reads the picture on your device. Check the category, dates and other fields before saving. For calendar or contact cards, use the Add action. Where supported, the browser offers a share sheet. Otherwise it prepares a calendar (.ics) or contact (.vcf) file. Open the file and confirm in the destination app.

**Apple Shortcuts** is off by default. If you previously enabled it, ScreenPulse keeps your choice. To compare the two workflows, open **Settings** and switch **Apple Shortcuts** on or off under **Advanced**. Turning it off hides the setup and run buttons. Your cards, scan language and any shortcuts you created in the Shortcuts app stay in place.

### Use Live Text without a shortcut

1. Open a picture in **Photos**. If Live Text is available, touch and hold a word or tap the Live Text icon. Select the useful text and tap **Copy**.
2. Return to ScreenPulse. Tap **Today → Paste scan**. If Safari blocks the clipboard, touch and hold the **Scan text** field and choose **Paste**.
3. Tap **Review scan**, correct the category or fields and tap **Save**. This creates a text card without attaching a photo. For a photo card, use **Add photo** instead.

### Make a reusable scan shortcut

1. In **Settings**, turn on **Apple Shortcuts** and tap **Shortcut setup**. Choose **Scan** and tap **Copy name**.
2. Tap **Create in Shortcuts**, or open Apple’s **Shortcuts** app and tap **+**. Name the shortcut **ScreenPulse Scan** exactly.
3. Add **Select Photos**. Leave multiple selection off.
4. Add **Extract Text from Image**. Use the selected photo as its input.
5. Add **Copy to Clipboard**. Use the extracted text and enable **Local Only** if offered. Save the shortcut.
6. In ScreenPulse, tap **Today → Run ScreenPulse Scan** and choose a photo. Return to the same ScreenPulse window and tap **Paste scan → Review scan**. If the shortcut link is blocked, run it from Shortcuts directly.

ScreenPulse reads the clipboard only when you ask it to paste. Copied text can remain on the clipboard. Replace it after working with sensitive documents. Recognition depends on device, language and image quality.

### Send reviewed fields to Apple apps

You can set up each destination separately under **Settings → Shortcut setup** when **Apple Shortcuts** is on. Choose the destination and copy its exact shortcut name. Create a blank shortcut. Add **Get Dictionary from Input** using **Shortcut Input**. For each key in the table, add **Get Dictionary Value**, select the first dictionary as the input each time and rename the result to the key. Insert these variables in the final action.

| Shortcut name | Keys | Final action |
| --- | --- | --- |
| ScreenPulse Event | `title`, `start`, `end`, `location` | **Add New Event** with the corresponding fields. Show the compose sheet to confirm local times and alerts. |
| ScreenPulse Contact | `name`, `phone`, `email`, `company` | **Add New Contact**. Use the full name in First Name and check the compose sheet before saving. |
| ScreenPulse Reminder | `title`, `alert`, `due` | **Add New Reminder**. Set At Time to `alert`. Put `due` in Notes to keep the original deadline. |

Mark **Details reviewed** on the card, check the date if applicable and save. Open the card and choose **Use Calendar shortcut**, **Use Contacts shortcut** or **Use Reminders shortcut**. Check the preview and tap **Run** only if you trust the shortcut. These links pass the listed fields as JSON text to [Apple Shortcuts](https://support.apple.com/guide/shortcuts/apd624386f42/ios). Photos, the full scan and private notes stay out of the link. ScreenPulse cannot confirm what another app saved. Check for duplicates before repeating. Use **Add to Calendar** for all-day events or to include a calendar alert from the card.

### Read Persian and English in ScreenPulse

**Automatic** reads documents in English first and retries uncertain scans in Persian and English. To force either reader, open **Settings → Help & advanced → Scan language** and choose **English** or **Persian + English**. The local reader works with Apple Shortcuts off. It can recognize Persian digits, common field labels and Gregorian dates. Check the result before saving. Enter the Gregorian equivalent of a Solar Hijri date manually.

## Adding a card

Tap **+** in any tab and select **Choose photo** or **Scan a card or document**. You can also use **Add photo** on Today. For a text-only card, choose **Write a note**.

ScreenPulse highlights a suggested category and fills in the main details. Tap another icon to change the category, then check the details and the **File in** switch before saving. You can switch back without losing your corrections. If the scan misses the text, choose a category and fill in the details yourself.

Tap a value to correct it. Use **Edit details → More fields** for extra information such as receipt tax. **More options** includes tags, scan text and a sharing preview.

Choose up to 20 pictures together. **One card** reads multiple angles or pages in order. **Separate cards** queues one card per photo. Choose **Start / resume analysis** when ready. Identical pictures in the selection are skipped. A matching file already in your library prompts a warning during review. A crop, re-encoding or a missing original fingerprint can prevent a match.

Frequently used categories appear first after two uses. For a fixed order, switch off **Frequent categories first** in Appearance. During review, tap a flagged amount or date to edit it. **Today → To review → Check dates & amounts** focuses on uncertain values. Open **More fields** for the rest.

## Finding and managing cards

The four tabs are **Today**, **Inbox**, **Plans** and **Watch**. Tap the gear for **Settings**. The magnifying glass searches across the library. The search field in **Inbox** narrows the current list. Switch between gallery and list or use **Filter & sort**. Filters and layout persist on this device. **Reset filters** returns to all active cards. Back returns to your previous position.

Tap a card for its main action, **Edit** or **Share**. The **…** button opens **More actions** with other tools and the scan evidence. During photo review use **More options** to inspect extracted text, add tags or adjust the image. For imports, bulk organization and weekly review, use **Library tools** under the **…** in Inbox.

**To delete a saved card**, touch and hold its photo or row. Lift your finger, then check the title and number of photos and choose **Move to Recently Deleted**. On a computer you can right-click or press Delete while the card has focus. You can also open the card and use **… → Delete card**. All photos on the card, extracted text and saved details move together. Originals on your device and contacts or events already exported to another app stay in place.

Tap **Undo** immediately or go to **Inbox → … → Recently Deleted** within 30 days. Restore returns the card to its previous collections when they still exist. To remove the stored card sooner, use **Permanently delete** there. Previously exported backup files remain separate.

Use **Customize Today** to move or hide sections and restore the default layout. The summary and capture buttons always remain. Look for **Tidy past events** to review older events before archiving them. Select the ones to archive and confirm. Restore cards from **Inbox → Filter & sort → Archive**.

Try “my upcoming appointments”, “reminders tomorrow” or “receipts last month” in Search and Inbox. These questions use saved data locally. **Plans → Trips** suggests parking and reservations with related travel when dates and destinations or booking references match. Check each stop before saving.

## Watch and Plans

**Watch** brings automatic flight checks and price tracking together. Use **Flights** for saved boarding passes or **Prices** to compare a product and track an exact option. **Pin a card** adds any other active card for manual follow-up. Open the card and choose **… → Unpin from Watch**. Check **Needs attention** and **Updated** first. Pinning does not start a network request. Automatic checks have separate controls on the flight or product.

**Plans → Schedule** groups events, travel, bills and reminders by day with overdue reminders first. Check **No date** for missing dates or **Past** for completed events. **Trips** groups travel cards and saved itineraries. Tap **New trip** to choose cards for a trip. **Collections** holds custom bundles, receipt folders and shared plans when connected.

## Flights, Today and Settings

Tap **Today** for due and overdue cards, **To review** for active cards that need attention, or **In your inbox** for all active captures. Tap a result for the full card and its photos.

A boarding pass can show boarding time separately from departure. Check the flight number, date, airport codes and time zone before saving. If only boarding appears, the calendar entry uses that time. On an older date-only flight, **Review time from pass** can recover a missing time from the saved text. Confirm the suggestion to change the card. Existing calendar entries stay unchanged.

**Check flight automatically** is on for eligible new passes. Switch it off before saving to keep the flight number offline. For an existing flight, turn it on from the saved card. The app requests a public flight page from flight-status.com through Jina Reader using the airline code and flight number. The date and route are matched on your device. Your photo, passenger details and extracted text stay on the device. These services can see your IP address and the number you look up.

While ScreenPulse is open and connected, checks run about every 10 minutes on the departure day and into the following day for late flights. ScreenPulse rechecks when you return and stops automatic checks on confirmed cancellation, departure or arrival. There are no closed-app push alerts. Reports are unofficial and can be delayed or unavailable. Always follow the airline’s check-in and boarding instructions.

Find **Reminders & alerts**, **Storage & backup** and **Help & advanced** in Settings. Open **Inbox → Library tools** for shopping lists, organization rules, duplicates, Recently Deleted and exports.

## Photo storage

**Settings → Storage & backup → Save photo space** is on by default. ScreenPulse reads your selected photo before reducing the size of the copy saved on a card. It tries images of 512 KiB or larger and uses a smaller copy only when that saves at least 10%. Small images, transparent artwork and unsupported conversions keep their original bytes. The photo library and previously saved cards are unchanged. Turn the switch off before importing anything that requires an exact copy. Backups and exports use the copy saved on the card. Import queues can temporarily use the full file until review or analysis finishes.

**Travel** organizes flight, boarding pass and hotel details. Check the departure or check-in date, local time zone, gate, seat and check-out field. An imported time uses the displayed time zone. Check the local departure time before exporting to Calendar.

**Bill** tracks a payment or subscription locally. Check the amount, provider, date and billing cycle. **Plans → Schedule → Bills** shows the next recorded dates and totals for reviewed bills by currency. **Mark paid** records one payment and advances one cycle, even if another payment is overdue. No money moves. Open **Payment history** to undo the last entry. Re-export the next date to Calendar if you want another phone alert.

**Receipt** can suggest return and warranty deadlines from printed dates or explicit policy periods and a purchase date. Check the terms and correct the fields, then turn on **Add deadline reminders** to create local reminders. Open a saved receipt to edit dates later. Unconfirmed dates are excluded from deadline searches.

**Today → Ask my cards** understands questions such as “What expires next month?”, “Bills due this month” and “When is my next flight?”. Searches use the dates and details stored on this device.

**Add photo** reads a picture on your device. ScreenPulse highlights its best match among twelve category icons. Tap another icon to see its fields without scanning again. Tap the title or any detail to edit it. **Add photos** combines another angle or a close-up with the same card.

**Event** is for something you attend. **Reminder** is for a task or deadline. A document with a labeled expiry date suggests a reminder for that date. Check any ambiguous dates before saving. A coverage certificate with only an effective date stays a note.

**Holiday closures** with a printed year support consecutive days. For example, “Closed December 25–26, 2026 & January 1, 2027” gives three separate all-day events. Check each date, select all or just some, then choose **Save & add … to Calendar**. Open the exported calendar file to confirm the import.

**Schedules** appear under Event when a photo contains several separate activities. Check the full dates, times and locations. Tap a pencil to correct a row, uncheck anything you want to skip and select an alert. Past events and start times already in your active library are unchecked by default. If a row is missing, use **Add missing event**. For a single result use **More options → Add another event** to build a list manually.

**Save & add to Calendar** prepares one .ics file for the selected events. Open it in a compatible calendar, or use **Settings → Import & export → Import** in Google Calendar on a computer. Check the events and notifications before accepting. For a Google Calendar draft on a phone, open a single event. **Save as plan** keeps the events together in Plans without exporting. The first selected card holds the original photos and transcript. **Export plan calendar** can prepare the reviewed events again and includes their notes.

**Quick Review** shows editable fields and photo thumbnails. Select **More fields** to add optional details. Use **Cancel upload** if a browser file chooser closes without a selection, or **Close upload** to leave the photo review without saving.

**Remind me** shows the proposed alert time on a Reminder. Tap it to pick a time from **At time** to **1 week before**, or choose **None**. A saved preference takes priority. Otherwise, a deadline more than a week away suggests a week, and nearer deadlines suggest a shorter interval. Dates without a time use 9 AM in the card’s time zone. Check the preview and correct the date if the alert has already passed.

Choose **Save & add to Calendar** on a dated reminder or appointment. Check the title, date and location, then choose one destination.

- **Confirm & add to Calendar** prepares an .ics file. Open it in your phone calendar, check its alert and save. The calendar controls whether it imports and delivers the alert.
- **Open Google Calendar** sends the displayed title, schedule, time zone and location to Google. The link cannot set a notification. Choose the indicated notification in Google Calendar and save there. Enable calendar notifications on your phone.

**Save** keeps the card in ScreenPulse. To change timing later, open the saved reminder and tap **Remind me**. Changes in ScreenPulse do not update calendar entries already imported. Browser notices require a reviewed card, the deadline setting and an open, visible app. For a contact, choose **Save & add to Contacts** and confirm the import in Contacts.

Tap a suggested time to correct it or enter a range. You can keep a time without a date and choose a day later. Parking passes can include a plate, zone, space and expiry. Switch categories during photo review without losing your corrections. **More options → Preview sharing** on the review screen or a saved capture lets you select fields and edit the final message. Check it for personal details before sending.

Finished appointments leave Today at the end of the event and remain editable in Inbox. Overdue tasks stay visible.

Use **Add photos** for more angles on a single card. Repeated files on that card are skipped. Pair garage signs with **Find my car**, or combine a garment and its tag. A reviewed contact or appointment can be saved and exported in one step.

In **Watch → Prices → Scan product**, choose a product photo and any other angles or label photos together. They go on one card. Check the suggested **Product search** and tap **Save & compare prices** once to see offers. Use **Edit search & photos** to refine the words and search again. You can also start with a saved product in Watch.

From **Inbox** or **Today**, select **One card** for multiple angles, then choose **Product**. The browser checks all photos on that card. You can also open a saved product in Watch to check an unnamed card. A readable brand or model number helps distinguish similar styles.

When you choose **Product**, the web app automatically searches Shop for photos of the suggested item. The browser compares up to 16 listing photos with your saved angles, using a local image model, colour and texture. The closest match shows its store and title. A strong match can suggest a brand even with no readable label. Lookalikes and incomplete coverage can affect the suggestion. Each angle contributes separately. A clear view can help even if another photo only shows the tag. When similar styles are available but the brand is uncertain, review the suggested brands or add a closer label photo. A partial tag can help rank a known brand if it also appears in the listings. No plugin or API key is required.

Choose a suggested brand, type your own in **Brand filter** or pick **Any brand**. Up to three names can appear from visually similar listings. The selected brand must appear in the title or be the seller. On an older list, tap **Edit watch** to use the saved photos again.

**Size** and **Colour** both start at **Any**. Pick either, both or neither. Tap a suggested option again to clear it, or choose **Other** for a custom value such as EU 42. Suggestions can come from your label, the photo or the selected brand’s matching listing. They do not predict your size or guarantee availability.

**Any size** keeps your colour choice and checks other sizes when a shop's default selection is unavailable. **Any colour** works the same way for size. ScreenPulse checks up to eight leading listings and up to five combinations per listing. It checks the price, link and stock of the matching option. A single colour in the title can identify an in-stock listing sold in one shade. **Compared photo** marks the saved listing if it still qualifies. A search with no confirmed prices can miss other available options.

Search stays in the app and needs no key. Automatic matching sends a general product description and recognized brand when available. Comparing prices also sends your reviewed words and, when needed, the product ID, selected options and market to [Shop](https://shop.com) and loads listings and product thumbnails from Shop and Shopify. Your photos stay on this device. Results depend on the marketplace’s public search page and may change or become unavailable. Coverage is limited to returned listings from participating sellers. Check the style, size and condition against your photo. Try **All results** for similar products.

ScreenPulse reads the listing currency for each product variant and also recognizes local price formats. If a page is unreadable or translated titles yield no matches, ScreenPulse tries the same search once in English. To update prices saved before version 1.23.2, open **Watch → Prices**, select your list and tap **Refresh prices**. If the earlier search found nothing, select your saved card and tap **Search stores**.

Tap **View product** next to a price in Watch or the full comparison to open the listing in a new browser tab. Shop results lead to the product on Shop, including its variant ID when available. Check the selected size, colour and final price before buying. Saved and pasted offers show this link when they include a valid HTTPS product address.

**Details & delivery** shows available size and product information. Use **Copy product link** to keep a reference. Without a size filter, ScreenPulse checks up to three leading listings for delivery when searching and loads others on request. **Settings → Shopping & currency** sets the display currency, shipping country and optional tax rate. Rates use the country you choose. Review actual delivery, tax, duties and availability with the seller. Known totals are sorted lowest first, then incomplete listings by item price.

Open a saved photo card and tap **Edit** to use the same category and fields as upload. Changes to search words, brand, size and colour carry over to Watch when you save. Raw scan text stays hidden.

**Watch → Prices** shows each card's brand, size and colour, including **Any**. **Save** keeps a product for later. On a saved card, use **Edit watch** to change the search words, brand, size or colour. **Save in Watch** returns to the updated card. **Search stores** saves and checks now. Use **Back** to discard unsaved changes. The search stays in Watch even if the store returns no verified prices. A failed refresh can show previous prices only for the same search. Saving different options replaces that list.

Use **Refresh prices** or turn on **Check hourly** directly in Watch. Hourly checks follow the settings you save to that card. Checks run while the app is open, visible, online and unlocked. They resume when you return. ScreenPulse shows price drops for the same seller and listing in the app. **Stop hourly checks** keeps the search. **Remove results** or **Remove search** stops checks and leaves the card in Inbox. Searches and prices stay on this device outside file backups.

Use **Paste prices** for other sellers. Enter one listing per line, for example Shop A €79,95 | Shipping €8 | VAT included. Pasted listings are updated manually. For products with a model number, **Check Canadian catalogues by SKU** offers an additional check against recent items at four stores. **Track this option** follows a particular variant there while the app is open.

Open **Settings → About ScreenPulse** to see the version, build number and short web revision. **Copy version** gives you a short line for bug reports, even when you are using a saved offline copy.

ScreenPulse checks for updates when you open the web app, return to it or reconnect, and every 15 minutes while visible. It checks the new page and app code before reloading. Finish your edits and return to a main tab to let the update apply. You can also use **Check for updates** in **Settings → About ScreenPulse**. If you have an older release without this option, save your work, fully close the app and reopen it online. Keep using the same browser or Home Screen installation. Removing it or clearing website data can erase your cards.

## Use your saved cards

- **Today → Ask my cards** searches saved text, photo labels, tags and dates on your device. Try “Where did I park?”, “What can I still return?”, “Receipts last month”, “Warranties expiring soon” or “When is my next dentist appointment?” The search understands common English phrases. To find a blue jacket without readable text, add a color or style tag.
- **Today → Shopping** highlights confirmed return and warranty dates over the next 30 days and lower prices from your last successful checks. **Past events** keeps completed visits out of your action list.
- **More options → Check scan sources** opens field ratings during photo review. Tap a field to see the original, with a close-up when its location is available. A strong reading can still be wrong. Use **Edit details** to correct it.
- After saving a matching update, open **Review changes**. Compare the two cards, keep the existing time or select a new one, then confirm **Combine cards**. The original keeps its edits, attachments and update history. The second card moves to Archived. Check Calendar separately if you already added the event. Importing another calendar file can create a duplicate.
- **Find my car → Pin my location** uses your position at the time you tap it. Save the pin only if you are beside your car. GPS can drift indoors, so keep the garage and level photos. You can enter coordinates by hand or remove the pin. Opening walking directions sends the destination to the selected map provider.
- **Plans → Trips → Review itinerary** suggests groups of travel cards with a matching reference or shared location clues and nearby dates. Check each stop and rename the trip before saving it. Later bookings can be added to the same itinerary.
- **Preview sharing → Hide sensitive lines** removes flagged lines from a message. For a photo, choose **Share → Share a redacted copy → Hide sensitive details**, check the masks and generate a flattened preview. Detection can miss names, QR codes and barcodes. Cover missed areas by hand. The original stays unchanged.

## Review photo titles

Choose **Add photo** from Today or Inbox. When there is little readable text, the app can suggest a name and category from the picture. Try **One card** with a clothing photo and a close-up of its label. Removing the label drops details that only came from that photo. You can edit the name and choose another category before saving.

Clothing photos can suggest **Product** even without a readable label. For a jacket, include the shoulders and front opening in one view. You can combine a full view and a close-up in either order. ScreenPulse checks the shape of the garment and stitching, and filters out stray marks that can resemble an address. To correct an older card, choose **Product**, check the suggested name and save. Apple Shortcuts are optional.

Photo recognition runs in your browser. A picture alone cannot establish an exact brand or price. Selecting Product or comparing prices can send search terms to shopping services. Your photos stay on your device. If the text reader is unavailable, try **Read image text** again when connected.

When the same photo matches a card with a different category you confirmed earlier, **Use previous category** applies just that choice. **Keep another copy** is still required to save a duplicate.

New photos get a short, editable title based on recognizable subjects, card type and dates or location markers. The app keeps recognized text available for review and search. It never uses an arbitrary line of that text as the photo title. For unclear scenes, a small visual model runs in your browser. A row of vehicles can suggest parking. Check the suggestion and add a sign photo if the garage or level is missing. You can tap **Rename** before saving. On an existing photo, use **Rename card** or choose **Remember parking** on a simple product or note to correct the category and remove a mistaken price. The app leaves saved cards unchanged until you confirm.

## Set up offline access and recovery

In **Settings → Storage & backup**, choose **Make available offline** while connected. Wait for **Available offline** in the browser or Home Screen app you plan to use. The app downloads about 45 MB of public files including the English and Persian text readers and image recognition models. The browser stores your private library separately. Map directions and online price checks still need a connection. Some browsers can grant persistent storage, although clearing website data still removes local data.

Under **Settings → Storage & backup → File backup & restore**, choose **Create encrypted backup** and save the downloaded file outside this site. Keep the passphrase separately. To restore, use **Choose backup file**, unlock it in the web app, review the counts and confirm the merge. The passphrase cannot be recovered. **Download backup file** creates an unencrypted copy. Both formats include saved pins and can omit photos over the 30 MB encoded image budget. Check the omission notice and keep original photos separately. Today reminds you weekly after a complete file is prepared. Only you can verify where the download was saved.

The published app includes local English and optional Persian OCR, explicit camera/photo capture, reviewed contact/calendar files, manual file backups, browser passcode controls and visible-page reminders. Open **Settings → Help & advanced → Browser features & alternatives** for instructions and platform differences. Apple-only services are replaced by these browser paths; browser storage is not encrypted by the screen passcode and does not automatically synchronize between devices.

This repository hosts the compiled website, the four finished demo clips with their player, the illustrated iPhone guide, licensing notices, a live-site check and the GitHub Pages deployment workflow. When refreshing the compiled files in `site/`, preserve the public guide at `site/iphone.pdf` or replace it with the updated public edition. Development source, native/server code, signing credentials, editable advertising projects and personal captures remain separate. The public website does not upload your images for OCR.

`site/build.json` records the source revision, version, build number, base path and build time. The deployment workflow verifies the actual published welcome screen and checks that the bundled fictional receipt is read automatically, filed and available after a reload.
