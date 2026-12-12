SANTOS BABY CHECKLIST — INSTALLATION
1. Extract ZIP. On GitHub create a public repository named santos-baby.
2. Upload index.html, app.js, data.js, manifest.json, sw.js and both icons to the repository ROOT (not an enclosing folder). Commit changes.
3. Settings > Pages > Deploy from a branch > main > / (root) > Save. Open the published HTTPS address shown by GitHub.
4. On both iPhones open that address in Safari. Tap Share (square with arrow), Add to Home Screen, then Add. If shown, enable Open as Web App.
5. Local use works immediately. Shared syncing needs the optional setup below.

SHARED SYNC (one-time setup)
1. Create your own project on https://supabase.com. In SQL Editor create a new query, paste all of supabase.sql and Run.
2. In project settings / API keys find project URL and LEGACY anon public key (not service_role or secret key). The app uses the legacy anon JWT for REST authorization.
3. On your phone open app Settings, enter URL and anon key, tap Generate code, copy the family code and tap Connect / sync. Check status says Synced.
4. On wife's phone enter exactly the same URL, anon key and family code privately; tap Connect / sync. If asked, approve replacing the fresh checklist with shared data.
5. Mark a test item ready and check the other phone while both are online. The app polls every 10 seconds while open, and syncs on changes or returning online. No background sync promise.
6. Keep the family code private: anyone with it and project details can read/change the checklist. No individual accounts. Do not put sensitive medical records in notes. Never upload the family code to GitHub. Cloud has not been live-tested. On concurrent edits the app flags a conflict rather than overwriting; export a backup before reconnecting and manually reapply local changes.

Notes: prices and brand suggestions are illustrative estimates, not live shopping results; product photos/links can be added manually. Vehicle approval is not confirmed. Hospital packing and admin tasks are excluded from budget by default to avoid duplicate purchases; toggle task off for unique purchases. Safe sleep: firm flat mattress, no loose bedding, pillows, bumpers or toys. Medicine only with professional advice; newborn fever 38 C or above needs prompt medical assessment. Offline works after initial online load and service worker caching. Browser storage can be lost; export backups regularly. Budget is editable; actual total paid is the full amount for an item, not per-unit.
