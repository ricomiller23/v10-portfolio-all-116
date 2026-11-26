# X_javilealoficial — Public Disclosures & IR Management Hub

A web application designed for **@EricRicomiller** to generate, schedule, publish, and archive public disclosures, shareholder updates, and regulatory notices regarding Golden Triangle Ventures, Inc. ($GTVH) and Suntex Enterprises, Inc. ($SNTX).

---

## Key Features

1. **Daily Publishing Queue (3–4 Posts / Day)**:
   * Pre-configured daily slots (9:00 AM, 1:00 PM, 5:00 PM, 8:00 PM).
   * Status indicators (`Queued`, `Published`, `Draft`).
   * 1-Click "Post Now on X" via Web Intent pre-formatted tweets.
2. **AI & Legal Post Generator**:
   * Pre-loaded with verified factual threads across 5 legal categories:
     - 🚨 *3-Month Default & Acceleration*
     - 💸 *18 U.S.C. § 1956 Money Laundering*
     - 🛑 *FINRA Rule 6490 Corporate Action Freeze*
     - 🏛️ *SEC Rule 10b-5 / Section 5 Registration Abuse*
     - ⚖️ *26 U.S.C. § 7201 Felony Tax Evasion*
   * **Real-time Legal Safety Scanner** (ensures every post cites verified public filings to prevent defamation).
3. **Audit Archive & Reply Tracker**:
   * Searchable log of every published statement.
   * Public reply logger to track community responses.
   * Export full disclosure history to JSON.
4. **Legal Citations & Regulatory Packages Dossier**:
   * Fast access to statutes, case law, and the 4 compiled PDF complaint packages.

---

## Local Development & Testing

```bash
cd "/Users/ericmiller/NEW JUNE 26/X_javilealoficial"
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Build for Production

```bash
npm run build
```

---

## Deployment to GitHub & Vercel

### Step 1: Initialize & Push to GitHub
```bash
cd "/Users/ericmiller/NEW JUNE 26/X_javilealoficial"
git init
git add .
git commit -m "Initial commit: X_javilealoficial Public Disclosure Hub"
git branch -M main
# Add your remote repository:
# git remote add origin https://github.com/YOUR_USERNAME/X_javilealoficial.git
# git push -u origin main
```

### Step 2: Deploy to Vercel
1. Run `npx vercel` directly in the project directory, or
2. Import the `X_javilealoficial` repository directly in your [Vercel Dashboard](https://vercel.com/new).
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
