# Anngan Ledger CRM

> **Centralized Digital File Inventory, Daily Market Conversions & Cash Flow Manager**  
> *Dedicated real-time tracking for MGH Pakistan & Sector Files (1 Kanal, 10 Marla, Green Slip, Submission, Open, Zamindar, Affidavit).*

[![Netlify Status](https://api.netlify.com/api/v1/badges/preeminent-biscuit-421557/deploy-status)](https://preeminent-biscuit-421557.netlify.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-gold.svg)](https://www.pwabuilder.com)

---

## 🌟 Overview

**Anngan Ledger CRM** is an executive-grade, mobile-responsive web dashboard built to eliminate manual registers and spreadsheet errors. It centralizes file inventory across 7 categories, automates complex trade calculations (e.g. 13–15 smaller files for 1 Kanal), enforces a **Two-Tier CEO Approval Gate** before any physical file is released, and maintains running dealer balances (*Khata*).

### Key Features
1. **Daily Market Rate Control (Admin & CEO Only):** Set and lock daily rates for all 7 file types. Historical entries remain locked at transaction-day rates.
2. **Automated File Exchange & Conversion Calculator:** Computes exact cash differences and ratios for multi-file swaps.
3. **Two-Tier Workflow & CEO Approval Gate:** Staff submission puts files in `RESERVED` status until executive sign-off.
4. **File Serial Number Tracking & Duplicate Guard:** Verifies serial uniqueness in real-time to prevent double issuance.
5. **Dealer Ledger ("Khata") & Balance Tracker:** Tracks cumulative payables, receivables, and commitments per dealer.
6. **WhatsApp Receipts & Instant CEO Alerts:** Formatted receipts with one-click sharing via WhatsApp.
7. **Post-Dated Check (PDC) & Clearance Tracker:** Separates liquid cash from uncleared banking checks.
8. **Saturday Weekly Close & Monthly Reports:** Full multi-sheet Excel export (`.xlsx`) via SheetJS.
9. **Mobile-First UX:** Native bottom navigation bar, anti-overlap table scrolling, and bottom-sheet forms.
10. **Installable PWA & Android APK:** Runs full screen on Android and iOS with native offline capabilities.

---

## 🚀 Deployment & Continuous Integration (CI/CD)

This repository is linked to **Netlify** for zero-touch automatic deployment:
* **Repository:** `https://github.com/ecomwithdaud-hub/Anngan-Ledger-CRM`
* **Live App:** [https://preeminent-biscuit-421557.netlify.app/](https://preeminent-biscuit-421557.netlify.app/)

Whenever code is pushed to the `main` branch, Netlify automatically deploys the latest version in ~10 seconds. The installed mobile APK on any phone automatically fetches and displays the updated interface on next launch!

---

## 📱 Mobile App (Android APK)
Build or install the standalone APK via [PWABuilder](https://www.pwabuilder.com) using the live URL:
```
https://preeminent-biscuit-421557.netlify.app/
```

---

## 💻 Local Development
To run locally:
```bash
npx serve www
```
Open `http://localhost:3000` in any browser.

---

© 2026 Anngan Tech Initiative. All rights reserved.
