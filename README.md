# 918 Paws — This Dog Is the QR Code

**Competition centerpiece:** [Maple portrait QR](assets/918_Paws_Dog_Entry_QR.png). The code opens https://paws-visual-qr-918.nine1eight.chatgpt.site/c/maple-demo. The campaign links to the full public generator. See the [dog-first writeup](918_Paws_Dog_First_Writeup.md).

Live application: https://paws-visual-qr-918.nine1eight.chatgpt.site/

A locally rendered pet-photo QR opens a simulated rescue fundraising campaign. Sponsor credits and direct demo gifts are fictional; external links point to a rescue's own checkout. No actual payment processing or donation is performed by this app. A fitted four-weight logistic screening model is used in sponsor round eligibility.

## Reproduce

Requirements: Python 3 and Node.js 22+ with built-in SQLite. From this root:

```sh
npm run build
npm test
```

The build produces the Cloudflare Worker in dist/server/index.js. For hosting, configure a Cloudflare D1 binding named DB, apply drizzle/0000_918_paws.sql and deploy the worker. No credentials are included. The test suite uses a D1-compatible in-memory SQLite adapter and 16 integration checks. Notebook training and inference are CPU-only and use reproducible synthetic data. QR validation includes known-grid and independent optical checks. Actual fundraising adoption, human-model effectiveness and mobile print scanning are not established.

Original code MIT; original written documentation CC BY 4.0. See LICENSE and NOTICE.md.
