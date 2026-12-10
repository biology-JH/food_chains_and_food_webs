// Cambridge IGCSE Biology 0610 (2026–2028), 19.2 Food chains and food webs.
// Core 1–14 and Supplement 15–19. Statements quote the official syllabus wording.

export const corePoints = [
  {
    n: 1,
    title: 'A food chain transfers energy',
    syllabus: '19.2.1',
    statement:
      'Describe a food chain as showing the transfer of energy from one organism to the next, beginning with a producer',
    text:
      'A food chain is a diagram that shows the transfer of energy from one organism to the next. It always begins with a producer, because that is where new energy enters the living part of the ecosystem. Each arrow means “is eaten by” — and, more precisely, “passes energy to”.',
    example:
      'Oak → caterpillar → blue tit → sparrowhawk. The oak captures light energy by photosynthesis; each consumer gains the chemical energy stored in its food.',
    tip: 'Exam tip: when you read an arrow aloud, say “passes energy to”, not “eats”.',
    images: [
      {
        src: '/ppt-assets/oak-leaves.jpg',
        alt: 'Sunlit oak leaves on a branch, with a blurred woodland behind',
        caption: 'An oak leaf is a solar panel: light energy becomes chemical energy, the first link in the chain.',
        credit: 'Bob Harvey, CC BY-SA 2.0',
        creditUrl:
          'https://commons.wikimedia.org/wiki/File:Sunlight_and_oak_leaves_-_geograph.org.uk_-_5887098.jpg'
      }
    ],
    questions: [
      ['What does each arrow in a food chain represent?', 'The transfer of energy from the food organism to the consumer that eats it.'],
      ['Why must a food chain begin with a producer?', 'Producers make organic nutrients using sunlight, so they are the entry point for energy into the chain.'],
      ['In “herring → harbour seal”, which way does the chemical energy travel?', 'From the herring to the seal.']
    ]
  },
  {
    n: 2,
    title: 'Construct and interpret a chain',
    syllabus: '19.2.2',
    statement: 'Construct and interpret simple food chains',
    text:
      'To construct a chain, start with a producer and add organisms in the order in which energy passes. To interpret one, read the arrows forwards: the organism at the tail is eaten by the organism at the head. The number of organisms is not the point — the links are.',
    example:
      'Grass → grasshopper → frog → snake. Grass is the producer; the grasshopper is the primary consumer; the frog is the secondary consumer; the snake is the tertiary consumer.',
    images: [
      {
        src: '/ppt-assets/red-fox.jpg',
        alt: 'A red fox looking towards the camera in a woodland',
        caption: 'A red fox is a secondary or tertiary consumer in a woodland chain such as oak → squirrel → fox.',
        credit: 'caroline legg, CC BY 2.0',
        creditUrl:
          'https://commons.wikimedia.org/wiki/File:Woodland_Red_Fox_in_the_rain!_(50441608443).jpg'
      }
    ],
    questions: [
      ['In “grass → grasshopper → frog”, what is the frog?', 'The secondary consumer.'],
      ['Which organism is the producer in “phytoplankton → zooplankton → herring”?', 'Phytoplankton.'],
      ['Write one valid food chain using grass, a rabbit and a fox.', 'Grass → rabbit → fox.']
    ]
  },
  {
    n: 3,
    title: 'A food web is a network of chains',
    syllabus: '19.2.3',
    statement: 'Describe a food web as a network of interconnected food chains and interpret food webs',
    text:
      'A food web is a network of interconnected food chains. It shows all the feeding relationships in a habitat, so it is a more realistic model than a single chain. The same species can sit at different trophic levels in different chains.',
    example:
      'On a rocky shore, a crab is a primary consumer when it eats seaweed and a secondary consumer when it eats limpets. A gull can be a tertiary or a quaternary consumer, depending on which chain you follow.',
    tip: 'Exam tip: when asked for “two chains”, trace two different routes through the web, not the same route twice.',
    images: [
      {
        src: '/ppt-assets/rocky-shore.jpg',
        alt: 'Sea stars and sea anemones crowded on a rocky shore at low tide',
        caption: 'A rocky shore packs many feeding links into a small space — a natural food web.'
      },
      {
        src: '/ppt-assets/marsh.jpg',
        alt: 'Flocks of wading birds on mudflats with a city skyline behind',
        caption: 'Mai Po wetland, Hong Kong: mudflat producers feed insects, fish and birds in a tangled web.'
      }
    ],
    questions: [
      ['Give two different chains that could end in a gull.', 'Phytoplankton → limpet → gull (3 levels); phytoplankton → zooplankton → herring → gull (4 levels).'],
      ['Why can one species occupy more than one trophic level?', 'It may eat organisms that belong to different trophic levels.'],
      ['How is a food web different from a food chain?', 'A web links several chains together; a chain is one single route.']
    ]
  },
  {
    n: 4,
    title: 'Producers capture new energy',
    syllabus: '19.2.4',
    statement:
      'Describe a producer as an organism that makes its own organic nutrients, usually using energy from sunlight, through photosynthesis',
    text:
      'A producer makes its own organic nutrients, usually by photosynthesis using energy from sunlight. Plants, algae and some bacteria are producers. They convert light energy into chemical energy stored in molecules such as glucose.',
    example:
      'Oak trees, seaweed and phytoplankton are producers. In a food chain they are always the first organism.',
    questions: [
      ['What is the energy source for most producers?', 'Sunlight.'],
      ['Name the process that producers use to make organic nutrients.', 'Photosynthesis.'],
      ['Why is a producer not a consumer?', 'It makes its own organic nutrients rather than feeding on other organisms.']
    ]
  },
  {
    n: 5,
    title: 'Consumers take energy from food',
    syllabus: '19.2.5',
    statement: 'Describe a consumer as an organism that gets its energy by feeding on other organisms',
    text:
      'A consumer gets its energy by feeding on other organisms. It cannot make its own organic nutrients, so it depends on the chemical energy stored in its food.',
    example: 'Caterpillars, blue tits, crabs, herring and humans are all consumers.',
    questions: [
      ['How does a consumer obtain energy?', 'By feeding on other organisms.'],
      ['Is a mushroom a consumer?', 'No — it is a decomposer, because it feeds on dead or waste organic material.'],
      ['Which word covers herbivores, carnivores and omnivores?', 'Consumers.']
    ]
  },
  {
    n: 6,
    title: 'Primary, secondary, tertiary, quaternary',
    syllabus: '19.2.6',
    statement:
      'State that consumers may be classed as primary, secondary, tertiary and quaternary according to their position in a food chain',
    text:
      'Consumers are classified by their position in a food chain. Primary consumers eat producers. Secondary consumers eat primary consumers. Tertiary consumers eat secondary consumers. Quaternary consumers eat tertiary consumers.',
    example:
      'Oak → caterpillar (primary) → blue tit (secondary) → sparrowhawk (tertiary). If an eagle ate the sparrowhawk, the eagle would be the quaternary consumer.',
    questions: [
      ['What is a secondary consumer?', 'An organism that eats a primary consumer.'],
      ['In a chain with five trophic levels, what is the top consumer called?', 'The quaternary consumer.'],
      ['A frog eats a grasshopper, which ate grass. What is the frog?', 'A secondary consumer.']
    ]
  },
  {
    n: 7,
    title: 'Herbivores eat plants',
    syllabus: '19.2.7',
    statement: 'Describe a herbivore as an animal that gets its energy by eating plants',
    text:
      'A herbivore is an animal that gets its energy by eating plants. Herbivores are primary consumers when they eat a producer directly.',
    example: 'Rabbits, caterpillars, limpets and grasshoppers are herbivores.',
    questions: [
      ['What does a herbivore eat?', 'Plants.'],
      ['Which trophic level does a herbivore usually occupy?', 'The second — it is a primary consumer.']
    ]
  },
  {
    n: 8,
    title: 'Carnivores eat other animals',
    syllabus: '19.2.8',
    statement: 'Describe a carnivore as an animal that gets its energy by eating other animals',
    text:
      'A carnivore is an animal that gets its energy by eating other animals. Carnivores can be secondary, tertiary or quaternary consumers, depending on where they feed in a chain.',
    example: 'Sparrowhawks, herring, seals and ladybirds are carnivores.',
    images: [
      {
        src: '/ppt-assets/grey-heron.jpg',
        alt: 'A grey heron standing among reeds at the edge of a pond',
        caption: 'A grey heron is a carnivore: it hunts fish, frogs and insects at the water’s edge.',
        credit: 'Basile Morin, CC BY-SA 4.0',
        creditUrl:
          'https://commons.wikimedia.org/wiki/File:Grey_heron_eating_fish_near_a_pond_of_Busan_Citizens_Park_in_South_Korea.jpg'
      }
    ],
    questions: [
      ['What does a carnivore eat?', 'Other animals.'],
      ['Is a sparrowhawk that eats a blue tit a primary or secondary consumer?', 'A secondary consumer.']
    ]
  },
  {
    n: 9,
    title: 'Decomposers recycle dead material',
    syllabus: '19.2.9',
    statement: 'Describe a decomposer as an organism that gets its energy from dead or waste organic material',
    text:
      'A decomposer gets its energy from dead or waste organic material. Bacteria and fungi break down dead organisms, fallen leaves and faeces. They release mineral ions back into the soil, so nutrients are recycled to producers. Decomposers feed at every trophic level rather than sitting at one fixed level.',
    example:
      'A mushroom on a fallen log, and bacteria in leaf litter, are decomposers. They close the loop: dead matter becomes mineral ions that plants can absorb again.',
    tip: 'Exam tip: “decomposer” is not the same as “detritivore” — but both feed on dead material. The syllabus asks for decomposers such as bacteria and fungi.',
    images: [
      {
        src: '/ppt-assets/mushroom-floor.jpg',
        alt: 'Two white mushrooms growing among moss and fallen leaves on a forest floor',
        caption: 'Mushrooms are the fruiting bodies of fungi — decomposers breaking down dead leaves and wood.',
        credit: 'Netha Hussain, CC BY-SA 3.0',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Mushroom_on_Swedish_forest_floor_16.jpg'
      }
    ],
    questions: [
      ['Where does a decomposer get its energy?', 'From dead or waste organic material.'],
      ['Why are decomposers important to producers?', 'They release mineral ions back into the soil, which producers absorb.'],
      ['Why does a decomposer not fit neatly into one trophic level?', 'It feeds on dead material from every level of the web.']
    ]
  },
  {
    n: 10,
    title: 'Humans can reshape a food web',
    syllabus: '19.2.10',
    statement:
      'Use food chains and food webs to describe the impact humans have through overharvesting of food species and through introducing foreign species to a habitat',
    text:
      'Overharvesting removes a species faster than it can reproduce. Because species are linked, the effect travels along the food web. Introducing a foreign (non-native) species can also disrupt a web: it may compete with native species for food or space, or prey on them.',
    example:
      'Kelp → sea urchin → sea otter. When sea otters are overhunted, urchins multiply and graze kelp forests down to bare “urchin barrens”. In Hong Kong, released red-eared sliders compete with native turtles for food and basking sites.',
    tip: 'Exam tip: describe the effect as a chain of consequences — “fewer X → more Y → less Z” — and name the direction each time.',
    images: [
      {
        src: '/ppt-assets/sea-otter-kelp.jpg',
        alt: 'A sea otter floating on its back among kelp fronds',
        caption: 'Kelp → sea urchin → sea otter. Remove the otter and the kelp forest unravels.',
        focus: '38% 70%',
        credit: 'Robert Schwemmer / NOAA, public domain',
        creditUrl:
          'https://commons.wikimedia.org/wiki/File:Sea_otter_kelp_forest_Chumash_Heritage_National_Marine_Sanctuary.PNG'
      },
      {
        src: '/ppt-assets/overharvesting.jpg',
        alt: 'A fishing net full of fish being hauled onto a boat',
        caption: 'Overharvesting removes food species faster than populations can recover.'
      },
      {
        src: '/ppt-assets/red-eared-slider.jpg',
        alt: 'A red-eared slider turtle resting on a fallen log in a pond',
        caption: 'A red-eared slider: a popular pet that can become an invasive competitor.'
      }
    ],
    questions: [
      ['Why can removing a top predator reduce the producer population?', 'Its prey increases, grazes more, and the producer population falls.'],
      ['How can an introduced species affect a food web?', 'It may compete with native species or prey on them, changing population sizes.'],
      ['A marsh is drained for housing. Predict one effect on its food web.', 'Reed-dwelling insects and their predators lose food and shelter, so populations fall or move away.']
    ]
  },
  {
    n: 11,
    title: 'Pyramids of numbers and biomass',
    syllabus: '19.2.11',
    statement: 'Draw, describe and interpret pyramids of numbers and pyramids of biomass',
    text:
      'An ecological pyramid has one bar per trophic level, with producers at the bottom. In a pyramid of numbers, bar width shows the number of individuals. In a pyramid of biomass, bar width shows the dry mass of living material at each level, measured in g/m² or kg/m².',
    example:
      'Oak woodland biomass: producers 800 g/m², primary consumers 120, secondary consumers 15, tertiary consumers 1.5. A pyramid of numbers would be misleading here: one oak tree supports hundreds of insects.',
    tip: 'Exam tip: label every bar with its trophic level and its unit, keep bar heights equal, and draw the bars centred on a common axis.',
    questions: [
      ['What does the width of a bar in a pyramid of biomass show?', 'The dry mass of living material at that trophic level.'],
      ['Why can a pyramid of numbers be inverted?', 'One large producer, such as a tree, can support many small consumers, so the bottom bar is narrow.'],
      ['What unit is used for biomass?', 'Grams per square metre (g/m²) or kilograms per square metre (kg/m²).']
    ]
  },
  {
    n: 12,
    title: 'Why biomass beats counting',
    syllabus: '19.2.12',
    statement:
      'Discuss the advantages of using a pyramid of biomass rather than a pyramid of numbers to represent a food chain',
    text:
      'A pyramid of biomass accounts for the size of organisms, so it gives a better picture of how much living material — and therefore stored energy — is available at each level. A count of individuals treats a tree and an aphid as “one each”, which hides the tree’s huge contribution.',
    example:
      'Oak woodland numbers: 1 oak → 1,000 aphids → 50 ladybirds → 2 birds. The numbers pyramid is narrow at the base and wide above it. The biomass pyramid, 800 → 120 → 15 → 1.5 g/m², is upright and shows the real decrease.',
    questions: [
      ['Why is a biomass pyramid more useful than a numbers pyramid for a woodland?', 'It accounts for the size of the trees.'],
      ['What does biomass exclude?', 'Water — biomass is usually measured as dry mass.'],
      ['Give one limitation of a pyramid of biomass.', 'It is a snapshot at one moment, so seasonal changes can distort it.']
    ]
  },
  {
    n: 13,
    title: 'Trophic level: a position, not a species',
    syllabus: '19.2.13',
    statement: 'Describe a trophic level as the position of an organism in a food chain, food web or ecological pyramid',
    text:
      'A trophic level is the position of an organism in a food chain, food web or ecological pyramid. Producers are the first trophic level; primary consumers the second; secondary consumers the third; tertiary consumers the fourth; quaternary consumers the fifth.',
    example: 'In “grass → grasshopper → frog → snake → hawk”, grass is level 1 and the hawk is level 5.',
    questions: [
      ['What is a trophic level?', 'The position of an organism in a food chain, food web or ecological pyramid.'],
      ['Which trophic level contains producers?', 'The first.'],
      ['What is the trophic level of a tertiary consumer?', 'The fourth.']
    ]
  },
  {
    n: 14,
    title: 'Read trophic levels from any model',
    syllabus: '19.2.14',
    statement:
      'Identify the following as the trophic levels in food webs, food chains and ecological pyramids: producers, primary consumers, secondary consumers, tertiary consumers and quaternary consumers',
    text:
      'You can read trophic levels from any model. In a food chain, count the links from the producer. In a food web, trace each chain separately — the same species may sit at different levels. In a pyramid, the bottom bar is always level 1.',
    example:
      'In the rocky-shore web, a limpet is a primary consumer (level 2) when it eats phytoplankton. A crab is a secondary consumer (level 3) when it eats limpets, but a primary consumer (level 2) when it eats seaweed.',
    images: [
      {
        src: '/ppt-assets/woodland.jpg',
        alt: 'Sunlight filtering through a dense spruce forest',
        caption: 'A woodland food web: trace each chain separately — one species can sit at more than one level.'
      }
    ],
    questions: [
      ['In a pyramid, which level is at the base?', 'Producers — trophic level 1.'],
      ['What is the trophic level of a secondary consumer?', 'The third.'],
      ['Can one species be at two trophic levels in the same web?', 'Yes — it depends which prey it is eating in that chain.']
    ]
  }
];

