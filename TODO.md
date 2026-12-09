# TODO

Everything below is content I could not get from the build spec. The layout is complete and
every slot is wired — filling these in is a data edit, not a rebuild.

## Frames (`src/data/profile.js` → `canvas.frames`)

Each frame shows a dashed "Add: …" placeholder until it gets a `link` or an `image`.

- [ ] J.A.R.V.I.S — demo recording and repo link (`link`, or `image` for a screenshot).
- [ ] HCA demand-forecasting dashboard — screenshot (`image`). The chart is sample data and
      says so; the real dashboard screenshot should replace or sit next to it.
- [ ] OnePointPrep — demo link.
- [ ] CollegeTips chatbot — a link, and one concrete result worth naming.
- [ ] Flight Fare Prediction / Spotify Recommender — repo links (they are stickies inside
      "Also built"; add fields there if links are wanted).

## Assets
- [x] Portrait — the framed photo in `public/assets/img/portrait.webp` (740×991, cropped from
      the original to fill the "Who" frame).
- [ ] Higher-resolution original: the copy in the repo came through chat as a compressed
      960×1280. Dropping the camera original in at `public/assets/img/portrait-original.webp`
      (then re-cropping to 740×991) makes it sharper.
- Kept on purpose: `public/assets/img/portrait-cutout.webp` (856×1680, transparent cut-out) —
      unused, ready if that look is wanted later.
- [ ] Project thumbnails, min 960×600px → `public/assets/img/projects/`, then set each frame's
      `image` field.

## Content to confirm
- [ ] Email: resume says `vardhanaditya04.contact@gmail.com`, LinkedIn says
      `vardhanaditya04.aec@gmail.com`. Currently using the resume address.
- [ ] Phone `+91-9334559166` (not shown on the canvas — add it to the contact block if wanted).
- [ ] Experience dates and titles (HCA Jan–Jul 2026, CollegeTips Apr–May 2025, PHOENIX'25 Apr 2025).
- [ ] Frame copy and tags were drafted from the spec — review the wording so it matches what
      you actually did (Cohere/Groq/ChromaDB for J.A.R.V.I.S; ARIMA/XGBoost/JWT for HCA).
- [ ] Certificate image, issuing org, date and credential ID.

## Deferred (nice-to-have)
- [ ] CV link — the canvas design has no "Download CV" button. Add one to the contact block
      once `public/assets/cv/Aditya_Vardhan_Resume.pdf` exists.
- [ ] Deploy.
