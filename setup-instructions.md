# Setup Google Apps Script for Yoga.fitx Forms

## Step 1: Create Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) → New Sheet
2. Rename to **Yoga Leads**
3. Copy **SHEET_ID** from URL: `https://docs.google.com/spreadsheets/d/SHEET_ID/edit`
4. Paste into `script.gs` line: `const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';`

## Step 2: Deploy Apps Script
1. Go to [script.google.com](https://script.google.com) → New Project
2. Delete default `Code.gs`, create new `script.gs`
3. Paste content from `script.gs` file
4. Save project as **Yoga.fitx Forms**
5. Click **Deploy** → **New deployment** → Type: **Web app**
6. Settings:
   - Execute as: **Me**
   - Who has access: **Anyone** (even anonymous)
7. **Deploy** → Copy **Web app URL**

## Step 3: Update Website
1. Open `index.js`
2. Replace line:
   ```js
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL';
   ```
   with your new Web app URL:
   ```js
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
   ```

## Step 4: Test
1. Run `npx serve .` or VSCode Live Server on `index.html`
2. Fill consultation form → Submit
3. Check Google Sheet for new row ✅
4. Test BMI calculator auto-updates

## Troubleshooting
- **403 Error**: Redeploy with "Anyone" access
- **No data**: Check SHEET_ID & console logs
- **CORS**: `mode: 'no-cors'` handles it

**Done!** Form now saves leads to Sheets automatically.

**Current Progress: Files created. Next: User deploys + updates URL**

