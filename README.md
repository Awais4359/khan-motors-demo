# Khan Motors — Demo (Frontend Only)

This is a click-through demo of the Khan Motors dealership system, built with
React + MUI. It uses **mock data only** (nothing is saved to a real database) —
perfect for showing the client the look and flow before building the real backend.

## How to put this online (Netlify) — no coding needed

**Easiest way (drag & drop):**
1. Go to https://app.netlify.com and sign up / log in (free).
2. You'll need a built version of the site first. The simplest path:
   - Go to https://app.netlify.com/drop
   - But Netlify Drop needs the *built* files, not the source code. If you don't
     want to run any commands, instead use the "Git" method below — Netlify
     will build it for you automatically.

**Recommended way (Netlify builds it for you):**
1. Create a free GitHub account if you don't have one: https://github.com
2. Create a new repository and upload everything inside this folder to it
   (GitHub's website lets you drag-and-drop files in the browser — no terminal needed).
3. Go to https://app.netlify.com → "Add new site" → "Import an existing project"
   → connect GitHub → select your repository.
4. Netlify will detect the settings automatically from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy**. In a couple of minutes you'll get a live link like
   `https://khan-motors-demo.netlify.app` to send to your client.

## Demo login
Email and password can be **anything** — the login screen is for show only and
will let you straight in.

## What's included
- Login, Dashboard, Inventory, Add Vehicle, Vehicle Details
- Sales Management, Create Sale, Purchase Management
- Expenses, Profit Calculator, Payment Tracking (Receivables/Payables)
- Document Management, Document Expiry Tracker, Notifications Center
- Reports (export buttons are visual only in this demo)

## Important note
This demo uses **fake/sample data** hard-coded into the app
(`src/data/mockData.ts`). Nothing typed into the forms is actually saved —
that's expected for a demo. Once the client approves the design, we connect
a real backend/database and the same screens will work with live data.

## Running it on your own computer (optional, for developers)
```bash
npm install
npm run dev       # preview locally
npm run build     # produces the "dist" folder Netlify needs
```
