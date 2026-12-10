# Sources, verification and QA record

## 1. Official syllabus

Cambridge IGCSE Biology 0610 syllabus for 2026, 2027 and 2028:
https://www.cambridgeinternational.org/Images/697203-2026-2028-syllabus.pdf

Section 19.2 Food chains and food webs. The wording below is quoted in the lesson exactly as published.

### Core

1. Describe a food chain as showing the transfer of energy from one organism to the next, beginning with a producer
2. Construct and interpret simple food chains
3. Describe a food web as a network of interconnected food chains and interpret food webs
4. Describe a producer as an organism that makes its own organic nutrients, usually using energy from sunlight, through photosynthesis
5. Describe a consumer as an organism that gets its energy by feeding on other organisms
6. State that consumers may be classed as primary, secondary, tertiary and quaternary according to their position in a food chain
7. Describe a herbivore as an animal that gets its energy by eating plants
8. Describe a carnivore as an animal that gets its energy by eating other animals
9. Describe a decomposer as an organism that gets its energy from dead or waste organic material
10. Use food chains and food webs to describe the impact humans have through overharvesting of food species and through introducing foreign species to a habitat
11. Draw, describe and interpret pyramids of numbers and pyramids of biomass
12. Discuss the advantages of using a pyramid of biomass rather than a pyramid of numbers to represent a food chain
13. Describe a trophic level as the position of an organism in a food chain, food web or ecological pyramid
14. Identify producers, primary, secondary, tertiary and quaternary consumers as trophic levels in food webs, food chains and ecological pyramids

### Supplement (labelled Extended in this lesson)

15. Draw, describe and interpret pyramids of energy
16. Discuss the advantages of using a pyramid of energy rather than pyramids of numbers or biomass to represent a food chain
17. Explain why the transfer of energy from one trophic level to another is often not efficient
18. Explain, in terms of energy loss, why food chains usually have fewer than five trophic levels
19. Explain why it is more energy efficient for humans to eat crop plants than to eat livestock that have been fed on crop plants

**Coverage audit:** 19 of 19 statements appear verbatim in `src/content.js`, one card per statement, in syllabus order. Core cards are tagged `Core`; Supplement cards are tagged `Extended (Supplement)`. Each card has two or three reveal-answer checks.

## 2. Videos verified with `manus-analyze-video`

### Core video

- URL: https://www.youtube.com/watch?v=J703iKSQ3y8
- Title: "IGCSE Biology - Energy flow (topic 19.1) Food chains and food webs (topic 19.2)" — igbiocomplete
- Duration: 7:18
- Timed outline: 00:00 intro · 00:18 objectives · 00:52 energy flow · 01:32 food chains, producers, consumers, trophic levels, herbivores, carnivores, decomposers · 03:07 food webs · 03:58 human impacts · 04:37 pyramids of numbers and biomass · 05:41 pyramids of energy, transfer efficiency, short food chains · 06:38 crops versus livestock · 07:00 outro.
- Embed used: `start=92`, `end=340` (1:32–5:40), covering Core 1–14.

### Extended video

- URL: https://www.youtube.com/watch?v=dnXRbSCi04M
- Title: "19. Organisms & Their Environment (Part 1)(1/2)(Cambridge IGCSE Biology 0610 for 2026,2027 and 2028)" — IGCSE Study Buddy
- Duration: 15:07
- Timed outline: 00:00 intro · 00:28 energy flow · 01:21 key definitions · 02:40 food chains · 03:30 food webs · 04:04 trophic levels · 05:50 human impacts · 07:56 ecological pyramids · 08:13 pyramids of numbers · 10:01 pyramids of biomass · 11:46 pyramids of energy · 12:05 energy transfer efficiency · 13:00 short food chains · 13:23 crops versus livestock · 14:48 outro.
- Embed used: `start=706`, `end=842` (11:46–14:02), covering Extended 15–19.

