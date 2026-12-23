# School Website (GitHub Pages + Google Apps Script)

A lightweight static school website designed for **GitHub Pages**, paired with **Google Sheets & Google Apps Script** for inquiry logging, email notifications, parent auto-replies, and a live news feed.

## Quick Setup

### 1. Set Up Google Sheets & Apps Script
1. Create a Google Sheet with two tabs:
   - **`Inquiries`**: `Timestamp | Inquiry Type | Parent Name | Email | Phone | Grade Level | Message`
   - **`News`**: `Date | Title | Summary | ImageURL | Status` *(set Status to `Published` or `Draft`)*
2. Open **Extensions → Apps Script**, paste the contents of `google-apps-script/Code.gs`, and update `SCHOOL_NAME`, `SCHOOL_EMAIL`, and `SCHOOL_PHONE`.
3. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Copy the generated **Web App URL**.

### 2. Connect & Upload to GitHub
1. Open `js/config.js` and paste your Web App URL into `API_URL`.
2. Update your school name, phone, email, and Google Maps embed link in `index.html`.
3. Upload the files to a GitHub repository (`main` branch).
4. In GitHub, go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch** (`main` / `/ (root)`), and click **Save**.
