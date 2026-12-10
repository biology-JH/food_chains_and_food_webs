# Implementation plan — Food Chains and Food Webs (19.2)

## Product and implementation

A responsive, single-page lesson website in plain HTML, CSS and ES modules, served locally on port 3000 and built as static files for Vercel. The page follows the official Cambridge IGCSE Biology 0610 2026–2028 section 19.2 order exactly: **Core 1–14 in Part 1**, then **Supplement 15–19 in Part 2**, labelled **Extended (Supplement)**. Every numbered objective has its own card with the official statement, a concise explanation, a field-note example, an exam tip where useful, optional photographs and two or three reveal-answer checks.

Each part has its own starter, learning objectives in **What / Why / How** form, a video recap, an open-response task with self-check guidance and a plenary with a five-question quiz. A 12-term English–Traditional Chinese glossary sits immediately after the Part 1 objectives, laid out four columns per row (keyword, 中文, keyword, 中文), with hide-one-language self-test controls. Six extended terms are translated again beside Part 2.

The lesson is deliberately more interactive than the template. Nine labs span the two parts:

1. **Chain builder** — three habitats; validates each link, rejects decomposers and non-producers, animates a model chain.
2. **Rocky-shore simulator** — seven-node SVG web; inspect feeding links and trophic levels; overfish herring, harvest limpets or introduce invasive mussels and watch five years of population change with a written ripple explanation.
3. **Pyramid workshop** — numbers versus biomass, woodland versus grassland, bars drawn to scale.
4. **Trophic-level sorter** — drag-free tap interface; place five organisms on the correct level, with shake-and-explain feedback.
5. **Extended match game** — match three clues to the three pyramid types; one example is pre-matched.
6. **Energy pyramid lab** — two sliders (producer energy and transfer efficiency) redraw a four-level kJ/m²/yr pyramid.
7. **100 kJ energy budget** — click faeces, heat or new biomass to see where the energy goes; a random fox/heron/seal/sparrowhawk/crab challenge asks for percentage efficiency.
8. **Chain-length simulator** — add trophic levels and watch the energy fall below a 1,000 kJ viability threshold; a separate crops-versus-livestock lab compares one and two transfers.
9. **Energy waterfall** — a canvas simulation releases energy packets through four trophic shelves; learners set the energy entering and transfer efficiency, and packets either pass or leave as heat, with live kJ values.

Use selected photographs from the supplied PowerPoint, plus seven freely licensed Wikimedia Commons photographs (bluebell woodland hero, oak leaves, red fox, grey heron, forest mushrooms, sea otter in kelp, cattle) to give each stage a field-guide feel. Every Commons image carries a visible author/licence/source credit. No generated images.

## Project structure

- `index.html` — page structure, static sections, metadata, video embeds, open responses, plenaries and footer.
- `src/content.js` — all 19 syllabus statements, explanations, examples, tips, image data and questions.
- `src/styles.css` — design system, responsive layout, component styles and motion.
- `src/app.js` — 26 inline SVG organism icons, card rendering, all nine labs, glossary, starters, quizzes, confetti and deep-link handling.
- `public/ppt-assets/` — selected deck photographs, seven credited Commons photographs and the user-supplied footer giraffe GIF.
- `public/logo.svg` — sun-and-leaf wordmark.
- `public/manus-routes.json` — one-page route manifest.
- `vercel.json` — static `dist/` build.
- `serve.sh` — local preview helper (creates the ignored `ppt-assets` symlink and starts `http.server`).
- `research-sources.md` — syllabus audit, video timestamps, image credits and QA record.
- `plan.md`, `TODO.md`, `README.md` — decisions, acceptance checklist and user guide.

## Design

Three candidate directions: **sunlit field notebook** (selected), **dark aquarium simulator** (rejected: too narrow a mood for a whole lesson) and **bright classroom poster** (rejected: less calm for long reading). The selected direction is an editorial botanical field guide: deep forest ink, warm paper, sun gold, leaf green and a coral accent for the Extended part. Display type is Fraunces; body type is DM Sans. The hero uses a full-bleed oak-chain image with animated sun rays and drifting motes. Cards read like numbered field notes; syllabus statements sit in tinted rule boxes; quick checks look like folded note tabs.

Interactions should feel like small fieldwork tools rather than games bolted on: direct feedback, short explanations, visible numbers and a clear "what changed and why" summary. Motion is limited to scroll reveals, arrow pulses, bar growth and celebratory confetti, and is disabled under `prefers-reduced-motion`. Body copy is 24 px; captions and credits step down only for metadata.

Brand essence: a clear, curious, exam-ready ecology walk. Voice: precise but encouraging ("Follow the arrow — it carries the energy."). Signature colour: deep forest green; signature motif: a sun whose rays become a food chain.

## Source alignment

Official source: Cambridge IGCSE Biology 0610 syllabus for 2026, 2027 and 2028, section 19.2:
https://www.cambridgeinternational.org/Images/697203-2026-2028-syllabus.pdf

Core 1–14 and Supplement 15–19 form the lesson order. The supplied PowerPoint is a source of examples and photographs, not a substitute for syllabus coverage. The 19-point audit, video timestamps and image licences are recorded in `research-sources.md`.
