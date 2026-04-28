# Student Credit Analyzer

A React app that parses your academic record Excel file and shows a breakdown of passed/failed/resit credits by level.
Web Link : https://st-mark-analyzer.netlify.app/
## Features

- Upload `.xlsx` or `.xls` academic record files
- Automatically detects pass/fail/resit status per subject
- Handles repeated attempts — only counts the final outcome
- Handles curriculum changes — same subject name, different course codes counted once
- Breaks down credits and subject counts by level (3, 4, 5, 6, 7)
- Click any level to expand and see all subjects with tabs (All / Passed / Failed / Resit)

## Classification Logic

| Scenario | Classification |
|---|---|
| Any attempt has status "Pass" | ✅ Passed (other attempts ignored) |
| No Pass, latest attempt is "Resit" | 🟡 Resit pending (not yet failed) |
| No Pass, no Resit, all Repeat/FA | ❌ Failed (must re-register) |
| Same subject name, different codes | Merged as one subject (curriculum change) |

## Setup

### Prerequisites
- Node.js 18+ installed

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder — upload this to any static hosting (Netlify, Vercel, GitHub Pages, or your own server).

## Deployment Options

### Free hosting
- **Netlify**: Drag and drop the `dist/` folder at netlify.com/drop
- **Vercel**: Run `npx vercel` from the project folder
- **GitHub Pages**: Push to GitHub and enable Pages on the `dist` branch

### Local network (share with others on same WiFi)
```bash
npm run dev -- --host
```

### Self-hosted server (VPS/cPanel)
```bash
npm run build
# Upload contents of dist/ to your web server's public_html or www folder
```
