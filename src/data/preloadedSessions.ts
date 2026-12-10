import { HudState, StorySession } from '../types/ooc';

interface PlaythroughBeat {
  user?: string;
  narrative: string;
  image?: string;
  hud: HudState;
  choices?: string[];
}

const makeHud = (
  date: string,
  location: string,
  time: string,
  turn: number,
  skillsList: string[],
  statsList: string[],
  condition: string,
  inventory: string,
  relationships: string[],
  objective: string,
): HudState => ({
  date,
  location,
  time,
  bankLabel: 'Imperial Treasury',
  cash: 'Academy Stipend',
  card: 'Student ID: Awsomepats',
  assets: 'Hall A Dormitory Room',
  inventory,
  adventurerCard: '1st Year Freshman',
  skillName: 'Swordsmanship & Mana Integration (Hidden Pillaging Affinity)',
  abilities: skillsList,
  objective,
  turn,
  tier: 'Beginner',
  affiliation: 'Lumencia Academy',
  title: 'None',
  statusBadge: 'Normal🟢',
  skillsList,
  statsList,
  talentLine: 'Talent 5',
  condition,
  relationships,
});

const IMG_ELISE = '/assets/ooc_media/r01_lumencia_academy/char_15_elise.jpg';
const IMG_EMILY = '/assets/ooc_media/r01_lumencia_academy/char_12_emily.jpg';
const IMG_ANASTASIA = '/assets/ooc_media/r01_lumencia_academy/char_14_anastasia.jpg';
const IMG_LARIS = '/assets/ooc_media/r01_lumencia_academy/char_31_laris.jpg';
const IMG_ARTEMIS = '/assets/ooc_media/r01_lumencia_academy/char_08_artemis.jpg';
const IMG_ELENA = '/assets/ooc_media/r01_lumencia_academy/char_07_elena.jpg';
const IMG_RENA = '/assets/ooc_media/r01_lumencia_academy/char_03_rena.jpg';