export const extendedPoints = [
  {
    n: 15,
    title: 'Pyramids of energy measure a rate',
    syllabus: '19.2.15',
    statement: 'Draw, describe and interpret pyramids of energy',
    text:
      'A pyramid of energy shows the energy transferred to each trophic level per unit area per year (kJ/m²/yr). Each bar represents the energy incorporated into new biomass at that level. Because energy is lost at every transfer, energy pyramids are always upright.',
    example:
      'Producers 100,000 → primary consumers 10,000 → secondary consumers 1,000 → tertiary consumers 100 kJ/m²/yr at 10% transfer.',
    tip: 'Exam tip: energy pyramids show a rate over time. The units must include “per year”.',
    images: [
      {
        src: '/ppt-assets/sunlight-canopy.jpg',
        alt: 'Rays of sunlight streaming through a forest canopy',
        caption: 'Energy enters as light, is stored as chemical energy, and is gradually lost as heat.'
      }
    ],
    questions: [
      ['What are the units of a pyramid of energy?', 'kJ/m²/year (energy per unit area per unit time).'],
      ['Why is an energy pyramid never inverted?', 'Energy is lost at each transfer, so each level contains less energy than the level below.'],
      ['If producers hold 50,000 kJ/m²/yr and 10% is transferred, what do primary consumers receive?', '5,000 kJ/m²/yr.']
    ]
  },
  {
    n: 16,
    title: 'Why use an energy pyramid?',
    syllabus: '19.2.16',
    statement:
      'Discuss the advantages of using a pyramid of energy rather than pyramids of numbers or biomass to represent a food chain',
    text:
      'A pyramid of energy shows the rate at which energy flows through each level over time. Unlike numbers, it is not distorted by organism size. Unlike biomass, it is not a snapshot and is not affected by seasonal storage. It therefore gives the most reliable comparison of the energy available at each level.',
    example:
      'Two woodlands may hold similar biomass in spring, but one may be producing new biomass much faster. Only the energy pyramid shows that difference.',
    questions: [
      ['Give one advantage of an energy pyramid over a biomass pyramid.', 'It shows a rate over time, not a snapshot.'],
      ['Give one advantage of an energy pyramid over a numbers pyramid.', 'It is not distorted by the size of individual organisms.'],
      ['Why are energy pyramids always upright?', 'Energy is lost at each transfer, so each level holds less energy.']
    ]
  },
  {
    n: 17,
    title: 'Why energy transfer is inefficient',
    syllabus: '19.2.17',
    statement: 'Explain why the transfer of energy from one trophic level to another is often not efficient',
    text:
      'Energy transfer is inefficient for three main reasons. Not all of the prey is eaten (uneaten parts). Some material is indigestible and leaves in faeces or excretory waste. Much of the rest is released as heat during respiration. Only the energy built into new biomass is available to the next trophic level.',
    example:
      'Of 100 kJ eaten by a consumer, about 50 kJ may be lost in faeces, 40 kJ as heat and only 10 kJ stored as new biomass — a 10% transfer. Real efficiencies vary, often between 5% and 20%.',
    tip: 'Exam tip: “heat” alone is not enough — link it to respiration. “Energy is lost as heat during respiration.”',
    questions: [
      ['Name three ways energy is lost between trophic levels.', 'Uneaten material, faeces or excretory waste, and heat released during respiration.'],
      ['Calculate the efficiency if 20,000 kJ is eaten and 2,500 kJ becomes new biomass.', '2,500 ÷ 20,000 × 100 = 12.5%.'],
      ['Why is only part of the energy in food available to the next level?', 'Some is uneaten, some is indigestible, and much is lost as heat in respiration.']
    ]
  },
  {
    n: 18,
    title: 'Why food chains are short',
    syllabus: '19.2.18',
    statement: 'Explain, in terms of energy loss, why food chains usually have fewer than five trophic levels',
    text:
      'Because only about 10% of energy passes to the next level, the energy available falls sharply at each step. After four or five transfers there is too little energy to support another population, so food chains usually have fewer than five trophic levels.',
    example:
      '1,000,000 → 100,000 → 10,000 → 1,000 → 100 kJ. A sixth level would receive only 10 kJ — far too little to support a population.',
    questions: [
      ['Why do food chains rarely have more than five trophic levels?', 'Energy is lost at each transfer, so too little remains to support another level.'],
      ['If 10% is transferred, how much of 50,000 kJ reaches the third trophic level?', '500 kJ.'],
      ['Would a 20% transfer efficiency allow longer chains? Explain.', 'Yes — more energy remains at each level, so an extra level may be supportable.']
    ]
  },
  {
    n: 19,
    title: 'Crops feed more people than livestock',
    syllabus: '19.2.19',
    statement:
      'Explain why it is more energy efficient for humans to eat crop plants than to eat livestock that have been fed on crop plants',
    text:
      'Eating crop plants directly involves fewer trophic levels than eating livestock that were fed on those crops. Each extra transfer loses energy, so a given area of land can support more people when the crops are eaten directly.',
    example:
      '10,000 kJ of wheat → 1,000 kJ to a human (one transfer). If the wheat is fed to cattle first, the human receives only about 100 kJ (two transfers).',
    tip: 'Exam tip: mention both the number of transfers and the energy lost at each transfer.',
    images: [
      {
        src: '/ppt-assets/wheat-field.jpg',
        alt: 'A golden wheat field under a blue sky',
        caption: 'A wheat field can feed people directly — or be fed to livestock first.'
      },
      {
        src: '/ppt-assets/cattle-pasture.jpg',
        alt: 'A herd of cattle grazing on an open pasture',
        caption: 'Cattle turn crop energy into meat and milk, but only about a tenth of the crop energy reaches them.',
        credit: 'Quintin Soloviev, CC0',
        creditUrl:
          'https://commons.wikimedia.org/wiki/File:Grazing_cattle_on_a_pasture_in_eastern_New_Mexico.jpg'
      }
    ],
    questions: [
      ['Why is a plant-based diet more energy efficient?', 'It avoids the energy lost in the crop-to-livestock transfer.'],
      ['State one reason livestock may still be useful.', 'They can graze land unsuitable for crops and digest cellulose that humans cannot.'],
      ['A field produces 100,000 kJ of crop energy. About how much reaches a human who eats the crop directly at 10% efficiency?', '10,000 kJ.']
    ]
  }
];
