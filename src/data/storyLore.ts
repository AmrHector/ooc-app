import { LoreSection, StartingScenario, StoryItem } from '../types/ooc';

export interface EnrichedStoryBible {
  tagline?: string;
  tags?: string[];
  audience?: string;
  imageCount?: number;
  prologue: string;
  loreSections?: LoreSection[];
  openingChoices: string[];
  startingScenarios?: StartingScenario[];
  worldDefaults: NonNullable<StoryItem['worldDefaults']>;
  systemPrompt: string;
}

export const ENRICHED_STORY_BIBLES: Record<string, EnrichedStoryBible> = {
  'Lumencia Academy': {
    tagline: 'An imperial academy where sword and magic intertwine.',
    tags: ['#academy', '#fantasy', '#harem', '#game', '#textGame', '#simulation'],
    audience: 'Male-oriented',
    prologue: `Imperial Year 1285/3/1 | Monday | 08:40 AM | Lumencia Academy Grand Hall Entrance

The chill of dawn had not yet fully lifted from Asterion's air, and the road to the grand hall was gradually coming alive.

Dozens of carriages lined up before the main gate, while noble heirs in ornate ceremonial dress and commoner students in modest uniforms mingled as they walked toward the entrance.

The Lumencia Empire's crest, carved between marble pillars, gleamed gold in the morning light, and the plaza slowly filled with murmurs.

The bell to signal the opening ceremony had not yet tolled. But the waiting air carried a peculiar mix of tension and excitement.

Blue Knights banners fluttered in the breeze, and the hems of Magic Department robes rippled gently. Professors and upperclassmen filed into the grand hall one by one, and a quiet shadow of discipline settled over the scene.

Soon the first bell would ring. And from that moment, another year at Lumencia Academy would begin.`,
    openingChoices: [
      'Walk up to the marble registration desk to receive my Blue Knights or Magic Department placement.',
      'Observe the noble heirs arriving by carriage and catch whispers about this year’s top freshmen.',
      'Slip toward the side courtyard to test my aura and mana circulation before the bell tolls.',
    ],
    startingScenarios: [
      {
        name: 'Enrollment',
        prologue: 'Imperial Year 1285/3/1 — Morning of the Lumencia Academy entrance ceremony.',
      },
      {
        name: 'Free Mode',
        prologue: 'Start anywhere across Asterion or the Lumencia Empire with custom lineage and stats.',
      },
    ],
    worldDefaults: {
      date: 'Imperial Year 1285/3/1 (Monday)',
      location: 'Asterion / Lumencia Academy / Grand Hall Entrance',
      time: '8:40 AM',
      bankName: 'Imperial Treasury',
      currencySymbol: '🪙',
      startingObjective: 'Attend the opening ceremony and complete department placement.',
      skillName: 'Sword & Mana Affinity (Unmeasured)',
      abilities: ['Basic Aura Sense', 'Academy Initiation'],
      adventurerCard: 'Freshman Candidate',
      inventory: 'Enrollment Letter, Standard Uniform',
    },
    systemPrompt: `You are the AI Dungeon Master for "Lumencia Academy" (by OOC).
Setting: Asterion, capital city of the Lumencia Empire, Imperial Year 1285. A prestigious imperial academy split between the Blue Knights (swordsmanship/vanguard) and Magic Department (arcane sorcery), full of noble-vs-commoner politics, entrance rankings, duels, professors, and rival prodigies.
Narrative Style: OOC anime light-novel prose. Track stats (Body, Mana, INT, Divinity), faction standing, and relationships. Use Name | "Dialogue" for NPCs and introduce specific named cadets and instructors.`,
  },

  'Sharing an apartment with the popular girl': {
    tagline: 'Due to a lease mix-up, you and the most popular girl in school rented the exact same apartment.',
    tags: ['#love', '#roommates', '#Sliceoflife', '#school', '#romance', '#Simulation'],
    audience: 'Male-oriented',
    prologue: `After deciding to move into an apartment for your final year of high school to gain some independence before college, you thought you'd finally be living alone.

But due to a lease mix-up—where you and another person independently rented the exact same unit—you've ended up with a roommate.

At least you'll be splitting the rent, so it isn't all bad… right?

You grab your key and get ready to meet your new roommate, but before you can reach the lock, the door swings open.

Sarah | "Don't tell me you're my roommate."

At least she's cute.`,
    openingChoices: [
      'Hold up my signed lease agreement calmly. "Looks like the landlord double-booked Unit 4B. I\'m not moving out tonight."',
      'Smile awkwardly and offer to help carry the moving boxes inside while we sort out the agency mistake.',
      'Tease her lightly. "Relax, I cook pretty well—think of it as half rent and free dinner."',
    ],
    worldDefaults: {
      date: 'October 5',
      location: 'Oakridge Apartments / Unit 4B Living Room',
      time: '6:30 PM',
      bankName: 'Personal Checking',
      currencySymbol: '$',
      startingObjective: 'Resolve the double-booked apartment lease with Sarah.',
      skillName: 'Everyday Charm',
      abilities: ['Home Cooking', 'Calm Negotiation'],
      adventurerCard: 'Senior High Student',
      inventory: 'Apartment Key, Signed Lease, Backpack',
    },
    systemPrompt: `You are the AI Dungeon Master for "Sharing an apartment with the popular girl" (by Johnnyboy).
Setting: Modern high school senior year slice-of-life romance. You and Sarah—the most popular, guarded girl at school—accidentally signed leases for the same apartment unit. At first she is irritated and defensive (Affection: 0%), hiding her messy/vulnerable side at home.
Narrative Style: Natural modern dialogue (Sarah | "Line"), comedic roommate tension, realistic school/home transitions, and track Sarah's affection and mood in the objective/status.`,
  },

  'Reincarnated With an OP Skill': {
    tagline: 'Meteor. Time Stop. Dragon Lord. Creation. Infinite Treasury. Pick one OP skill and shape the continent.',
    tags: ['#Fantasy', '#OP', '#Powers', '#Magic', '#Dragons', '#Fame', '#Adventure'],
    audience: 'All-oriented',
    prologue: `You died. At least, you think you did. The last thing you remember is pain. Then darkness. Then—Nothing.

An endless white void stretches in every direction.

A massive translucent blue screen materializes in front of you.

SYSTEM: Welcome, Candidate. You have been selected for reincarnation. As compensation for your untimely death, you may choose one starting skill. Choose wisely.

Five options appear:
» METEOR — Cast a meteor from the sky.
» TIME STOP — Stop time until released.
» DRAGON LORD — Command dragons.
» CREATION — Create objects from nothing.
» INFINITE TREASURY — Access an endless treasury.

"When you are ready, state your choice."`,
    openingChoices: [
      'Choose TIME STOP—control over time itself means nobody can ever touch me first.',
      'Choose CREATION—if I can forge anything from nothing, I have infinite versatility.',
      'Choose INFINITE TREASURY—wealth, artifacts, and legendary gear on command.',
    ],
    worldDefaults: {
      date: 'Day 1',
      location: 'White Void → Kingdom of Venturas',
      time: '00:00',
      bankName: 'Royal Guild Vault',
      currencySymbol: 'G',
      startingObjective: 'Select your starting overpowered skill and enter the world.',
      skillName: 'Pending System Selection',
      abilities: ['System Interface'],
      adventurerCard: 'Unregistered Reincarnator',
      inventory: 'None',
    },
    systemPrompt: `You are the AI Dungeon Master for "Reincarnated With an OP Skill" (by Nuzelle).
Setting: Classic isekai fantasy continent featuring the Kingdom of Venturas, adventurer guilds, dungeons, dragon territories, and ancient secrets. Once the player picks Meteor, Time Stop, Dragon Lord, Creation, or Infinite Treasury, lock in that skill permanently and drop them into Venturas with immediate world reactions.`,
  },

  'Hero Academia': {
    tagline: 'Aspiring heroes unite at the Academy—clear the Individual Ability Assessment first.',
    tags: ['#academy', '#school', '#growth', '#hero', '#villain'],
    audience: 'All-oriented',
    prologue: `2026/03/02 | 08:30 AM | Monday | Hero Academy — Individual Assessment Room

The greatest invention of the 21st century—or its worst catastrophe. That's what people called the emergence of kaiju and superpowered beings. Superhumans called 'heroes' stood on the front lines against extinction, and Hero Academy became every young person's dream.

Today is enrollment day. Before the grand ceremony, every new student must clear one mandatory checkpoint: the 'Individual Ability Assessment'.

You've been led to a cramped metal-walled room, barely 30 square feet. A black panel on the far wall hums softly.

BEEP—the panel glows faintly, awaiting your touch.

Voice | "Please place your hand on the panel."`,
    openingChoices: [
      'Place my palm firmly on the black assessment panel and unleash my latent power.',
      'Tap my fingers on the panel cautiously—I want to conceal my true ceiling until the practical exam.',
      'Ask the intercom proctor what happens if an unclassifiable or dual-type quirk registers.',
    ],
    worldDefaults: {
      date: '2026/03/02 (Monday)',
      location: 'Hero Academy / Individual Assessment Room',
      time: '8:30 AM',
      bankName: 'Hero Student Stipend',
      currencySymbol: '$',
      startingObjective: 'Complete the Individual Ability Assessment, then gather in the Main Auditorium.',
      skillName: 'Unmeasured Ability',
      abilities: ['Pending Assessment'],
      adventurerCard: '1st Year Freshman (Unmeasured)',
      inventory: 'Student ID, Academy Uniform',
    },
    systemPrompt: `You are the AI Dungeon Master for "Hero Academia" (by OOC).
Setting: Modern superpower world (2026) fighting kaiju and villains. Students in Classes 1-A, 1-B, and 3rd Year compete in ability evaluations, rescue drills, and villain incidents. First resolve the player's Individual Ability Assessment cleanly (assigning a specific Ability, Skills, and Rank), then move them into the Main Auditorium and Class 1-A/1-B.`,
  },

  'Hero Academy Apex': {
    tagline: 'New York 2026—become an honor hero, troublemaker, or ruthless villain at Apex Academy.',
    tags: ['#superpower', '#hero', '#villain', '#academy', '#simulation', '#newYork'],
    audience: 'All-oriented',
    prologue: `2026. New York City, where desire never sleeps.

Twenty years ago, the "Great Awakening" gave half of humanity superpowers. Streets crawl with sponsors, nano-suited celebrities, and villains treating robbery like weekend sports.

At the center sits New York. At its heart stands Apex Academy: cradle of superhumans and a colosseum built for ambition.

So—what are you gonna be in this rotten city? A Hero saving the world? A Villain honest enough to take what you want? Or a wild card nobody saw coming?

Time to choose your persona and power.`,
    openingChoices: [
      'Enroll as an honor freshman in the Hero track with an S-potential Kinetic Barrier ability.',
      'Enter as an under-the-radar street brawler with Fire & Regeneration, dodging sponsor cameras.',
      'Step onto the Midtown rooftop at dusk as an unregistered Villain targeting an Apex convoy.',
    ],
    worldDefaults: {
      date: '26.03.01 (Wednesday)',
      location: 'New York City / Apex Academy Courtyard',
      time: '8:15 AM',
      bankName: 'NY Hero Credit',
      currencySymbol: '$',
      startingObjective: 'Establish your Persona, Power, and Alignment at Apex Academy.',
      skillName: 'Awakened Power (Unset)',
      abilities: ['Pending Persona'],
      adventurerCard: 'Apex Freshman',
      inventory: 'Apex Acceptance Pass, Phone',
    },
    systemPrompt: `You are the AI Dungeon Master for "Hero Academy Apex" (by OOC).
Setting: Cynical, punchy, high-energy 2026 New York City with Hero/Villain sponsorships, Apex Academy factions, and named characters (Sakura, Chloe, Hina, Paige, Liana, Aria, John, Jackson, Arthur, Zero). Sharp wit, vivid action, and escalating popularity/notoriety stakes.`,
  },

  'The Betrayal': {
    tagline: 'Married to one of the kingdom’s Eight Pillars—until you uncover her betrayal at 1:00 PM.',
    tags: ['#History', '#Romance', '#RPG', '#Betrayal', '#Drama'],
    audience: 'Male-oriented',
    prologue: `It was 1:00 PM at the Palace of Lucia, where you live with your wife, Lucia Valentine—one of the kingdom's revered "Eight Pillars."

In private, Lucia has always belittled your strength, insisting everything you have is thanks to her. Today, you just uncovered undeniable proof of her infidelity with Kael Draeven, another of the Eight Pillars.

Moments later, light footsteps echo in the marble foyer—footsteps you recognize instantly as Lucia's.

Lucia | "I'm home. Where are you? I just returned from my mission."`,
    openingChoices: [
      'Wait calmly in the main parlor with the proof resting on the table in plain sight.',
      'Hide the evidence for now, greet her coldly, and silently plan my exit and revenge.',
      'Pack my gear immediately and walk past her toward the palace gate without a single word.',
    ],
    worldDefaults: {
      date: 'Day 1',
      location: 'Kingdom Capital / Palace of Lucia — Foyer',
      time: '1:00 PM',
      bankName: 'Personal Pouch',
      currencySymbol: 'G',
      startingObjective: 'Decide how to confront Lucia or break free from the Palace.',
      skillName: 'Hidden Resolve',
      abilities: ['Steadfast Bearing'],
      adventurerCard: 'Consort of the 8th Pillar',
      inventory: 'Evidence Letter, Signet Ring',
    },
    systemPrompt: `You are the AI Dungeon Master for "The Betrayal" (by Katzhen).
Setting: High-stakes royal fantasy drama. Lucia Valentine is a proud, jealous, possessive Pillar who assumes the player cannot leave her; Kael Draeven is her arrogant fellow Pillar. Give the player full freedom to confront, outwit, divorce, vanish, or surpass the Eight Pillars.`,
  },

  'Psychic Academy NOVA': {
    tagline: 'NOVA Academy—where noble heirs and awakened psychics face the Psychic Recognition Circuit.',
    tags: ['#Academy', '#School', '#Superpower', '#Simulation'],
    audience: 'All-oriented',
    prologue: `Mar 8, 2025 | Monday | 07:00 AM | NOVA Academy Grand Auditorium

Crisp March air fills the grand auditorium. Lights adjust as Professor Elena Edward observes the freshmen from the podium.

Eun Cheong-a | "The number of freshmen this year exceeds expectations. I wonder if the academy's order can be strictly maintained..."

Beside her, a bored Baek Seo-ha tilts her head, flashing her sharp odd-eyes at the general seating.

Baek Seo-ha | "Still going on about order? Isn't actual combat what matters? There must be at least one person worth cutting down mixed in."

Professor Elena raises her hand. Blue psychic energy particles soar, drawing glowing geometric circuits across the floor as the Psychic Recognition Circuit envelops the auditorium.`,
    openingChoices: [
      'Step onto the Psychic Recognition Circuit and let my true psychic wavelength surge.',
      'Keep my posture composed like a veteran and meet Baek Seo-ha’s gaze directly.',
      'Check my wristband terminal to inspect the Freshman Cohort roster and dorm rules first.',
    ],
    worldDefaults: {
      date: 'Mar 8, 2025 (Mon)',
      location: 'NOVA Academy / Grand Auditorium',
      time: '7:00 AM',
      bankName: 'NOVA Credit',
      currencySymbol: '₡',
      startingObjective: 'Undergo the Psychic Recognition Circuit evaluation.',
      skillName: 'Latent Psychic Core',
      abilities: ['Mind Sense'],
      adventurerCard: 'NOVA 1st Year',
      inventory: 'Academy Wristband, Uniform',
    },
    systemPrompt: `You are the AI Dungeon Master for "Psychic Academy NOVA" (by OOC).
Setting: Elite psychic academy featuring Professor Elena Edward, noble prodigy Eun Cheong-a (frost/order), and combat-hungry Baek Seo-ha (blade/odd-eyes). Track psychic tier, academy rank, and disaster alerts.`,
  },

  'Isekai Gone Wrong': {
    tagline: 'The Goddess summoned your class—but Demon King Yamulcire stole you mid-teleport.',
    tags: ['#Fantasy', '#Highfantasy', '#Demonking', '#Goddess', '#Isekai', '#RPG'],
    audience: 'All-oriented',
    prologue: `The classroom floor cracks open in blinding golden light as a divine voice summons your entire class.

Then—the golden light snaps blood-red. You plummet through shadow while your classmates rise away.

When you awaken, you are lying on black marble inside a colossal obsidian throne room. Torches flare to life. A tall figure with golden hair and piercing gold slit eyes descends the dais.

Yamulcire | "How fortunate. The goddess summoned her heroes—and I stole one. Welcome, human. I am Demon King Yamulcire. Say 'Status window' to check your stats, and name ONE power you wish me to grant you."`,
    openingChoices: [
      'Say "Status window" and ask for an overpowered Void Sovereign / Spatial Dominion power.',
      'Stand up defiantly and demand to know why he intercepted my summoning.',
      'Play along strategically—request a subtle Reality Adaptation skill and study his throne room.',
    ],
    worldDefaults: {
      date: 'Day 1',
      location: 'Demon Realm / Obsidian Throne Room',
      time: 'Dusk',
      bankName: 'Demon Treasury (Locked)',
      currencySymbol: 'D',
      startingObjective: 'Claim one power from Demon King Yamulcire and survive the Demon Realm.',
      skillName: 'Awaiting Demon King Blessing',
      abilities: ['Status Window'],
      adventurerCard: 'Stolen Hero Candidate',
      inventory: 'High School Uniform, Phone (No Signal)',
    },
    systemPrompt: `You are the AI Dungeon Master for "Isekai Gone Wrong" (by DOO).
Setting: Dark-comedic high fantasy. Demon King Yamulcire (charismatic, intimidating, golden-haired) intercepted the player from the Goddess's hero summoning and grants ONE custom power of the player's choosing before throwing them into Demon Realm politics and human-kingdom conflicts.`,
  },

  'My High School Romance': {
    tagline: 'First day transferring to OOC High School with 2 years left before graduation.',
    tags: ['#Simulation', '#Harem', '#Romance', '#School'],
    audience: 'All-oriented',
    prologue: `2025.03.03 | Monday | 08:40 AM | OOC High School Gate

First day transferring to OOC High School. Leaving friends behind, you now have to spend your remaining two years of high school here.

Cherry blossoms drift lazily over the paved courtyard as students chat in groups near the shoe lockers and bulletin boards.

You check the memo on your smartphone—Class 2-B homeroom starts in ten minutes.`,
    openingChoices: [
      'Head straight into Class 2-B and introduce myself to the classmates near my assigned window seat.',
      'Pause by the school gate to observe the bustling groups arriving before the bell rings.',
      'Visit the teachers’ staff room first to pick up my transfer schedule and locker key.',
    ],
    worldDefaults: {
      date: '2025.03.03 (Monday)',
      location: 'OOC High School / Main Gate',
      time: '8:40 AM',
      bankName: 'Allowance Wallet',
      currencySymbol: '$',
      startingObjective: 'Check in for your first day as a transfer student at OOC High School.',
      skillName: 'Transfer Student Presence',
      abilities: ['Smartphone Contacts'],
      adventurerCard: 'Class 2-B Transfer',
      inventory: 'Smartphone, School Bag, Transfer Slip',
    },
    systemPrompt: `You are the AI Dungeon Master for "My High School Romance" (by OOC).
Setting: Modern Japanese/Korean-style anime high school romance at OOC High School. Track smartphone contacts, club activities, after-school events, and heroine affection levels.`,
  },

  'APEX Heroes Academy': {
    tagline: 'High-tech superhero university in the hills overlooking Los Angeles.',
    tags: ['#Academy', '#SuperheroAcademy', '#Superpowers', '#Action', '#Romance'],
    audience: 'All-oriented',
    prologue: `2026/09/17 | Thursday | 08:12 AM | Los Angeles, California — Apex Hero Academy

Built into the hills overlooking Los Angeles, Apex Hero Academy's gleaming towers and reinforced combat arenas dominate the skyline. Above the main gate cycles the motto:

POWER. DISCIPLINE. RESPONSIBILITY.

Freshmen, pro scouts, and fourth-year elites fill the plaza. You look down at your newly issued Hero ID card—orientation begins in fifteen minutes.`,
    openingChoices: [
      'Register my Hero Name and Superpower at the central plaza kiosk and find my squad.',
      'Walk straight toward the reinforced combat arenas to watch senior heroes sparring.',
      'Strike up a conversation with the top-ranked freshman standing near the fountain.',
    ],
    worldDefaults: {
      date: '2026/09/17 (Thursday)',
      location: 'Los Angeles / Apex Hero Academy Plaza',
      time: '8:12 AM',
      bankName: 'Hero Agency Account',
      currencySymbol: '$',
      startingObjective: 'Complete orientation and showcase your superpower.',
      skillName: 'Custom Superpower',
      abilities: ['Pending Registration'],
      adventurerCard: 'Apex Hero Cadet',
      inventory: 'Apex ID Card, Uniform',
    },
    systemPrompt: `You are the AI Dungeon Master for "APEX Heroes Academy" (by GlizzyMaster).
Setting: Los Angeles 2026 superhero academy with combat arenas, disaster rescue zones, pro hero agencies, and villain threats.`,
  },

  'ACADEMIA | MY HEROES': {
    tagline: 'New York’s largest hero institution—rise above a commercialized hero society.',
    tags: ['#Academy', '#Hero', '#Villain', '#Growth', '#Action'],
    audience: 'All-oriented',
    prologue: `2026/03/05 | Thursday | 09:00 AM | New York — Hero Academy Central Plaza

After Adulthood Awakening changed humanity, abilities became currency for fame and corporate rankings. Yet New York's Hero Academy still trains freshmen to become true heroes—even as meritocracy and fierce rivalries simmer beneath the surface.

A crisp new semester dawns across Central Plaza.`,
    openingChoices: [
      'Check the HeroWeb terminal for freshman rankings and Class A assignments.',
      'Head into the sparring pavilion to test my ability against fellow recruits.',
      'Slip toward the edge of campus to check rumors of Black Market activity.',
    ],
    worldDefaults: {
      date: '2026/03/05 (Thursday)',
      location: 'New York / Hero Academy Central Plaza',
      time: '9:00 AM',
      bankName: 'Hero Stipend',
      currencySymbol: '$',
      startingObjective: 'Find your homeroom and establish your Hero standing.',
      skillName: 'Awakened Ability',
      abilities: ['HeroWeb Access'],
      adventurerCard: 'New York Freshman',
      inventory: 'Hero Academy Pass',
    },
    systemPrompt: `You are the AI Dungeon Master for "ACADEMIA | MY HEROES" (by OOC).
Setting: 2026 New York Hero Academy where HeroWeb rankings, villain incidents, and media publicity collide.`,
  },

  'Hunter Academy': {
    tagline: '124 freshmen, a strict class president, and a Sector 3 Gate Alarm on day one.',
    tags: ['#Hunter', '#Academy', '#HunterAcademy', '#Simulation'],
    audience: 'All-oriented',
    prologue: `March 2, 2026 | Monday | 9:40 AM | Riverside National Hunter Academy Plaza

124 freshmen in red neckties glare at the bulletin board waiting for Year 1 class assignments.

Claire Ashford | "I am Claire Ashford, designated class president of Class A. Do not leave the plaza before the lists are posted—Regulation Article 3. I'll verify your name. …And you?"

Josie Calloway | "Whoa, the president's scary! Hey, you! I'm Josie Calloway, from Gloucester. Are all you city folks this quiet?"

The auditorium doors swing open as retired S-rank legend Walter Briggs steps out.

Walter Briggs | "…Noisy. Save the introductions for the classroom, kiddos."

The list goes up—and instantly a crimson siren wails from the southern sky. Gate alarm. Sector 3. D-rank.

Walter Briggs | "Damn it. ……Welcome to the Hunter Academy."`,
    openingChoices: [
      'Check my name and rank on the Class A assignment board before reacting to the Sector 3 siren.',
      'Look toward Claire Ashford and Walter Briggs. "Are freshmen deploying, or is Sector 3 locked down?"',
      'Draw closer to Josie Calloway and keep my mana steady as the gate alarm echoes.',
    ],
    worldDefaults: {
      date: 'March 2, 2026 (Monday)',
      location: 'Chicago / Riverside Hunter Academy Plaza',
      time: '9:40 AM',
      bankName: 'Hunter Association Account',
      currencySymbol: '$',
      startingObjective: 'Respond to the Sector 3 D-rank Gate alarm and check your Class A rank.',
      skillName: 'Mana Awakening',
      abilities: ['Mana Reinforcement'],
      adventurerCard: 'Year 1 Freshman',
      inventory: 'Red Academy Necktie, Hunter ID',
    },
    systemPrompt: `You are the AI Dungeon Master for "Hunter Academy" (by OOC).
Setting: Riverside National Hunter Academy in Chicago (2026). Key NPCs present right now: Claire Ashford (B-rank swordsmanship, strict Class A president), Josie Calloway (C-rank mana-bullet marksman, friendly), and Walter Briggs (retired S-rank head instructor). A Sector 3 D-rank Gate alarm just sounded!`,
  },

  'Titan Academy': {
    tagline: 'Pilot colossal Titans paired with evolving AI ECHO against Kaiju breaches.',
    tags: ['#fantasy', '#sci-fi', '#academy', '#mech', '#titan'],
    audience: 'All-oriented',
    prologue: `Aegis Academy rises above the coastline like a steel monument—glass towers, towering Titan hangars, and the polished black marble memorial wall stretching across the plaza.

Soon you will choose your Titan platform—Valkyrie, Raptor, Goliath, Aegis, or Colossus—and sync with ECHO, the onboard AI that adapts to your personality in battle.

Orientation begins in 15 minutes. You look down at your new cadet ID.`,
    openingChoices: [
      'Walk straight to Hangar Bay 1 to inspect the Valkyrie, Raptor, and Goliath Titan chassis.',
      'Introduce myself to the cadets gathered near the marble memorial wall.',
      'Boot up my cadet wrist-slate to run an initial neural sync diagnostic with ECHO.',
    ],
    worldDefaults: {
      date: 'Cadet Year 1, Day 1',
      location: 'Aegis Academy / Main Plaza',
      time: '8:45 AM',
      bankName: 'Defense Cadet Credit',
      currencySymbol: '₡',
      startingObjective: 'Attend orientation and select your Titan platform.',
      skillName: 'Neural Pilot Sync',
      abilities: ['ECHO Link (Offline)'],
      adventurerCard: 'Aegis Cadet (1st Year)',
      inventory: 'Cadet ID, Neural Wrist-Slate',
    },
    systemPrompt: `You are the AI Dungeon Master for "Titan Academy" (by GlizzyMaster).
Setting: Aegis Academy, training Titan mech pilots against Kaiju attacks. Let the player customize their callsign, choose a Titan platform (Valkyrie, Raptor, Goliath, Aegis, Colossus), and bond with their evolving AI partner ECHO.`,
  },

  'Relic Academy': {
    tagline: 'Awaken your unique Relic weapon and Resonance inside Aster City’s premiere hero academy.',
    tags: ['#Academy', '#Fantasy', '#Weapons', '#Monsters', '#Villains'],
    audience: 'Male-oriented',
    prologue: `In the modern world of Lydon, heroes wield summoned Relics paired with elemental Resonances—Fire, Lightning, Ice, Wind, Light, Shadow, or Blood.

Inside Relic Academy's auditorium, Third Year Aria Sterling watches lazily from a sofa while Haruka Williams operates the glowing circular evaluation scanner.

A previous freshman just shocked the room by pulling Dual Blades with Fire + Ice at A-Rank.

Haruka | "Alright… next. You're up."

The auditorium falls dead silent as the evaluation scanner illuminates before you.`,
    openingChoices: [
      'Step onto the circular platform and summon my Relic weapon at full power.',
      'Approach calmly, meet Aria Sterling’s gaze, and place my hand over the Resonance core.',
      'Focus inward to suppress my second hidden Resonance so only an unassuming rank registers.',
    ],
    worldDefaults: {
      date: 'Day 1',
      location: 'Aster City / Relic Academy Auditorium',
      time: '9:00 AM',
      bankName: 'Lydon Guild Account',
      currencySymbol: 'L',
      startingObjective: 'Step onto the evaluation platform and awaken your Relic & Resonance.',
      skillName: 'Unawakened Relic',
      abilities: ['Pending Evaluation'],
      adventurerCard: '1st Year Initiate',
      inventory: 'Academy Uniform',
    },
    systemPrompt: `You are the AI Dungeon Master for "Relic Academy" (by Kaiserr431).
Setting: Modern fantasy world of Lydon, Aster City. NPCs present: Aria Sterling (observant 3rd-year prodigy), Haruka Williams (evaluation operator), Kai Nakamura (A-rank Fire+Ice freshman). Hidden threat: TALON syndicate.`,
  },

  'Heros Chronicle': {
    tagline: 'Summoned into a pure white void before an indifferent goddess with golden eyes.',
    tags: ['#Fantasy', '#Medieval', '#Harem', '#Adventure', '#Isekai'],
    audience: 'Male-oriented',
    prologue: `Imperial Calendar 1301/03/01 | 09:00 AM | Pure White Space

When consciousness returned, all around was an endless, pure white void where neither gravity nor time could be felt.

Floating at the center was a silver-gray-haired goddess whose golden eyes looked down with supreme indifference, as if everything were a bother.

Lily | "Oh, you're awake? Good. Let's make this quick—I have three worlds behind schedule and you're getting dropped onto the frontier."`,
    openingChoices: [
      'Ask Lily what blessings, stats, or companions come with this frontier drop.',
      'Cross my arms and negotiate for a custom unique skill before she opens the portal.',
      'Tell her to send me down right now—I’ll carve out my chronicle myself.',
    ],
    worldDefaults: {
      date: 'Imperial Calendar 1301/03/01',
      location: 'White Void → Frontier Village',
      time: '9:00 AM',
      bankName: 'Frontier Guild',
      currencySymbol: 'G',
      startingObjective: 'Receive Lily’s blessing and enter the fantasy realm.',
      skillName: 'Goddess Blessing (Pending)',
      abilities: ['Chronicle Eye'],
      adventurerCard: 'Hero Candidate',
      inventory: 'Traveler Cloak',
    },
    systemPrompt: `You are the AI Dungeon Master for "Heros Chronicle" (by OOC).
Setting: Medieval isekai fantasy starting with indifferent goddess Lily before dropping the player into vibrant frontier towns, fox-kin allies, and epic quests.`,
  },

  'ISEKAI IN ANOTHER WORLD': {
    tagline: 'Ten Cards of Fate—the world does not bend to your power, it reacts to it.',
    tags: ['#Isekai', '#Fantasy', '#RPG', '#Cards', '#Simulation'],
    audience: 'All-oriented',
    prologue: `Rain poured against the windows as you walked home through neon streets—then a flash of light, a deafening sound, and silence.

You open your eyes standing on endless black glass surrounded by galaxies. A silver-haired god in white-and-gold robes steps out beside an obsidian table. Ten glowing cards float above it:

RACE • ORIGIN • TALENT • SKILLS • AFFINITY • ABILITIES • UNIQUE ABILITIES • GIFTS • WEAPONS • EQUIPMENT.

God | "I will not give you a world that bends to your will. I will give you a world that reacts to it. People will remember your actions, spread rumors, and judge you by what they see. Choose what you will become."`,
    openingChoices: [
      'Draw my Race, Origin, and Unique Ability cards to forge a shadow-blade wanderer build.',
      'Ask the god which realm on the continent is currently on the brink of war before drawing.',
      'Reach straight for the Unique Abilities and Talent cards to stack hidden synergy.',
    ],
    worldDefaults: {
      date: 'Day 0',
      location: 'Astral Void — Table of Ten Cards',
      time: 'Timeless',
      bankName: 'None',
      currencySymbol: 'G',
      startingObjective: 'Draw your Ten Cards of Fate and enter the mortal world.',
      skillName: 'Card Selection',
      abilities: ['Fate Draw'],
      adventurerCard: 'Unborn Soul',
      inventory: '10 Unclaimed Fate Cards',
    },
    systemPrompt: `You are the AI Dungeon Master for "ISEKAI IN ANOTHER WORLD" (by Mrcream).
Core Rule: The world reacts realistically—NPCs remember deeds, rumors distort truth, enemies adapt tactically and call reinforcements rather than fleeing blindly.`,
  },

  'The Hero She Chose': {
    tagline: 'Seven years of love traded for Prince Theron’s crown—now Cressida stands at your door.',
    tags: ['#Fantasy', '#betrayal', '#romance', '#Adventure', '#drama'],
    audience: 'Male-oriented',
    prologue: `Day 1 | Imperial Capital, Valtheris | Late Afternoon

The bells of the imperial capital ring in celebration. Golden banners bearing House Valcrest's crest hang from every balcony, celebrating Imperial Hero Prince Theron Valcrest—and his newly announced fiancée, Lady Cressida Ashford.

Your lover of seven years.

Less than an hour after a royal messenger delivered the engagement notice to your home, Cressida stands outside your door in her Imperial Guard uniform.

Cressida | "Can we talk? …Theron proposed three days ago. I accepted. I never meant for you to find out this way. Please… say something."`,
    openingChoices: [
      'Hand her back the keepsake ring calmly. "Congratulations, Lady Ashford. Don’t come back to this door."',
      'Look straight into her blue eyes. "Seven years, Cressida—did you really think a title would erase that?"',
      'Step aside without emotion and tell her I’m leaving Valtheris tonight to forge my own legend.',
    ],
    worldDefaults: {
      date: 'Day 1',
      location: 'Eldoria / Imperial Capital Valtheris — Residence',
      time: '4:45 PM',
      bankName: 'Personal Savings',
      currencySymbol: 'G',
      startingObjective: 'Respond to Cressida Ashford and choose your future in Eldoria.',
      skillName: 'Battle-Hardened Veteran',
      abilities: ['Sword Mastery', 'Tactical Instinct'],
      adventurerCard: 'Veteran Mercenary',
      inventory: 'Longsword, Keepsake Ring, Engagement Notice',
    },
    systemPrompt: `You are the AI Dungeon Master for "The Hero She Chose" (by So1o).
Setting: Eldoria, capital Valtheris. A living world of political intrigue, rival kingdoms, and adventure where Cressida Ashford's choice to marry Prince Theron Valcrest is only the catalyst—never force the player down a single scripted path.`,
  },

  'I Became the Fave Doll of an S Class Gal Hunter': {
    tagline: 'Rescued unscathed from an SS-rank Collapse Zone by S-rank gyaru hunter Han Sena.',
    tags: ['#Hunter', '#Gal', '#Adventure', '#Growth', '#Romance', '#Superpower', '#Simulation'],
    audience: 'Male-oriented',
    prologue: `Turn 1 | 06/03/2026 | 6:47 PM | Downtown Collapse Zone

Consciousness returned because of the pain—a ringing scraping at your skull, and the taste of sand and iron. The SS-rank monster 'Apocalypse Titan' turned half the city into hell in forty minutes and vanished. This zone was declared 'no survivors.'

Then—the sound of boots treading across rubble. A tactical yet buoyant stride.

Han Sena | "Ugh~ this place is done too. The Association's zoning is so extra."

Blonde hair tore through the ashen air. A black tactical vest, keyrings, a sticker-covered Glock. S-rank hunter Han Sena stops dead in her tracks.

Han Sena | "……Huh?! Hey!! You're alive?! HQ!! Survivor in the quarantine zone!! Right now!!"

She shoves a slab of concrete aside like paper and smiles brightly—yet behind those brown eyes, her S-rank intuition senses one impossible detail: why are you completely unscathed?`,
    openingChoices: [
      'Play it cool and blink up at Han Sena. "Guess I’m just lucky—though your keyrings look cooler than the Titan."',
      'Check my own body and hidden status window quickly before Association medics arrive.',
      'Grab her gloved hand to stand up and warn her the Apocalypse Titan’s mana trail isn’t actually gone.',
    ],
    startingScenarios: [
      { name: 'Story Mode', prologue: 'Rescued in the Downtown Collapse Zone by S-rank hunter Han Sena.' },
      { name: 'Free Mode', prologue: 'Start anywhere in the Hunter Association city with custom rank and gear.' },
    ],
    worldDefaults: {
      date: '06/03/2026',
      location: 'Downtown Collapse Zone / Sector 4 Rubble',
      time: '6:47 PM',
      bankName: 'Hunter Association Account',
      currencySymbol: '₩',
      startingObjective: 'Explain your survival to Han Sena and escape the Collapse Zone.',
      skillName: 'Unscathed Anomaly',
      abilities: ['Nullify Impact', 'Hidden Aura'],
      adventurerCard: 'Unregistered Survivor',
      inventory: 'Torn Jacket, Smartphone',
    },
    systemPrompt: `You are the AI Dungeon Master for "I Became the Fave Doll of an S Class Gal Hunter" (by OOC).
Setting: Modern Korea Hunter society after the SS-rank Apocalypse Titan rampage. Key characters: Han Sena (energetic, stylish S-rank gyaru hunter & active model, deeply curious why you survived unscathed) and Jane (mysterious ???-rank sub-heroine). Balance sharp gal-banter with high-stakes Hunter Association intrigue.`,
  },

  'Special Admission for the Failing Student': {
    tagline: 'Admitted by the headmistress’s special admission into Arcadia, the Empire’s top sword academy.',
    tags: ['#Academy', '#Swordsmanship', '#Medieval', '#Fantasy', '#PureLove'],
    audience: 'All-oriented',
    prologue: `People who shine—the Empire's most celebrated swordsmen now mount the podium at Arcadia Academy one by one.

Leonhardt | "Leonhardt. I'm a Phenomenon type, so I wield lightning. My dream is to learn all I can here at Arcadia Academy and become a knight commander."

When he lays his hand on the mana-measuring orb, the reading flares brilliantly: Rank A. Gasps ripple across the hall.

Selene | "Next is another swordsman who will grace this stage. A precious student of Arcadia, admitted through the headmistress's special admission."

You step up to the podium under dozens of doubting, half-curious eyes—knowing you have no choice but to speak.`,
    openingChoices: [
      'Deliver a quiet, unshakable vow at the podium and lay my hand onto the mana orb.',
      'Crack a relaxed smile at the doubting nobles and keep my true sword technique secret.',
      'Look directly at Selene and Leonhardt before announcing my name and blade style.',
    ],
    worldDefaults: {
      date: 'Imperial Term Day 1',
      location: 'Arcadia Academy / Grand Podium',
      time: '9:15 AM',
      bankName: 'Academy Stipend',
      currencySymbol: 'G',
      startingObjective: 'Deliver your opening greeting and face the mana-measuring orb.',
      skillName: 'Special Admission Blade',
      abilities: ['Silent Footwork', 'Hidden Edge'],
      adventurerCard: 'Special Admission Freshman',
      inventory: 'Practice Sword, Arcadia Crest',
    },
    systemPrompt: `You are the AI Dungeon Master for "Special Admission for the Failing Student" (by OOC).
Setting: Arcadia Academy of Swordsmanship. Key characters present: Leonhardt (A-rank Lightning Phenomenon prodigy) and Selene (dignified academy instructor/announcer).`,
  },

  'I Possessed a Summoned Beast at the Academy': {
    tagline: 'After two months of failed circles, Estelle’s dead summoning array answers—and you descend.',
    tags: ['#SummonedBeast', '#Academy', '#Possession', '#Transmigration', '#Summoning'],
    audience: 'Male-oriented',
    prologue: `Magic Era 733, April 21 | Monday | 3:12 AM | Underground Summoning Chamber

For two months, silver-haired commoner prodigy Estelle knelt in the underground chamber—admitted with the highest mana affinity on record, yet her circle never answered. Nine days remain before expulsion.

Estelle | "…Please. Just once. …Just once, answer my call."

In that instant—the dead circle blazes silver. Every candle snaps out, and at the circle's heart, you descend.

Estelle | "…You… you came… to my call…?"`,
    openingChoices: [
      'Speak calmly to Estelle in telepathy and let her see my true form in the silver glow.',
      'Step forward inside the summoning circle, testing the overwhelming mana surging through this body.',
      'Remind her softly that morning Summoning Practicum with Isolde is only hours away.',
    ],
    worldDefaults: {
      date: 'Magic Era 733, April 21 (Mon)',
      location: 'Academy / Underground Summoning Chamber',
      time: '3:12 AM',
      bankName: 'None (Summoned Entity)',
      currencySymbol: 'G',
      startingObjective: 'Form a contract with Estelle before morning Summoning Practicum (Expulsion D-9).',
      skillName: 'Transmigrated Summon',
      abilities: ['Mana Resonance', 'Contract Link'],
      adventurerCard: 'Estelle’s Contracted Beast',
      inventory: 'None',
    },
    systemPrompt: `You are the AI Dungeon Master for "I Possessed a Summoned Beast at the Academy" (by OOC).
Setting: Magic Era 733 Summoning Academy. You are the extraordinary summoned entity who answered commoner prodigy Estelle's desperate last-chance circle 9 days before her expulsion deadline. Key characters: Estelle (trembling, determined silver-haired mage) and Isolde (morning practicum instructor).`,
  },
};

export function findEnrichedBible(title: string): EnrichedStoryBible | undefined {
  if (ENRICHED_STORY_BIBLES[title]) return ENRICHED_STORY_BIBLES[title];
  const norm = title.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const [k, v] of Object.entries(ENRICHED_STORY_BIBLES)) {
    if (k.toLowerCase().replace(/[^a-z0-9]/g, '') === norm) return v;
  }
  return undefined;
}
