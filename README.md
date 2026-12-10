# Food Chains & Food Webs

An interactive, single-page lesson for **Cambridge IGCSE Biology 0610, section 19.2**, covering all **14 Core** and **5 Supplement (Extended)** syllabus points. Built as a static site with plain HTML, CSS and JavaScript — no framework, no build step, no backend.

![Preview of the lesson hero](docs/preview.jpg)

## What's inside

The lesson is split into two parallel journeys. **Part 1** builds the Core ideas: one chain, then a web, then a pyramid. **Part 2** follows the energy: pyramids of energy, transfer efficiency, short chains and the crop-versus-livestock trade-off. Every syllabus card quotes the official Cambridge wording, is tagged **Core** or **Extended (Supplement)**, and ends with two or three reveal-answer checks.

Each part opens with a starter and **What / Why / How** objectives before its key terms, and closes with discussion prompts and a scored five-question plenary. A 12-term English–Traditional Chinese glossary sits after the Part 1 objectives, with hide-one-language self-test controls; six extended terms are translated again in Part 2. Two privacy-enhanced YouTube recaps are cued to the exact segments that teach the syllabus, and two open-response tasks include collapsible self-check guidance.

## Nine interactive labs

| Lab | Syllabus focus | What learners do |
| --- | --- | --- |
| Chain builder | Core 1–2 | Build a valid chain in a woodland, rocky shore or pond; the board rejects a wrong start, a decomposer or an impossible link. |
| Rocky-shore simulator | Core 3, 10, 14 | Inspect a seven-organism web, toggle trophic levels, then overfish herring, harvest limpets or introduce invasive mussels and watch five years of ripple effects. |
| Pyramid workshop | Core 11–12 | Switch between pyramids of numbers and biomass and compare woodland with grassland. |
| Trophic-level sorter | Core 13–14 | Place five organisms on the correct trophic level; wrong placements shake and explain. |
| Extended match game | Extended 15–16 | Match clues about units and scales to the three pyramid types. |
| Energy pyramid lab | Extended 15–17 | Move producer-energy and efficiency sliders and watch a four-level kJ/m²/yr pyramid redraw. |
| 100 kJ energy budget | Extended 17–18 | Click faeces, heat and new biomass to see where energy is lost; calculate efficiency in a random animal challenge. |
| Chain-length simulator | Extended 18 | Add trophic levels and watch the available energy fall below the 1,000 kJ viability threshold. |
| Energy waterfall | Extended 17–18 | Release a shower of energy packets through four trophic shelves; set the energy entering and the transfer efficiency and watch the kJ at each level fall. |

A separate **land-use showdown** compares crop → human with crop → cattle → human at any transfer efficiency from 5% to 20%.

## Syllabus coverage

### Core 1–14

| # | Statement | Lesson section |
| --- | --- | --- |
| 1 | Food chain shows energy transfer, beginning with a producer | Point 1 + chain builder |
| 2 | Construct and interpret simple food chains | Point 2 + chain builder |
| 3 | Food web as a network of interconnected chains | Point 3 + rocky-shore simulator |
| 4 | Producer makes organic nutrients by photosynthesis | Point 4 |
| 5 | Consumer gets energy by feeding on other organisms | Point 5 |
| 6 | Primary, secondary, tertiary and quaternary consumers | Point 6 |
| 7 | Herbivore eats plants | Point 7 |
| 8 | Carnivore eats other animals | Point 8 |
| 9 | Decomposer feeds on dead or waste material | Point 9 |
| 10 | Human impact: overharvesting and foreign species | Point 10 + rocky-shore simulator |
| 11 | Draw, describe and interpret pyramids of numbers and biomass | Point 11 + pyramid workshop |
| 12 | Advantages of biomass over numbers pyramids | Point 12 + pyramid workshop |
| 13 | Trophic level as a position | Point 13 + trophic sorter |
| 14 | Identify trophic levels in webs, chains and pyramids | Point 14 + rocky-shore simulator |

### Extended (Supplement) 15–19

| # | Statement | Lesson section |
| --- | --- | --- |
| 15 | Draw, describe and interpret pyramids of energy | Point 15 + energy pyramid lab |
| 16 | Advantages of energy over numbers or biomass pyramids | Point 16 + extended match game |
| 17 | Why energy transfer is inefficient | Point 17 + 100 kJ budget |
| 18 | Why food chains have fewer than five trophic levels | Point 18 + chain-length simulator |
| 19 | Why eating crops is more efficient than eating livestock | Point 19 + land-use showdown |

## Run it locally

You need Python 3 and a modern browser.

```bash
./serve.sh          # http://localhost:3000
./serve.sh 8080     # a different port
```

The script creates the local `ppt-assets` symlink (ignored by git) and serves the repository root. You can also use any static file server that maps `/ppt-assets/` to `public/ppt-assets/`.

## Deploy

`vercel.json` declares a static build into `dist/`. Import the repository in Vercel, or run:

```bash
vercel --prod
```

The build copies `index.html`, the three source files, the logo, the route manifest and every image in `public/ppt-assets/`. Asset routes are served with `no-cache` so lesson updates appear immediately.

## Project structure

```text
index.html                 page structure and static sections
src/content.js             all 19 syllabus points, examples, images and questions
src/app.js                 icons, card rendering, nine labs, quizzes and motion
src/styles.css             field-notebook design system and responsive rules
public/ppt-assets/         deck photos + seven credited Wikimedia Commons photos + footer GIF
public/logo.svg            sun-and-leaf mark
public/manus-routes.json   one-page route manifest
docs/preview.jpg           README preview
serve.sh                   local preview helper
vercel.json                static dist build
research-sources.md        syllabus audit, video timestamps, image credits, QA record
plan.md / TODO.md          design decisions and acceptance checklist
```

## Credits

Photographs come from the supplied lesson deck and from Wikimedia Commons (bluebell woodland, oak leaves, red fox, grey heron, forest mushrooms, sea otter, cattle). Every Commons photo is credited in its caption with author, licence and a link to the source file; full details are in [research-sources.md](research-sources.md). Videos are embedded from YouTube with `youtube-nocookie.com` and linked back to their channels: IGBioComplete (Core) and IGCSE Study Buddy (Extended). Typefaces are Fraunces and DM Sans via Google Fonts.

The footer giraffe GIF was supplied by Ms. Joyce Ho. The code is released under the MIT licence. Photographs keep their own licences. Cambridge IGCSE is a trademark of Cambridge Assessment; this is an independent teaching resource, not an endorsed Cambridge product.
