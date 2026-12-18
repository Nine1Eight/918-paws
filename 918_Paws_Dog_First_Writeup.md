# 918 Paws — This Dog Is the QR Code

**Every pet is its own portal. Scan Maple’s portrait to open the entire 918 Paws experience.**

Matthew Blake Ward · 918 Technologies  
PetFinder.my — AI Fur Good | Main Track and Community Engagement Award

**Entry image:** the single Maple portrait QR (attach the unmodified PNG as the card image). [Open the exact QR destination](https://paws-visual-qr-918.nine1eight.chatgpt.site/c/maple-demo) · [Create a pet QR](https://paws-visual-qr-918.nine1eight.chatgpt.site/)

## 1. Turn affection into action

A photograph is often the first connection a person makes with a rescue animal. That connection should lead directly to help, without requiring a supporter to search for a donation page. What if the animal’s photograph itself were the code?

918 Paws transforms a pet portrait into a functional, high-resolution visual QR. A rescue can enter its verified HTTPS donation-page link and create a public campaign, or generate a QR that links directly to that external destination. The campaign offers a second path to supporters who cannot afford a donation: a free sponsor engagement round.

Our entry is Maple’s dog portrait, itself a functional QR code. Scan it to open Maple’s campaign, explore the free sponsor demo and the simulated gift ledger, or use “Create a pet QR” to enter the full generator. The entry needs only one code; no separate scanner application is required for standard QR readers. Pet photographs are processed on the visitor’s device; the campaign database stores the campaign name and link, not the uploaded image. Maple is an illustrative demo pet. The public system operates with simulated credits and fictional sponsors, not live financial settlement.

## 2. A QR code that still looks like the pet

A purely decorative image cannot guarantee QR functionality. The QR must preserve readable data, finder and alignment patterns, error correction and quiet space. We encode the URL into a standard QR matrix at high error-correction level, center-crop the portrait, and adjust local color and luminance so the image conveys the code while retaining recognizable detail.

Three renderings balance photo detail and readability. The browser automatically favors stronger contrast for dark images. Before export, the generator samples the actual rendered pixels, recovers the payload, and checks Reed–Solomon syndromes. If supported, browser optical detection is also attempted. The user sees the exact destination. Visible locator patterns and some modules remain deliberately visible; an unchanged photograph will not reliably scan.

## 3. Optical validation

Our earlier suite rendered ten image fixtures in three styles: the pet photograph, brightness/color/aspect variations, synthetic stress images and the generator illustration. Every output passed the known-grid payload proof. Two independent optical decoders, ZBar and ZXing, tested original, resized and JPEG-compressed images, plus rotation and blur for the generator. Results were 346/348, or 99.4%, over that finite suite. Both failures involved the balanced generator illustration. The selected generator launch QR passed 26/26, and an independently downloaded browser PNG passed 26/26.

After integrating the sponsor platform, we rendered the actual public Maple campaign URL using balanced and scan-first modes. Each passed all 26 optical checks across 13 conditions, including 320–1200-pixel resizes, JPEG compression, rotation and blur. In the notebook a downsampled encoded image is independently sampled and decoded; all 130 Reed–Solomon syndromes are zero, and the exact live campaign URL is recovered.

In the dog-first submission preflight we tested the actual entry PNG again with native ZBar: 13/13 conditions recovered the exact public campaign URL. The public campaign and generator navigation were also rechecked. The dog-first video title frame independently decodes to that same URL. These are software tests, not universal scan-rate estimates. Physical prints, phone cameras and diverse real shelter photo collections need additional validation.

## 4. Who pays?

In the demo, a visitor reads five fictional sponsor cards. The server randomizes the sponsor/supply pairings and chooses a recall question after the fifth card. A qualifying correctly answered round consumes one simulated dollar from the selected sponsor: 65 cents for animal care and 35 cents for operations. Each of five fictional sponsors has a $20 cap per demo session. A wrong answer, timing hold or exhausted cap earns zero. No visitor is paid.

The second route is an external link to the rescue’s own checkout. 918 Paws does not collect card data or process donations. A separate simulated-gift button lets reviewers test the ledger without paying.

Real sponsors would need agreed pricing, caps, attribution, refund/dispute policies and independent settlement reconciliation. The proposed 65/35 split applies only to sponsor rounds, not direct gifts. A scan is never itself a billable impression. The prototype has no real sponsor agreements, actual donations or animal-care disbursements.

## 5. Data science: engagement screening without profiling

We trained a four-weight logistic model on 20,000 synthetic correctly answered rounds. It uses only average, minimum and range of five server-measured card intervals. The held-out set includes 10,000 independently seeded rounds: 1,800 simulated abusive and 8,200 simulated genuine. A score of at least 0.5 holds an otherwise correct sponsor answer.

| Screening policy | Abuse detected / 1,800 | Genuine holds / 8,200 |
|---|---:|---:|
| Recall alone | 0 | 0 |
| Fixed mean time below 2.5 s | 991 | 626 |
| Logistic model | 1,255 | 237 |

The model detects 264 additional simulated abusive rounds while sparing 389 genuine rounds compared with the fixed rule. Precision is 84.1%, recall 69.7%, and F1 0.762.

Importantly, the model fails under distribution shift. When simulated automation becomes slower and more variable, the model detects only 216/1,800, versus 337 for fixed timing. Synthetic results do not establish human attention or intent. Real-world billing would require consented, human-reviewed validation, an accessible review process and abuse monitoring. The notebook reproduces the dataset, fit, comparisons and stress case with no paid inference.

## 6. Integrated engineering and audit

The public worker uses a database, session-scoped server state, secure cookies, rotating action nonces, atomic revision checks and per-session sponsor caps. URLs must be HTTPS without embedded credentials. Sixteen local integration checks passed, including campaign creation, replay rejection, held/incorrect answers, invalid gifts, isolation, caps, duplicates under concurrent requests and expiration.

We also completed a live browser round through the public Maple campaign. Willow supplied toys; our answer passed. A separate simulated $5 gift was recorded. The exported live ledger contains two entries and reconciles to $5.65 simulated care and $0.35 operations. The four-entry local integration export also reconciles to those amounts and includes rejected-credit events.

Each record uses integer cents and a SHA-256 link to its predecessor. Python independently verifies both new exports and rejects six deliberately corrupted controls; earlier fixtures and eight negative tests remain in the notebook. A hash chain does not prove real transfers and can be rewritten by someone controlling both it and its witness. Use independent custody of fingerprints and reconciliation before any actual settlement.

## 7. Sustainable pilot economics

QR/image processing runs locally. The model is a four-weight CPU calculation with no paid inference API. For 1,000 monthly visitors, assume $5 monthly hosting (a planning assumption, not a bill), $1 per accepted sponsor round and $5 per gift.

| Illustrative scenario | Care | Operations after hosting |
|---|---:|---:|
| 10 direct gifts | $50 | −$5 |
| 10 qualifying sponsor rounds | $6.50 | −$1.50 |
| 80 qualifying rounds + 10 gifts | $102 | $23 |

The combined scenario adds $52 for care relative to gifts alone, assuming unchanged gift volume. Costs exclude staff, payment processing, moderation and disputes. A real trial would compare a campaign QR with sponsor participation against direct-only QR traffic. Measure net care dollars per visitor, actual settlement, donation displacement, decode failures, accessibility, staff effort and human-reviewed false holds.

## 8. Submission materials

The self-contained notebook reproduces the synthetic model, reconciles the ledger exports and decodes the integrated QR from embedded pixels. The dog-first demonstration video opens with the single scannable dog QR, then uses the existing narrated walkthrough of the actual public generator and campaign. The accompanying test report distinguishes local integration, live browser, known-grid and independent optical evidence. The notebook completed an independent CPU-only run on Kaggle with internet disabled. The [public Kaggle notebook](https://www.kaggle.com/code/wethepeople918/918-paws-v3-preflight-20261218-102747) completed a 25.7-second hosted run. The original submission source and video require judge-accessible publication links before final submission.

Our goal: turn each animal’s image into a practical, measurable path to help, including for people who cannot give money.

© Matthew Blake Ward / 918 Technologies. Original 918 Paws competition code is MIT-licensed; original written documentation is CC BY 4.0. Third-party QR code engine and dependencies retain their licenses. No license to unrelated 918 Technologies intellectual property is granted.
