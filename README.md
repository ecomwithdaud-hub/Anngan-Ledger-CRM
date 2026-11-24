# Anngan Ledger CRM

> **Centralized Digital File Inventory, Daily Market Conversions & Cash Flow Manager**  
> *Dedicated real-time tracking for MGH Pakistan & Sector Files (1 Kanal, 10 Marla, Green Slip, Submission, Open, Zamindar, Affidavit).*

[![Netlify Status](https://api.netlify.com/api/v1/badges/anngan-ledger-crm/deploy-status)](https://anngan-ledger-crm.netlify.app/)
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
6. **Cash in Hand & Online Banking Flow:** Instant separation of physical vault currency and digital bank transfers with real-time net reserve calculation.
7. **Instant CEO WhatsApp Alerts & Receipts:** One-click digital receipts with WhatsApp sharing and direct CEO approval alerts.
8. **Saturday Weekly Close & Monthly Reports:** Full multi-sheet Excel export (`.xlsx`) via SheetJS with Sunday-to-Saturday closing cycles.
9. **Mobile-First UX:** Native bottom navigation bar, anti-overlap touch table scrolling, and bottom-sheet forms.
10. **Installable PWA & Android APK:** Runs full screen on Android and iOS with native offline capabilities and push notification bells.

---

## 🚀 Deployment & Continuous Integration (CI/CD)

This repository is linked to **Netlify** for zero-touch automatic deployment:
* **Repository:** `https://github.com/ecomwithdaud-hub/Anngan-Ledger-CRM`
* **Live App:** [https://anngan-ledger-crm.netlify.app/](https://anngan-ledger-crm.netlify.app/)

Whenever code is pushed to the `main` branch, Netlify automatically deploys the latest version in ~10 seconds. The installed mobile APK on any phone automatically fetches and displays the updated interface on next launch!

---

## 📱 Mobile App (Android APK)
Build or install the standalone APK via [PWABuilder](https://www.pwabuilder.com) using the live URL:
```
https://anngan-ledger-crm.netlify.app/
```

---

## 💻 Local Development
To run locally:
```bash
npx serve .
```
Open `http://localhost:3000` in any browser.

---

© 2026 Anngan Tech Initiative. All rights reserved.