const LUMENCIA_PLAYTHROUGH_BEATS: PlaythroughBeat[] = [
  {
    narrative: `D0 |IY 2024/09/01|Friday|08:00|☀️| Lumencia Academy Main Gate

The chill of dawn lingers over Asterion as carriages of gilded oak and iron line the approach to Lumencia Academy's soaring marble gates. Above the archway, the golden crest of the Empire catches the morning sun.

Noble scions in bespoke coats trade measured greetings while scholarship freshmen in plain travel cloaks tighten their grip on enrollment letters. You step across the cobblestone threshold quietly, keeping your aura veiled and your true pillaging skill hidden beneath an ordinary freshman demeanor.

Blue Knights standards ripple along the eastern colonnade, and Magic Department banners shimmer faintly to the west. Before the opening ceremony begins at noon, every incoming student must check in at the Main Hall.`,
    hud: makeHud(
      'IY 2024/09/01 (Friday)',
      'Lumencia Academy / Main Gate',
      '08:00',
      0,
      ['Swordsmanship: F[0/100]', 'Basic Mana Control: F[0/100]'],
      ['Body: F[0/100]', 'Mana: F[0/100]', 'INT: F[0/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Enrollment Letter, Standard Uniform',
      [],
      'Check in at the Main Hall and keep your unique skill concealed.',
    ),
  },
  {
    user: 'I walk into the Main Hall and approach the registration booth.',
    narrative: `D0 |IY 2024/09/01|Friday|08:15|☀️| Main Hall

Sunlight pours through towering stained-glass lancets onto polished white marble. Near the freshman reception counter, a poised silver-haired second-year wears the subtle white-rose lapel pin of the reception committee.

💬Elise | "Welcome to Lumencia Academy! Step right over to the registration desk and give your full name when you're ready. Don't worry about the crowds—everyone gets sorted before noon."`,
    image: IMG_ELISE,
    hud: makeHud(
      'IY 2024/09/01 (Friday)',
      'Lumencia Academy / Main Hall',
      '08:15',
      1,
      ['Swordsmanship: F[0/100]', 'Basic Mana Control: F[0/100]'],
      ['Body: F[0/100]', 'Mana: F[0/100]', 'INT: F[0/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Enrollment Letter, Standard Uniform',
      ['Elise(ExpMid)[5/neutral]'],
      'Register your name and collect your dormitory assignment.',
    ),
  },
  {
    user: 'I give my name, Awsomepats, register for Hall A dorms, and ask her where the Knight Department training grounds are.',
    narrative: `D0 |IY 2024/09/01|Friday|08:22|☀️| Main Hall

Elise verifies your seal cleanly in the ledger without prying beyond your registered stats, sliding across a brass Hall A key and a thick sky-blue binder.

💬Elise | "All checked in, Awsomepats—Hall A, Wing Two. Here is your Freshman Welcome Packet with the curfew schedule, map, and uniform voucher. As for the Knight Department Training Grounds, follow the eastern archway past the fountain until you hear wooden blades snapping. Just remember the opening ceremony starts at 14:00 in the Grand Auditorium!"

[Acquired: Freshman Welcome Packet, Academy Uniform]`,
    hud: makeHud(
      'IY 2024/09/01 (Friday)',
      'Lumencia Academy / Main Hall',
      '08:22',
      2,
      ['Swordsmanship: F[0/100]', 'Basic Mana Control: F[0/100]'],
      ['Body: F[0/100]', 'Mana: F[0/100]', 'INT: F[0/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform',
      ['Elise(ExpMid)[15/neutral]'],
      'Drop off luggage at Hall A and begin building foundational stats before the ceremony.',
    ),
  },
  {
    user: 'I drop off my packet at Hall A dorm, change into uniform, and head straight to the Knight Department training grounds to train hard until 13:30.',
    narrative: `D0 |IY 2024/09/01|Friday|09:30|☀️| Hall A -> Knight Department Training Grounds

After stowing your luggage in Hall A, you head out to the vast crushed-gravel sparring yard at 10:00. With most freshmen still mingling at welcome booths, the weapon racks are wide open. You draw an ashwood practice blade and drill basic vertical cuts, footwork pivots, squats, and weighted sprints until sweat soaks your collar.

Every repetition burns out excess hesitation, forcing your muscles to remember clean edge alignment.

[Body stat increased: F[15/100]]
[Swordsmanship skill increased: F[10/100]]
[Acquired: Practice Sword (Wooden Sword)]
[Condition changed: Tired]`,
    hud: makeHud(
      'IY 2024/09/01 (Friday)',
      'Lumencia Academy / Knight Dept. Training Grounds',
      '13:20',
      3,
      ['Swordsmanship: F[10/100]', 'Basic Mana Control: F[0/100]'],
      ['Body: F[15/100]', 'Mana: F[0/100]', 'INT: F[0/100]', 'Divinity: F[0/100]'],
      'Tired',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword',
      ['Elise(ExpMid)[15/neutral]'],
      'Attend the 14:00 opening ceremony at the Grand Auditorium.',
    ),
  },
  {
    user: 'I wash up quickly and take a quiet seat in the Grand Auditorium for the 14:00 opening ceremony.',
    narrative: `D0 |IY 2024/09/01|Friday|13:50|☀️| Grand Auditorium

A thousand freshmen fill the tiered amphitheater. When the chimes strike two, Headmaster Emily bounds cheerfully up to the podium, her eyes glinting with playful brilliance despite her petite frame.

💬Emily | "Welcome, new blades and bright flames of Lumencia! Whether your surname fills ten pages of peerage or just one line on a travel pass, the Empire expects great things—so try not to blow up a dorm tower on your first week, okay?"

D0 |IY 2024/09/01|Friday|14:15|☀️| Grand Auditorium

Student Council President Anastasia follows her at the lectern, crisp and untouchable in formal crimson-trimmed robes.

💬Anastasia | "Discipline separates legend from noise. Excel in both classwork and conduct, and Lumencia will answer in kind."`,
    image: IMG_EMILY,
    hud: makeHud(
      'IY 2024/09/01 (Friday)',
      'Lumencia Academy / Grand Auditorium',
      '14:30',
      4,
      ['Swordsmanship: F[10/100]', 'Basic Mana Control: F[0/100]'],
      ['Body: F[15/100]', 'Mana: F[0/100]', 'INT: F[0/100]', 'Divinity: F[0/100]'],
      'Tired',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword',
      ['Elise(ExpMid)[15/neutral]'],
      'Speak with senior officers or head to the Grand Library after dismissal.',
    ),
  },
  {
    user: 'As the crowd files out at 14:45, I briefly greet President Anastasia before heading to the Grand Library for three hours of foundational study, then meditate in the evening bathhouse.',
    narrative: `D0 |IY 2024/09/01|Friday|14:45|☀️| Auditorium Exit

You intercept Student Council President Anastasia near the marble doors with a brief, respectful question on cross-departmental study credits. Her gaze weighs your posture for a quiet second—noticing the subtle soreness of early afternoon blade drills—before she nods in approval.

💬Anastasia | "An unusual question on Day Zero, freshman. As long as your primary credits hold, the Council does not forbid cross-study. Keep that discipline."

D0 |IY 2024/09/01|Friday|15:00|☀️| Grand Library

For three uninterrupted hours, you bury yourself in elemental primers and imperial martial theory until the lamps sputter.

[INT stat increased: F[10/100]]

D0 |IY 2024/09/01|Friday|18:30|🌙| Academy Bath House

In the steaming mineral pools after sundown, your muscles unclench and a faint, cool thread of ambient mana responds cleanly to your slow breathing.

[Body stat increased: F[25/100]]
[Mana stat increased: F[10/100]]
[Acquired Skill: Basic Mana Control: F[1/100]]`,
    image: IMG_ANASTASIA,
    hud: makeHud(
      'IY 2024/09/01 (Friday)',
      'Lumencia Academy / Bath House',
      '20:15',
      5,
      ['Swordsmanship: F[10/100]', 'Basic Mana Control: F[1/100]'],
      ['Body: F[25/100]', 'Mana: F[10/100]', 'INT: F[10/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]'],
      'Return to Hall A before curfew, drill solo sword forms, and meditate until sleep.',
    ),
  },
  {
    user: 'I return to my dorm room by 21:00, drill silent sword forms, and practice circulating passive mana until falling asleep.',
    narrative: `D0 |IY 2024/09/01|Friday|21:00|🌙| Hall A Dormitory

With the wooden shutters drawn, you refine slow-motion sword strokes in your narrow room, marrying your wrist turn directly to each exhale. Lying down afterward, you trace thin loops of ambient mana along your forearms until drowsiness pulls you under.

[Swordsmanship skill increased: F[25/100]]
[Basic Mana Control skill increased: F[15/100]]`,
    hud: makeHud(
      'IY 2024/09/01 (Friday)',
      'Lumencia Academy / Hall A Dormitory',
      '22:45',
      6,
      ['Swordsmanship: F[25/100]', 'Basic Mana Control: F[15/100]'],
      ['Body: F[25/100]', 'Mana: F[10/100]', 'INT: F[10/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]'],
      'Dedicate Saturday (Day 1) to heavy sword conditioning, library theory, and bathhouse mana cycling.',
    ),
  },
  {
    user: 'On Day 1, I wake at 06:00 for 4 hours of intense sword and physical conditioning at the training grounds, refuel at the Dining Hall, read Principles of Aura Flow and Tactical Maneuvers for 5 hours in the Library, then float in the Bath House practicing mana density.',
    narrative: `D1 |IY 2024/09/02|Saturday|06:00|☀️| Knight Dept. Training Grounds

Mist still clings to the sand when you start your four-hour circuit. Hundreds of diagonal strikes carve cleanly through the chilly morning air until your palms throb and your stride steadies.

[Body stat increased: F[45/100]]
[Swordsmanship skill increased: F[45/100]]

D1 |IY 2024/09/02|Saturday|10:30|☀️| Dining Hall -> Grand Library

After clearing two platters of roast meat and barley bread, you claim a corner alcove in the Grand Library for five hours with *Principles of Aura Flow* and *Tactical Maneuvers*, sketching combat footwork diagrams in your notebook.

[INT stat increased: F[25/100]]
[Acquired Skill: Combat Theory: F[0/100]]

D1 |IY 2024/09/02|Saturday|16:30|🌤️| Bath House -> Hall A Dormitory

Drifting in hot mineral water, you compress mana beads across your palms without dispersing them, breaking past the stiff first barrier of basic circulation before resting for the night.

[Mana stat increased: F[30/100]]
[Basic Mana Control reached F+! Progress: F+[35/100] -> adjusted foundation F+[20/100]]`,
    hud: makeHud(
      'IY 2024/09/02 (Saturday)',
      'Lumencia Academy / Hall A Dormitory',
      '21:30',
      7,
      ['Swordsmanship: F[45/100]', 'Basic Mana Control: F+[20/100]', 'Combat Theory: F[0/100]'],
      ['Body: F[45/100]', 'Mana: F[30/100]', 'INT: F[25/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]'],
      'Attempt integrating mana into footwork on Day 2 and push deeper into specialized combat manuals.',
    ),
  },
  {
    user: 'On Day 2 morning, I test infusing mana into my steps for a one-second speed burst on the field, then spend 5 hours studying the Librarian\'s advanced manuals: Aura Manifestation for Martial Arts, Integrated Combat Principles, and The Flow of Mana for Physical Enhancement.',
    narrative: `D2 |IY 2024/09/03|Sunday|07:00|☀️| Knight Dept. Training Grounds

Channeling thin filaments of mana into your calves, you kick off the packed dirt—covering three paces in a single jarring blink before your stance catches the gravel in a skid. It is rough and drains your focus fast, yet unmistakably works.

[Mana-infused step prototype tested! Swordsmanship increased: F[65/100]]

D2 |IY 2024/09/03|Sunday|12:15|☀️| Grand Library -> Bath House

At the circulation counter, an elderly librarian points you toward a dust-flecked shelf holding *Aura Manifestation for Martial Arts*, *Integrated Combat Principles*, and *The Flow of Mana for Physical Enhancement*. For five straight hours you trace every diagram—bridging internal spell paths with martial footwork. By the time you finish mental sword simulations in the bathhouse at 17:45, the concepts click together into structured theory.

[INT stat increased: F[50/100]]
[Acquired Skill: Aura Theory: F[0/100]]
[Acquired Skill: Mana Integration: F[0/100]]`,
    hud: makeHud(
      'IY 2024/09/03 (Sunday)',
      'Lumencia Academy / Bath House',
      '18:10',
      8,
      [
        'Swordsmanship: F[65/100]',
        'Basic Mana Control: F+[20/100]',
        'Combat Theory: F[0/100]',
        'Aura Theory: F[0/100]',
        'Mana Integration: F[0/100]',
      ],
      ['Body: F[45/100]', 'Mana: F[30/100]', 'INT: F[50/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]'],
      'Walk back to Hall A courtyard before evening curfew.',
    ),
  },
  {
    user: 'While crossing Hall A Courtyard at 18:45, I spot a silver-haired knight freshman practicing alone and ask for a light spar without giving my name.',
    narrative: `D2 |IY 2024/09/03|Sunday|18:45|🌙| Hall A Courtyard

Lantern light slices across the paving stones as a dark-clad Knight Department freshman cuts through her shadow drills with terrifying precision. She lowers her wooden blade just enough to acknowledge your challenge, dark violet eyes unreadable.

💬Laris | "No names, just steel? Suit yourself. Do not blink."

Clack—crack! Her first thrust drives forward with disciplined academy form, nearly clipping your sleeve. Instead of meeting force with brute strength, you apply today's *Integrated Combat Principles*: yielding half a step, flickering a split-second pulse of mana into your pivot heel, and snapping your crossguard upward along her wrist. Her wooden sword spins cleanly across the cobblestones!

She retrieves her blade slowly, a tight ember of competitiveness flickering in her cool expression.

💬Laris | "...Sharp footwork. We will finish a proper bout next time."

D2 |IY 2024/09/03|Sunday|20:30|🌙| Hall A Dormitory

Back in your room, you dissect every exchange of that thirty-second bout in your notebook until late evening.

[Swordsmanship increased: F[70/100]]
[Combat Theory increased: F[15/100]]
[INT stat increased: F[55/100]]`,
    image: IMG_LARIS,
    hud: makeHud(
      'IY 2024/09/03 (Sunday)',
      'Lumencia Academy / Hall A Dormitory',
      '22:00',
      9,
      [
        'Swordsmanship: F[70/100]',
        'Basic Mana Control: F+[20/100]',
        'Combat Theory: F[15/100]',
        'Aura Theory: F[0/100]',
        'Mana Integration: F[0/100]',
      ],
      ['Body: F[45/100]', 'Mana: F[30/100]', 'INT: F[55/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]', 'Laris(ExpLo)[5/neutral]'],
      'Wake early on Monday (Day 3) for dawn training before first-day classes start.',
    ),
  },
  {
    user: 'On Day 3 at 04:00, I do early dawn training integrating mana into footsteps and blade strokes before heading to the Main Lecture Hall at 07:45.',
    narrative: `D3 |IY 2024/09/04|Monday|04:00|🌙| Knight Dept. Training Grounds

Before even the sentries stir at the outer gate, you lock in three hours of seamless conditioning—linking burst steps directly into low sweeping slashes until the mana transition stops stuttering.

[Body stat increased: F[60/100]]
[Mana stat increased: F[45/100]]
[Swordsmanship reached F+! F+[5/100]]
[Basic Mana Control increased: F+[25/100]]
[Mana Integration increased: F[10/100]]

D3 |IY 2024/09/04|Monday|07:45|☀️| Main Lecture Hall

Ten minutes before classes officially open, the tiered lecture hall fills rapidly. Near the front rows, Lilia Valenheart chats animatedly with classmates, Sera sharpens a quill with brisk efficiency, and Serena Caldwin sits upright near the aisle with stiff, watchful shoulders. You claim a quiet middle-row seat with a clear view of the dais.`,
    hud: makeHud(
      'IY 2024/09/04 (Monday)',
      'Lumencia Academy / Main Lecture Hall',
      '07:45',
      10,
      [
        'Swordsmanship: F+[5/100]',
        'Basic Mana Control: F+[25/100]',
        'Combat Theory: F[15/100]',
        'Aura Theory: F[0/100]',
        'Mana Integration: F[10/100]',
      ],
      ['Body: F[60/100]', 'Mana: F[45/100]', 'INT: F[55/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]', 'Laris(ExpLo)[5/neutral]'],
      'Attend the 08:00 Knight Department lecture with Professor Artemis.',
    ),
  },
  {
    user: 'During Professor Artemis\'s lecture, I take detailed notes and ask three pointed questions after class about mana-infused steps and aura compression timing.',
    narrative: `D3 |IY 2024/09/04|Monday|08:00|☀️| Main Lecture Hall

Knight Department Head Instructor Artemis strides onto the stage with martial precision, dismantling sloppy posture habits and laying out *Foundations of Knightly Combat*. When the bell dismisses the hall at 08:50, you catch her beside the podium with three rapid questions on stabilizing internal aura compression during directional step bursts.

Her silver brows lift fractionally.

💬Artemis | "Most freshmen spend two months just learning not to trip over their own scabbard, yet you're asking about transition lag in explosive footwork. Keep your core locked an instant before the calf release—not after—or you'll shear your own balance."

[Combat Theory increased: F[25/100]]
[Mana Integration increased: F[15/100]]`,
    image: IMG_ARTEMIS,
    hud: makeHud(
      'IY 2024/09/04 (Monday)',
      'Lumencia Academy / Main Lecture Hall',
      '08:55',
      11,
      [
        'Swordsmanship: F+[5/100]',
        'Basic Mana Control: F+[25/100]',
        'Combat Theory: F[25/100]',
        'Aura Theory: F[0/100]',
        'Mana Integration: F[15/100]',
      ],
      ['Body: F[60/100]', 'Mana: F[45/100]', 'INT: F[55/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]', 'Laris(ExpLo)[5/neutral]'],
      'Move to the 09:05 Magic Department lecture with Professor Elena.',
    ),
  },
  {
    user: 'At 09:05, I attend Professor Elena\'s Introduction to Mana & Arcane Principles, stay for post-class Q&A on Internal Mana Focus, then catch up to Rena in the hallway outside at 10:47.',
    narrative: `D3 |IY 2024/09/04|Monday|09:05|☀️| Arcane Lecture Hall

Professor Elena lounges casually against the lectern while glowing geometric circles suspend effortlessly above her palm. Across the aisle, a quiet crimson-haired freshman named Rena watches with unblinking clarity. After dismissal, you ask Elena about adapting [Internal Mana Focus] alongside martial kinetic circuits.

💬Elena | "Oh? Trying to weld vanguard footwork onto arcane circulation already? Bold little knight. Treat your internal gates like locks on a canal rather than a floodgate—pressurize locally, then vent forward."

[INT stat increased: F[65/100]]
[Mana Integration increased: F[30/100]]
[Combat Theory increased: F[30/100]]
[Aura Theory increased: F[5/100]]
[Basic Mana Control increased: F+[30/100]]`,
    image: IMG_ELENA,
    hud: makeHud(
      'IY 2024/09/04 (Monday)',
      'Lumencia Academy / Arcane Lecture Hall',
      '10:35',
      12,
      [
        'Swordsmanship: F+[5/100]',
        'Basic Mana Control: F+[30/100]',
        'Combat Theory: F[30/100]',
        'Aura Theory: F[5/100]',
        'Mana Integration: F[30/100]',
      ],
      ['Body: F[60/100]', 'Mana: F[45/100]', 'INT: F[65/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      ['Elise(ExpMid)[15/neutral]', 'Anastasia(MasLo)[10/neutral]', 'Laris(ExpLo)[5/neutral]'],
      'Talk briefly with Rena in the hallway before History of Empires.',
    ),
  },
  {
    user: 'Outside in the hallway at 10:47, I catch up to Rena and ask what she thinks about the upcoming freshman tournament.',
    narrative: `D3 |IY 2024/09/04|Monday|10:47|☀️| Class Hallway

You fall into step beside the calm red-haired mage outside the lecture doors. She pauses by a sunlit pillar, weighing your question with serene composure that hints at depths far beyond a normal first-year.

💬Rena | "The tournament favors spectacle early on, though true fundamentals always decide the final brackets. If you keep refining that strange mana synchronization of yours, people are going to stare."

She gives a faint, knowing smile before slipping down the corridor toward the eastern wing.`,
    image: IMG_RENA,
    hud: makeHud(
      'IY 2024/09/04 (Monday)',
      'Lumencia Academy / Class Hallway',
      '10:49',
      13,
      [
        'Swordsmanship: F+[5/100]',
        'Basic Mana Control: F+[30/100]',
        'Combat Theory: F[30/100]',
        'Aura Theory: F[5/100]',
        'Mana Integration: F[30/100]',
      ],
      ['Body: F[60/100]', 'Mana: F[45/100]', 'INT: F[65/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      [
        'Elise(ExpMid)[15/neutral]',
        'Anastasia(MasLo)[10/neutral]',
        'Laris(ExpLo)[5/neutral]',
        'Rena(7-circle)[10/neutral]',
      ],
      'Attend History of Empires with Professor Eldrin, debate after class, and finish afternoon lectures.',
    ),
  },
  {
    user: 'I attend History of Empires with Professor Eldrin, ask about Sir Kaelen of the Azure Blade over lunch with shepherd\'s pie, then complete Ethics and Conduct and Basic Runes until 15:00.',
    narrative: `D3 |IY 2024/09/04|Monday|10:55|☀️| History Amphitheater -> Dining Hall -> Rune Wing

Professor Eldrin spends the late-morning block dissecting past imperial campaigns, and during a thirty-minute post-class debate over a plate of hot shepherd's pie, your questions turn toward **Sir Kaelen of the Azure Blade**—the rare historical Grandmaster Knight who also reached the Seventh Circle of magic. Eldrin jots down three rare volumes in your notebook before hurrying back to faculty chambers:
• *The Azure Blade Manuscripts*
• *On the Confluence of Aura and Arcane* by Master Elara
• *The Unified Self*

D3 |IY 2024/09/04|Monday|14:00|☀️| Class Wing -> Class Hallway

You sit dutifully through Professor Alaric's *Ethics and Conduct* and Professor Seraphina's *Basic Runes*. The drills on standard noble etiquette and beginner chalk arrays crawl compared to Eldrin's revelation. When the final afternoon bell echoes at 15:00, you step back out into the bustling Class Hallway with your notebook tucked firmly under one arm.`,
    hud: makeHud(
      'IY 2024/09/04 (Monday)',
      'Lumencia Academy / Class Hallway',
      '15:00',
      33,
      [
        'Swordsmanship: F+[5/100]',
        'Basic Mana Control: F+[30/100]',
        'Combat Theory: F[30/100]',
        'Aura Theory: F[5/100]',
        'Mana Integration: F[30/100]',
      ],
      ['Body: F[60/100]', 'Mana: F[45/100]', 'INT: F[65/100]', 'Divinity: F[0/100]'],
      'Healthy',
      'Freshman Welcome Packet, Academy Uniform, Practice Sword, Notebook',
      [
        'Elise(ExpMid)[15/neutral]',
        'Anastasia(MasLo)[10/neutral]',
        'Laris(ExpLo)[5/neutral]',
        'Rena(7-circle)[10/neutral]',
      ],
      'Track down The Azure Blade Manuscripts, On the Confluence of Aura and Arcane, and The Unified Self in the Grand Library.',
    ),
    choices: [
      "I head straight to the Grand Library, determined to track down the Azure Blade Manuscripts and Master Elara's treatise before closing.",
      'I pause briefly in the hallway, frustrated by the mundane pace of my classes, and check my notes to see if any runes could boost focus.',
      'I stop by a bulletin board to look for any rumors of senior students or groups that might be studying mana integration secretly.',
    ],
  },
];

export function buildPreloadedSessions(): StorySession[] {
  const messages = LUMENCIA_PLAYTHROUGH_BEATS.flatMap((beat, idx) => {
    const out: StorySession['messages'] = [];
    if (beat.user) {
      out.push({
        id: `lum-u-${idx}`,
        role: 'user',
        content: beat.user,
      });
    }
    out.push({
      id: `lum-a-${idx}`,
      role: 'assistant',
      content: beat.narrative,
      hud: beat.hud,
      image: beat.image,
      choices: beat.choices,
      tierUsed: 'max',
      modelUsed: 'OOC Official Replay -> Max Pro',
    });
    return out;
  });

  const unlockedImages = Array.from(
    new Set(LUMENCIA_PLAYTHROUGH_BEATS.map((b) => b.image).filter(Boolean) as string[]),
  );

  return [
    {
      id: 'sess-lumencia-awsomepats-v1',
      storyId: 'story-1',
      storyTitle: 'Lumencia Academy',
      storyCover: '/assets/ooc_media/r01_lumencia_academy/cover.jpg',
      tierId: 'max',
      statusMode: 'full',
      avatarName: 'Awsomepats',
      messages,
      unlockedImages,
      userNotes: [
        'Protagonist: Awsomepats (1st Year Freshman, Talent 5, keeping hidden pillaging skill strictly secret).',
        'Key Timeline: Arrived IY 2024/09/01 (D0), trained relentlessly D0-D2, disarmed Laris anonymously in Hall A Courtyard on D2 night, attended D3 lectures (Artemis, Elena, Eldrin, Alaric, Seraphina).',
        'Current Stats: Body F[60/100], Mana F[45/100], INT F[65/100], Divinity F[0/100]; Swordsmanship F+[5/100], Basic Mana Control F+[30/100], Combat Theory F[30/100], Aura Theory F[5/100], Mana Integration F[30/100].',
        'Active Research Lead: Find Sir Kaelen of the Azure Blade books recommended by Professor Eldrin — The Azure Blade Manuscripts, On the Confluence of Aura and Arcane (Master Elara), and The Unified Self.',
      ].join('\n'),
      lengthDepth: '1.5x Output',
      writingStyle: 'Light Novel',
      memories: [
        'Secret: Possesses hidden pillaging skill alongside Talent 5.',
        'D2 Courtyard: Anonymously defeated Laris using a mana-infused pivot step.',
        'D3 Morning: Consulted Professor Artemis, Professor Elena, and caught up with Rena (7-circle).',
        'D3 Lunch: Learned of Sir Kaelen of the Azure Blade and three recommended books from Professor Eldrin.',
      ],
      viewSceneImage: true,
      updatedAt: 1796800000000,
    },
  ];
}