Both embeds use `youtube-nocookie.com`, have descriptive iframe titles, direct YouTube fallback links and visible timestamp lists. The embeds were rendered in Chromium and show the correct title cards and play button.

## 3. Images from the supplied PowerPoint

Source deck: `19.2Foodchainsandfoodwebs.pptx`, extracted with python-pptx; images selected from the slide media folder.

| File | Content | Used on |
| --- | --- | --- |
| `woodland.jpg` | Spruce woodland | Point 14 |
| `rocky-shore.jpg` | Sea stars and anemones | Starter 1 and point 3 |
| `overharvesting.jpg` | Fishing net full of fish | Point 10 |
| `red-eared-slider.jpg` | Red-eared slider turtle | Point 10 |
| `marsh.jpg` | Mai Po wetland birds | Point 3 |
| `sunlight-canopy.jpg` | Sunlight through a forest canopy | Extended starter and point 15 |
| `wheat-field.jpg` | Wheat field | Point 19 |

`pyramid-grassland.png` was trialled on point 11 but removed: its black background and low-resolution clip-art style clashed with the field-notebook design, and the interactive pyramid workshop directly below already models the diagram. It is not shipped.

## 4. Web images from Wikimedia Commons

All are freely licensed; each is credited in a visible caption with a link to its Commons file page. Images were resized to 960 px wide and re-encoded as progressive JPEG (quality 84); the hero is 1200 × 1500 px.

| File | Subject | Author | Licence | Source page | Used on |
| --- | --- | --- | --- | --- | --- |
| `hero-bluebell-wood.jpg` | Sun-dappled bluebell woodland | Mick Garratt | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Sun-Dappled_Bluebell_Wood_-_geograph.org.uk_-_8055209.jpg | Hero |
| `oak-leaves.jpg` | Sunlit oak leaves | Bob Harvey | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Sunlight_and_oak_leaves_-_geograph.org.uk_-_5887098.jpg | Point 1 |
| `red-fox.jpg` | Red fox in woodland | caroline legg | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Woodland_Red_Fox_in_the_rain!_(50441608443).jpg | Point 2 |
| `grey-heron.jpg` | Grey heron among reeds | Basile Morin | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Grey_heron_eating_fish_near_a_pond_of_Busan_Citizens_Park_in_South_Korea.jpg | Point 8 |
| `mushroom-floor.jpg` | Mushrooms on a forest floor | Netha Hussain | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Mushroom_on_Swedish_forest_floor_16.jpg | Point 9 |
| `sea-otter-kelp.jpg` | Sea otter floating in kelp | Robert Schwemmer / NOAA | Public domain | https://commons.wikimedia.org/wiki/File:Sea_otter_kelp_forest_Chumash_Heritage_National_Marine_Sanctuary.PNG | Point 10 |
| `cattle-pasture.jpg` | Cattle grazing on pasture | Quintin Soloviev | CC0 | https://commons.wikimedia.org/wiki/File:Grazing_cattle_on_a_pasture_in_eastern_New_Mexico.jpg | Point 19 |

`joyce-giraffe.gif` is the user-supplied giraffe animation used only in the footer signature; no external licence is claimed. The sea otter image was given `object-position: 38% 70%` so the animal stays in frame when the gallery crops it to a landscape tile. Two-image galleries use a dedicated two-column layout; three-image galleries use three columns; all collapse to one column below 640 px.

## 5. Interaction and layout QA

Automated Playwright suite (`qa_interactions.py`) exercised every interactive at 1440 × 1000 and 390 × 844. **Final run: 46 of 46 checks passed.** The energy waterfall was added after that suite and verified with dedicated Playwright checks.

