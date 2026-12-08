# TODO

Everything below is content I could not get from the build spec. The layout is complete and every slot is wired — filling these in is a data/link edit, not a rebuild.

## Assets
- [x] Portrait — the real photo in the framed card at `public/assets/img/portrait.webp` (740×991, trimmed from the top to fill the frame).
- [ ] Higher-resolution original: the copy in the repo came through chat as a compressed 960×1280. Dropping the camera original in at `public/assets/img/portrait.webp` makes it sharper; nothing else needs changing.
- Kept on purpose: `public/assets/img/portrait-original.webp` (the untrimmed 960×1280 frame) and `public/assets/img/portrait-cutout.webp` (856×1680, transparent background cut-out) — both unused, ready if either look is wanted later.
- [ ] Resume PDF → `public/assets/cv/Aditya_Vardhan_Resume.pdf`. The "Download CV" button already points there; it 404s until the file exists.
- [ ] Project thumbnails (5 images, min 960×600px) → drop in `public/assets/img/projects/`, set each project's `image` field. Cards render text-only until then.
- [ ] Brand logos, if a brand strip is wanted.

## Content to confirm
- [ ] Email: resume says `vardhanaditya04.contact@gmail.com`, LinkedIn says `vardhanaditya04.aec@gmail.com`. Currently using the resume address.
- [ ] Phone `+91-9334559166`.
- [ ] Experience dates and titles (HCA Jan–Jul 2026, CollegeTips Apr–May 2025, PHOENIX'25 Apr 2025).
- [ ] Skill items and project descriptions were drafted from the spec — review the wording so it matches what you actually did.
- [ ] Project links (live demo / GitHub repo) → set `link` on each project; cards show "Link TBA" otherwise.
- [ ] Certificate image, issuing org, date and credential ID.

## Deferred (nice-to-have)
- [ ] GSAP ScrollTrigger horizontal project gallery.
- [ ] Lenis smooth scroll.
- [ ] Custom 3D model in place of the wireframe sphere.
- [ ] Testimonials, blog section.
- [ ] Code splitting for the R3F bundle.
- [ ] Deploy.