- 19 cards: 14 Core + 5 Extended, syllabus labels `19.2.1`–`19.2.19` in order.
- 24 glossary cells (12 terms × English + 繁體中文); hide-Chinese, hide-English, reveal-on-tap and reset all work. Hide Chinese masks the 12 Chinese cells (the suite's first expectation of 6 was a test bug, corrected).
- Starter arrow game: three rounds, wrong answers reveal the correct arrow, completion message fires.
- Chain builder: rejects a non-producer start, rejects a decomposer, rejects an organism that cannot eat the previous link; builds a four-level chain with confetti; undo, clear, habitat tabs and the animated "Show me one" all work.
- Rocky-shore simulator: node inspection reports eats/eaten-by/level/role; trophic-level toggle; all three disturbances animate five years and print a ripple list; reset returns all populations to 100.
- Pyramid workshop: numbers/biomass toggle and both example habitats redraw; biomass note uses g/m²; grassland numbers renders five levels.
- Trophic sorter: all five organisms can be placed; wrong level shakes and explains; completion reaches 5/5.
- Extended match game: example pre-matched, remaining two clues match, completion message fires.
- Energy pyramid: producer-energy and efficiency sliders redraw four bars; 20% badge and values correct.
- 100 kJ budget: each stream explains its loss; fox challenge accepts 12% and offers a new question.
- Chain-length simulator: add/reset/efficiency controls work; efficiency change resets to one level; five levels reachable at 20%.
- Hero design: gold italic title, three-stat rule, circular 19.2 badge and a layered arch frame; the mobile badge is repositioned inside the viewport and the hero has no horizontal overflow.
- Hero photo: new bluebell woodland image by Mick Garratt (CC BY-SA 2.0), 1200 × 1500 px, credited in the caption; the mobile crop is 4:4.4 and causes no overflow.
- Energy waterfall: canvas draws four shelves and releases packets; 20% efficiency gives 100,000 → 20,000 → 4,000 → 800 kJ; badge and readout update; reset restarts at 10%; mobile canvas is 280 px tall and labels are drawn above the particles.
- Crops-versus-livestock: 20% slider gives 20,000 kJ direct, 4,000 kJ via cattle, 5× verdict (the suite's first expectation of 4× was a test bug, corrected).
- Both five-question quizzes: selecting the correct option each time reaches 5/5 and updates the score badge; restart works.
- All images load after scrolling; no application console errors. The only console message is Chromium's own "Permissions policy violation: compute-pressure", emitted by the YouTube embed, not by lesson code.
- Mobile: document scroll width equals viewport width (390 px) after fixing a flex `select`, the starter grid and arrow rows. Cards, galleries and footer reflow cleanly.
- Deep links (e.g. `/#pyramid-lab`) re-scroll after the JavaScript-rendered cards are injected, so the target lands below the sticky nav instead of hundreds of pixels short.

## 6. Design and technical decisions

- Plain HTML, CSS and ES modules; no build step for development, no backend, no cookies or accounts.
- Static Vercel build copies `index.html`, `src/*.js`, `src/styles.css`, `public/ppt-assets/*`, `public/logo.svg` and `public/manus-routes.json` into `dist/`.
- `serve.sh` creates the local `ppt-assets` symlink (ignored by git, matching the template) and starts Python's HTTP server on port 3000.
- Fonts: Fraunces (display) and DM Sans (text) from Google Fonts, with system serif/sans fallbacks.
- Palette: deep forest `#14342a`, paper `#f7f1e3`, sun `#d98a2b` / `#f0c05a`, coral `#b9563f` for the Extended part, sky `#2d7f83` for exam tips.
- Motion: scroll reveals, sun rays, drifting motes, arrow pulses, bar growth, canvas energy packets and confetti; all disabled under `prefers-reduced-motion`.
- Footer signature: user-supplied giraffe GIF at 50 pt (66.66 px) immediately before "Created by Ms. Joyce Ho" at 24 px, outside and directly above the dark syllabus alignment box.
- Accessibility: skip link, landmark regions, `aria-live` feedback, keyboard-operable web nodes and sorter slots, descriptive alt text, visible focus, 44 px minimum interactive targets.
