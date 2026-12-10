import { GoogleGenAI } from '@google/genai';
import { MODEL_TIERS } from '../data/models';
import { ChatMessage, HudState, ModelTierId, StoryItem } from '../types/ooc';

export interface DmTurnResult {
  narrative: string;
  hud?: HudState;
  infoBanner?: { title: string; detail?: string };
  image?: string;
  choices: string[];
  modePrompt?: boolean;
  tierUsed?: ModelTierId;
  modelUsed?: string;
}

// Track temporary per-model 429/503 cooldowns so subsequent turns skip throttled endpoints
const modelCooldownUntil = new Map<string, number>();

function getDepthMultiplier(lengthDepth: string): number {
  if (lengthDepth === 'Short') return 0.65;
  if (lengthDepth === '1.5x Output') return 1.35;
  if (lengthDepth === 'Long') return 1.65;
  return 1.0;
}

export function getInitialHudForStory(story: StoryItem): HudState {
  const d = story.worldDefaults;
  const sym = d?.currencySymbol ?? 'G';
  return {
    date: d?.date ?? 'Day 1',
    location: d?.location ?? `${story.title} / Starting Area`,
    time: d?.time ?? '9:00 AM',
    bankLabel: d?.bankName ?? 'Personal Account',
    cash: `${sym}0`,
    card: `${sym}0`,
    assets: 'None',
    inventory: d?.inventory ?? 'None',
    adventurerCard: d?.adventurerCard ?? 'Unregistered',
    skillName: d?.skillName ?? 'Latent Ability',
    abilities: d?.abilities ?? ['Basic Focus'],
    objective: d?.startingObjective ?? 'Explore the opening scene.',
    turn: 0,
  };
}

function getLastHud(messages: ChatMessage[], story: StoryItem): HudState {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].hud) return messages[i].hud!;
  }
  return getInitialHudForStory(story);
}

function getTurnCount(messages: ChatMessage[]): number {
  let maxTurn = 0;
  for (const m of messages) {
    if (m.hud && m.hud.turn > maxTurn) maxTurn = m.hud.turn;
  }
  return maxTurn;
}

/**
 * Handles the faithful scripted opening beats of "Reincarnated With an OP Skill 2"
 * (System panel -> Display mode -> Arden map -> Westwood Turn 1), then lets live
 * Gemini AI drive every subsequent action cleanly without getting stuck.
 */
function tryScriptedOpSkill2Turn(
  story: StoryItem,
  userAction: string,
  messages: ChatMessage[],
  avatarName: string,
  hasApiKey: boolean,
): DmTurnResult | null {
  if (story.rank !== 29) return null;

  const lower = userAction.toLowerCase();
  const hasChosenSkill = messages.some((m) => m.infoBanner?.title.includes('ACQUIRED'));
  const hasChosenMode = messages.some(
    (m) => m.hud !== undefined || m.content.includes('Are you ready to spawn'),
  );

  // Beat 1: Player chooses starting skill from the glowing SYSTEM panel
  if (!hasChosenSkill) {
    const pickedSkill = lower.includes('authority')
      ? 'AUTHORITY'
      : lower.includes('shapeshifter')
      ? 'SHAPESHIFTER'
      : lower.includes('adaptation')
      ? 'ADAPTATION'
      : lower.includes('beast')
      ? 'BEAST TAMER'
      : 'SKILL THIEF';

    const abilityLine =
      pickedSkill === 'SKILL THIEF'
        ? 'Starting Ability: ⏱️ Time Stop (5 seconds)\nAll abilities: 30-second cooldown after use.'
        : pickedSkill === 'AUTHORITY'
        ? 'Starting Ability: 👑 Command Pulse (3 seconds)\nAll abilities: 30-second cooldown after use.'
        : `Starting Ability: ✨ ${pickedSkill} Core\nAll abilities: 30-second cooldown after use.`;

    return {
      narrative: `The moment your finger touches the glowing text, the panel **shatters**.\n\nFragments of blue light scatter outward like broken glass—then freeze mid-air. Every shard reverses course, spiraling inward, converging on your chest.\n\nYou feel it hit.\n\nNot pain. Something deeper. Like a lock turning inside your ribcage. A mechanism clicking into place that was always meant to be there.\n\nYour vision whites out for half a second.\n\nWhen it clears, a single line of text burns in the air before you:\n\n[[INFO_BANNER]]\n\n${abilityLine}\n\nThe text fades. The void hums.\n\nThen a new panel assembles itself—three options this time, each one displayed with a brief example beneath it.\n\nC H O O S E   Y O U R   S T A T U S   D I S P L A Y\n\nThis choice is permanent. Choose carefully.`,
      infoBanner: {
        title: `💠 ${pickedSkill} — ACQUIRED`,
      },
      modePrompt: true,
      choices: [
        "I'll go with FULL. I want to know exactly what I'm dealing with in this new world.",
        "I'll choose MINIMAL. Just give me the essentials; I don't need my screen cluttered with useless noise.",
        "I ignore the prompts and try to punch the void. Seriously? I'm not choosing anything until someone explains what's going on.",
      ],
    };
  }

  // Beat 2: Player picks status display mode -> spawns in Westwood with Arden map
  if (!hasChosenMode) {
    const modeLabel = lower.includes('minimal')
      ? 'MINIMAL'
      : lower.includes('hidden') || lower.includes('ignore')
      ? 'HIDDEN'
      : 'FULL';

    return {
      narrative: `You select '${modeLabel}'. The options dissolve, and the void around you begins to shimmer. It feels like the entire dimension is collapsing inward, funneling towards a single point.\n\nA bright light engulfs you, pulling you through a sensation of extreme pressure and then sudden, profound emptiness.\n\nThen, a forest.\n\nThe air is cool and damp, thick with the scent of rich earth and pine. Sunlight struggles to penetrate the dense canopy overhead, casting dappled shadows across the forest floor. You hear the rustling of leaves in a gentle breeze, the distant chirping of unseen birds.\n\nYou stand on a carpet of soft moss and fallen leaves. Around you, ancient trees with thick, gnarled trunks rise toward the sky. It's a primeval, vibrant green world.\n\nYou are alone.\n\n[[IMAGE]]\n\nAre you ready to spawn, ${avatarName}?`,
      image: '/assets/scenes/arden_map.jpg',
      choices: [
        "I'm ready. Let's see what this new world has to offer.",
        "I take a deep breath and start walking. I'm done waiting around.",
        "I stare at the status panel. Let's see who I can steal a skill from first.",
      ],
    };
  }

  // Beat 3: Turn 1 -> Westwood arrival
  const lastTurn = getTurnCount(messages);
  if (lastTurn === 0) {
    const base = getInitialHudForStory(story);
    return {
      hud: { ...base, turn: 1 },
      narrative: `Turn 1\n\nYou are now in Westwood. The air is cool and damp, thick with the scent of rich earth and pine. Sunlight struggles to penetrate the dense canopy overhead, casting dappled shadows across the forest floor. You hear the rustling of leaves in a gentle breeze, the distant chirping of unseen birds. You stand on a carpet of soft moss and fallen leaves. Around you, ancient trees with thick, gnarled trunks rise toward the sky. It's a primeval, vibrant green world. You are alone.`,
      choices: [
        'I need to find civilization. I start walking in the direction where the trees seem thinner, keeping my eyes sharp for any tracks.',
        'This silence is unsettling. I crouch down and inspect the ground for footprints, trying to figure out what kind of creatures live here.',
        'I climb the highest nearby tree to get a better vantage point. I need a map, or at least a sign of where I actually am.',
      ],
    };
  }

  // Scripted Turn 2 & 3 only if player takes the footprint/basilisk route OR offline fallback
  if (lastTurn === 1 && (lower.includes('footprint') || lower.includes('track') || lower.includes('crouch'))) {
    const prev = getLastHud(messages, story);
    return {
      hud: { ...prev, time: '8:05 AM', objective: 'Investigate the fresh reptilian tracks.', turn: 2 },
      narrative: `Turn 2\n\nYou crouch down, brushing aside a few damp leaves. The soil is soft, yielding easily to pressure. You scan the immediate area.\n\nAt first, you see nothing but the natural indentations of roots and rocks. But as you look closer, near the base of a particularly large oak, you spot something.\n\nIt's a track.\n\nIt's not a boot print. It's large—about the size of a dinner plate—and pressed deep into the mud. It looks reptilian, with three distinct, clawed toes pointing forward and a heavy heel pad. The edges of the print are sharp, suggesting whatever made it passed by recently.\n\nThe silence of the forest suddenly feels less peaceful and more expectant.`,
      choices: [
        'I follow the fresh tracks deeper into Westwood, keeping Time Stop ready if I need an opening strike.',
        'I retreat quietly behind a thick oak trunk and listen for movement before advancing.',
        "I climb onto a heavy overhead branch above the trail to ambush whatever comes back.",
      ],
    };
  }

  if (lastTurn === 2 && (lower.includes('follow') || lower.includes('trail') || lower.includes('track'))) {
    const prev = getLastHud(messages, story);
    return {
      hud: {
        ...prev,
        location: 'Aetheria / Arden / Westwood / Deep Forest / —',
        time: '8:15 AM',
        objective: 'Survive the basilisk encounter.',
        turn: 3,
      },
      image: '/assets/scenes/basilisk.jpg',
      narrative: `Turn 3\n\nYou follow the prints deeper into Westwood. The tracks are consistent—heavy, deliberate, spaced evenly. Whatever made them wasn't running. It was **hunting**.\n\nThe forest grows denser. The canopy thickens overhead, filtering the morning light into thin, golden shafts that pierce through the gloom. The air feels heavier here. More humid. The birdsong has stopped entirely.\n\nYou push through a curtain of low-hanging vines and step into a small clearing.\n\nAnd you freeze.\n\n[[IMAGE]]\n\nIt's **massive**.\n\nThe creature coils in the center of the clearing, easily fifteen meters long from snout to tail. Its scales shimmer with an oily, greenish-black sheen, each one the size of your palm. The head is broad and angular, crowned with a ridge of bony spikes. Its eyes—slitted, yellow, unblinking—are fixed on something in the underbrush to your left.\n\nIt hasn't noticed you yet.\n\nIts body tenses. The muscles beneath those scales ripple. It's preparing to strike.\n\nThen you see what it's watching.\n\nA deer. Small, trembling, caught between two fallen logs with no escape route.\n\nThe basilisk's jaws part slightly. A low, rattling hiss escapes its throat.\n\nYou have maybe three seconds before it moves.`,
      choices: [
        'I hold my breath and activate Time Stop, sprinting toward the basilisk to strike at its eyes while it is frozen.',
        'I back slowly into the dense brush before the basilisk shifts its gaze away from the deer.',
        "I grab a heavy stone and hurl it at the basilisk's head to lure it away from the trapped deer.",
      ],
    };
  }

  // If offline (no key) and on Turn 3+ basilisk victory beat
  if (!hasApiKey && lastTurn >= 3 && lower.includes('time stop') && !messages.some((m) => m.infoBanner?.title.includes('ACID'))) {
    const prev = getLastHud(messages, story);
    return {
      hud: {
        ...prev,
        inventory: 'Heavy branch',
        abilities: [...prev.abilities, 'Acid Spray — Spit corrosive acid up to 10 meters (30s cooldown)'],
        objective: 'Meet the four approaching adventurers.',
        turn: lastTurn + 1,
      },
      infoBanner: {
        title: '💠 NEW ABILITY STOLEN',
        detail: 'Acid Spray — Spit corrosive acid up to 10 meters. (30s cooldown)',
      },
      image: '/assets/scenes/party.jpg',
      narrative: `Turn ${lastTurn + 1}\n\nYou activate Time Stop.\n\nThe world **freezes again**. You drive a splintered branch deep into the basilisk's exposed throat.\n\nTime resumes.\n\n**CRACK—**\n\nThe basilisk thrashes violently before collapsing motionless onto the moss. A sharp pulse of electric energy surges into your chest.\n\n[[INFO_BANNER]]\n\nYou stand over the massive corpse, breathing hard. Then footsteps crunch through the underbrush.\n\n??? | "The tracking spell's going haywire—something killed it!"\n??? | "Move faster! If someone poached our quest target, I'm gonna be **pissed**."\n??? | "Reina, wait—we don't know what we're walking into."\n??? | "Then let's find out."\n\nFour figures emerge from the treeline on the opposite side of the clearing.\n\n[[IMAGE]]\n\nThey stop when they see you standing over the basilisk's corpse.`,
      choices: [
        'I drop the branch, hold up my hands, and smile. "Just finished a hunt. You guys lost?"',
        'I immediately sprint into the thickest part of the forest to slip past before they surround me.',
        'I keep my guard up and ask Reina who sent their party after the basilisk.',
      ],
    };
  }

  return null;
}

function buildLocalFallbackResponse(
  story: StoryItem,
  userAction: string,
  messages: ChatMessage[],
  errorNote?: string,
): DmTurnResult {
  const prev = getLastHud(messages, story);
  const nextTurn = prev.turn + 1;
  const beats = [
    `You follow through immediately: "${userAction}"\n\nThe immediate tension shifts as nearby observers react to your move, opening a new path forward through ${prev.location}.`,
    `Your decision changes the pace of the scene at once. A new voice cuts across the moment as fresh details and stakes come into focus.`,
    `Rather than staying still, the world responds dynamically to what you just attempted—revealing an unexpected complication and a new lead nearby.`,
  ];
  const noteLine = errorNote ? `\n\n*(Connection note: ${errorNote})*` : '';

  return {
    hud: {
      ...prev,
      turn: nextTurn,
    },
    narrative: `Turn ${nextTurn}\n\n${beats[nextTurn % beats.length]}${noteLine}`,
    choices: [
      `Press the advantage in ${prev.location} and confront what just emerged.`,
      `Question the nearest person directly about the situation.`,
      `Reposition quietly and inspect any clues or items around me.`,
    ],
  };
}

function buildEventLedger(messages: ChatMessage[], limit = 14): string {
  const lines: string[] = [];
  let turnNum = 0;
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    if (m.role === 'user') {
      turnNum++;
      const next = messages[i + 1];
      const outcomeSnippet = next?.role === 'assistant'
        ? next.content.replace(/\s+/g, ' ').slice(0, 220)
        : '';
      lines.push(`- Action ${turnNum}: "${m.content}" -> Outcome: ${outcomeSnippet}`);
    }
  }
  return lines.slice(-limit).join('\n');
}

const HONORIFIC_PREFIX_RE =
  /^(?:professor|headmaster|president|vice\s+president|princess|prince|saintess|instructor|master|sir|lady|lord|captain|commander|elder|doctor|dr\.?)\s+/i;

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function stripHonorifics(name: string): string {
  let prev = name.trim();
  for (let i = 0; i < 3; i++) {
    const next = prev.replace(HONORIFIC_PREFIX_RE, '').trim();
    if (next === prev) break;
    prev = next;
  }
  return prev.toLowerCase();
}

function findCharacterByExactName(
  candidate: string,
  characters: { name: string; image?: string }[],
): { name: string; image: string } | undefined {
  const norm = stripHonorifics(candidate);
  if (!norm || norm.length < 2) return undefined;

  for (const c of characters) {
    if (!c.image) continue;
    const charNorm = stripHonorifics(c.name);
    const charFirst = charNorm.split(/\s+/)[0];
    if (norm === charNorm || (charFirst.length >= 3 && norm === charFirst)) {
      return { name: c.name, image: c.image };
    }
    // Check multi-word speaker like "Elise Reihart" when character card is "Elise"
    if (charNorm.length >= 3 && norm.split(/\s+/).includes(charNorm)) {
      return { name: c.name, image: c.image };
    }
  }
  return undefined;
}

export function matchPresentCharacterOrScene(
  narrativeText: string,
  story: StoryItem,
  requestedKey: string | null | undefined,
  prevTurnImage?: string,
): string | undefined {
  const picturedChars = (story.characters ?? []).filter((c) => Boolean(c.image));
  const gallery = story.galleryImages ?? [];

  // 1. Highest priority: explicit OOC dialogue speakers in the current narrative (e.g. 💬Elise | "...")
  const speakerMatches: { name: string; image: string }[] = [];
  for (const rawLine of narrativeText.split('\n')) {
    const line = rawLine.trim();
    if (!line || /^D\d+\s*\|/.test(line)) continue;
    const m = line.match(/^(?:💬\s*)?([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'. -]{1,34}?)\s*\|/);
    if (!m) continue;
    const matched = findCharacterByExactName(m[1], picturedChars);
    if (matched && !speakerMatches.some((s) => s.image === matched.image)) {
      speakerMatches.push(matched);
    }
  }

  if (speakerMatches.length > 0) {
    const freshSpeaker = speakerMatches.find((s) => s.image !== prevTurnImage);
    return freshSpeaker?.image;
  }

  // 2. Next priority: Gemini's explicit sceneImageKey, ONLY verified to actually appear in narrativeText
  if (typeof requestedKey === 'string' && requestedKey.trim()) {
    const reqNorm = stripHonorifics(requestedKey);
    const sceneMatch = gallery.find(
      (g) => g.label.toLowerCase() === requestedKey.trim().toLowerCase(),
    );
    if (sceneMatch && sceneMatch.src !== prevTurnImage) {
      return sceneMatch.src;
    }

    const charFromReq = picturedChars.find((c) => {
      const charNorm = stripHonorifics(c.name);
      return charNorm === reqNorm || charNorm.split(/\s+/)[0] === reqNorm;
    });
    if (charFromReq?.image && charFromReq.image !== prevTurnImage) {
      const firstToken = stripHonorifics(charFromReq.name).split(/\s+/)[0];
      if (firstToken.length >= 3) {
        const capToken = firstToken.charAt(0).toUpperCase() + firstToken.slice(1);
        if (new RegExp(`\\b${escapeRegex(capToken)}\\b`).test(narrativeText)) {
          return charFromReq.image;
        }
      }
    }
  }

  // 3. Conservative fallback: only if a pictured character explicitly speaks or enters in prose (no substring matching)
  for (const c of picturedChars) {
    if (!c.image || c.image === prevTurnImage) continue;
    const rawFirst = c.name.trim().split(/\s+/)[0];
    if (rawFirst.length < 3) continue;
    const capToken = rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1);
    const activeActionRe = new RegExp(
      `(?:💬\\s*${escapeRegex(capToken)}|\\b${escapeRegex(capToken)}\\b\\s*(?:says|said|asks|asked|replies|replied|whispers|whispered|calls|called|greets|greeted|smiles|smiled|steps\\s+forward|enters|entered|arrives|arrived|appeared|answers|answered|interrupts|interrupted))`,
    );
    if (activeActionRe.test(narrativeText)) {
      return c.image;
    }
  }

  return undefined;
}

function tryParseJsonResponse(rawText: string): Record<string, any> | null {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    // Extract first {...} JSON object block if extra commentary surrounded it
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      const slice = cleaned.slice(start, end + 1);
      try {
        return JSON.parse(slice);
      } catch {
        // Attempt trailing-comma cleanup
        const repaired = slice.replace(/,\s*([}\]])/g, '$1');
        try {
          return JSON.parse(repaired);
        } catch {
          return null;
        }
      }
    }
    return null;
  }
}

export async function generateDmTurn(params: {
  apiKey: string;
  story: StoryItem;
  messages: ChatMessage[];
  userAction: string;
  tierId: ModelTierId;
  avatarName: string;
  userNotes: string;
  lengthDepth: string;
  writingStyle: string;
  memories: string[];
}): Promise<DmTurnResult> {
  const {
    apiKey,
    story,
    messages,
    userAction,
    tierId,
    avatarName,
    userNotes,
    lengthDepth,
    writingStyle,
    memories,
  } = params;

  const trimmedKey = apiKey.trim();
  const scripted = tryScriptedOpSkill2Turn(story, userAction, messages, avatarName, Boolean(trimmedKey));
  if (scripted) {
    await new Promise((r) => setTimeout(r, 450));
    return scripted;
  }

  if (!trimmedKey) {
    await new Promise((r) => setTimeout(r, 500));
    return buildLocalFallbackResponse(
      story,
      userAction,
      messages,
      'Add a Gemini API key in the MY tab for live AI storytelling.',
    );
  }

  const tier = MODEL_TIERS.find((t) => t.id === tierId) ?? MODEL_TIERS[3];
  const lastHud = getLastHud(messages, story);
  const nextTurn = lastHud.turn + 1;

  const isCompactModel = tier.geminiModel.startsWith('gemma-') || tier.id === 'basic';
  const ledger = buildEventLedger(messages, isCompactModel ? 10 : 16);
  const recentTranscript = messages
    .slice(isCompactModel ? -4 : -8)
    .map((m) => `${m.role === 'user' ? 'PLAYER ACTION' : 'DM NARRATIVE'}: ${m.content.slice(0, isCompactModel ? 700 : 1600)}`)
    .join('\n\n---\n\n');

  const priorChoices = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant' && m.choices?.length)?.choices ?? [];

  const prevTurnImage = [...messages].reverse().find((m) => m.role === 'assistant')?.image;
  const artworkCandidates: { key: string; src: string }[] = [
    ...(story.characters ?? [])
      .filter((c) => c.image)
      .slice(0, 40)
      .map((c) => ({ key: c.name, src: c.image! })),
    ...(story.galleryImages ?? [])
      .slice(0, 10)
      .map((g) => ({ key: g.label, src: g.src })),
  ];

  const hasRichOocHud = Boolean(
    lastHud.tier ||
      lastHud.affiliation ||
      lastHud.skillsList?.length ||
      lastHud.statsList?.length ||
      lastHud.relationships?.length,
  );

  const tokenBudget = Math.min(
    4096,
    Math.max(450, Math.round(tier.maxOutputTokens * getDepthMultiplier(lengthDepth))),
  );

  const prompt = `
${story.systemPrompt}

ACTIVE GENERATION TIER (${tier.name.toUpperCase()} — ${tier.description}):
${tier.tierDirective}
Target Length: ${tier.targetParagraphs} (User Length Setting: ${lengthDepth}, Writing Style: ${writingStyle}).

CRITICAL OFFICIAL OOC STORYTELLING, ANTI-REPETITION & PROGRESSION RULES:
1. NEVER repeat, loop, or paraphrase scenes, openings, descriptions, or choices from earlier turns.
2. ALWAYS resolve the PLAYER ACTION concretely in your opening beat, then advance time, character reactions, training gains, and plot stakes forward.
3. Open scenes (and major time/location transitions) with an OOC scene header line formatted as:
   D<DayNumber> |IY YYYY/MM/DD|DayOfWeek|HH:MM|☀️ (or 🌤️/🌙)| Specific Location
   For longer rich turns, you may naturally advance across 2-3 timestamped sub-scenes (e.g. arriving, interacting, transitioning later).
4. Include bracketed RPG notifications inline whenever stats, skills, or insights progress, formatted strictly as:
   [Stat/Skill growth description, e.g. INT stat slightly increased through deep research]
5. Write in authentic OOC anime light-novel prose with sensory details, occasional punchy single-line beats, **bold** emphasis on key impact words, and format every spoken NPC line strictly as:
   💬Name | "Dialogue"
6. Provide 3 genuinely NEW, concrete next-action choices that move the plot forward (never repeat prior choices).
7. CHARACTER IMAGE RULE (STRICT): ONLY set "sceneImageKey" to a name from Pictured Characters/Scenes below if that exact character is PHYSICALLY PRESENT and speaking or acting in the scene right now. If the protagonist is alone (reading, sleeping, training solo), with unnamed NPCs (librarian, generic guard), or only thinking/discussing an absent character, set "sceneImageKey": null.

Story Title: ${story.title} (${story.genre})
Player Avatar: ${avatarName}
Player Notes (Canon State & Secrets): ${userNotes || 'None'}
Key Memories: ${memories.length ? memories.join(' | ') : 'None'}
Pictured Characters/Scenes Available: ${artworkCandidates.map((a) => a.key).join(', ') || 'None'}

Previous Events Ledger (DO NOT REPEAT THESE BEATS):
${ledger || '(Opening turn)'}

Previous Choices Already Shown (DO NOT REPEAT):
${priorChoices.map((c, i) => `${i + 1}. ${c}`).join('\n') || 'None'}

Current RPG HUD State:
${JSON.stringify({ ...lastHud, turn: nextTurn })}

Recent Transcript:
${recentTranscript}

CURRENT PLAYER ACTION (Turn ${nextTurn}):
${userAction}

Respond ONLY with raw valid JSON matching this schema (no markdown code fences or commentary outside the JSON):
{
  "narrative": "D<Day> |IY YYYY/MM/DD|Day|HH:MM|☀️| Location\\n\\nProse strictly matching ${tier.name.toUpperCase()} tier (${tier.targetParagraphs})...",
  "hud": {
    "date": "updated date string",
    "location": "Region / Area / Subarea",
    "time": "updated clock time (advanced appropriately)",
    "bankLabel": "${lastHud.bankLabel}",
    "cash": "updated cash",
    "card": "updated card",
    "assets": "updated assets",
    "inventory": "updated comma-separated inventory",
    "adventurerCard": "updated rank or role",
    "skillName": "active primary skill or trait",
    "abilities": ["ability 1", "ability 2"],
    "objective": "updated concrete current objective",
    "turn": ${nextTurn}${
    hasRichOocHud
      ? `,
    "tier": "${lastHud.tier ?? 'Beginner'}",
    "affiliation": "${lastHud.affiliation ?? ''}",
    "title": "${lastHud.title ?? 'None'}",
    "statusBadge": "${lastHud.statusBadge ?? 'Normal🟢'}",
    "skillsList": ${JSON.stringify(lastHud.skillsList ?? [])},
    "statsList": ${JSON.stringify(lastHud.statsList ?? [])},
    "talentLine": "${lastHud.talentLine ?? ''}",
    "condition": "${lastHud.condition ?? 'Healthy'}",
    "relationships": ${JSON.stringify(lastHud.relationships ?? [])}`
      : ''
  }
  },
  "infoBanner": null,
  "sceneImageKey": null,
  "choices": [
    "Fresh action choice 1.",
    "Fresh action choice 2.",
    "Fresh action choice 3."
  ]
}
`;

  const ai = new GoogleGenAI({ apiKey: trimmedKey });
  const rawChain = Array.from(new Set([tier.geminiModel, ...tier.fallbackModels, 'gemini-3.5-flash-lite']));
  const now = Date.now();
  const ready = rawChain.filter((m) => (modelCooldownUntil.get(m) ?? 0) <= now);
  const cooling = rawChain.filter((m) => (modelCooldownUntil.get(m) ?? 0) > now);
  const candidateModels = [...ready, ...cooling];

  let lastError = '';

  for (const modelName of candidateModels) {
    try {
      const isGemma = modelName.startsWith('gemma-');
      const config: Record<string, unknown> = {
        temperature: tier.temperature,
        maxOutputTokens: tokenBudget,
      };
      if (!isGemma) {
        config.responseMimeType = 'application/json';
      }

      const response = await Promise.race([
        ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config,
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error(`Timeout after 16s on ${modelName}`)), 16000),
        ),
      ]);

      const rawText = response.text?.trim() ?? '';
      const parsed = tryParseJsonResponse(rawText);

      if (!parsed || !parsed.narrative) {
        lastError = `Malformed JSON response from ${modelName}`;
        continue;
      }

      const banner =
        typeof parsed.infoBanner === 'string' && parsed.infoBanner.trim()
          ? { title: parsed.infoBanner.trim() }
          : parsed.infoBanner?.title
          ? {
              title: String(parsed.infoBanner.title),
              detail: parsed.infoBanner.detail ? String(parsed.infoBanner.detail) : undefined,
            }
          : undefined;

      const narrativeText = String(parsed.narrative);
      const matchedImage = matchPresentCharacterOrScene(
        narrativeText,
        story,
        parsed.sceneImageKey,
        prevTurnImage,
      );

      return {
        narrative: narrativeText,
        image: matchedImage,
        tierUsed: tier.id,
        modelUsed: modelName,
        hud: parsed.hud
          ? {
              date: String(parsed.hud.date ?? lastHud.date),
              location: String(parsed.hud.location ?? lastHud.location),
              time: String(parsed.hud.time ?? lastHud.time),
              bankLabel: String(parsed.hud.bankLabel ?? lastHud.bankLabel),
              cash: String(parsed.hud.cash ?? lastHud.cash),
              card: String(parsed.hud.card ?? lastHud.card),
              assets: String(parsed.hud.assets ?? lastHud.assets),
              inventory: String(parsed.hud.inventory ?? lastHud.inventory),
              adventurerCard: String(parsed.hud.adventurerCard ?? lastHud.adventurerCard),
              skillName: String(parsed.hud.skillName ?? lastHud.skillName),
              abilities: Array.isArray(parsed.hud.abilities)
                ? parsed.hud.abilities.map(String)
                : lastHud.abilities,
              objective: String(parsed.hud.objective ?? lastHud.objective),
              turn: Number(parsed.hud.turn ?? nextTurn),
              ...(lastHud.tier || parsed.hud.tier ? { tier: String(parsed.hud.tier ?? lastHud.tier) } : {}),
              ...(lastHud.affiliation || parsed.hud.affiliation
                ? { affiliation: String(parsed.hud.affiliation ?? lastHud.affiliation) }
                : {}),
              ...(lastHud.title || parsed.hud.title ? { title: String(parsed.hud.title ?? lastHud.title) } : {}),
              ...(lastHud.statusBadge || parsed.hud.statusBadge
                ? { statusBadge: String(parsed.hud.statusBadge ?? lastHud.statusBadge) }
                : {}),
              ...(Array.isArray(parsed.hud.skillsList)
                ? { skillsList: parsed.hud.skillsList.map(String) }
                : lastHud.skillsList
                ? { skillsList: lastHud.skillsList }
                : {}),
              ...(Array.isArray(parsed.hud.statsList)
                ? { statsList: parsed.hud.statsList.map(String) }
                : lastHud.statsList
                ? { statsList: lastHud.statsList }
                : {}),
              ...(lastHud.talentLine || parsed.hud.talentLine
                ? { talentLine: String(parsed.hud.talentLine ?? lastHud.talentLine) }
                : {}),
              ...(lastHud.condition || parsed.hud.condition
                ? { condition: String(parsed.hud.condition ?? lastHud.condition) }
                : {}),
              ...(Array.isArray(parsed.hud.relationships)
                ? { relationships: parsed.hud.relationships.map(String) }
                : lastHud.relationships
                ? { relationships: lastHud.relationships }
                : {}),
            }
          : { ...lastHud, turn: nextTurn },
        infoBanner: banner,
        choices:
          Array.isArray(parsed.choices) && parsed.choices.length > 0
            ? parsed.choices.slice(0, 3).map(String)
            : [
                'Press forward and follow up on the newest lead.',
                'Respond directly to the key character in front of me.',
                'Assess my surroundings and prepare my abilities.',
              ],
      };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      lastError = `${modelName}: ${errMsg}`;
      if (
        errMsg.includes('429') ||
        errMsg.includes('503') ||
        errMsg.includes('RESOURCE_EXHAUSTED') ||
        errMsg.includes('Timeout after')
      ) {
        modelCooldownUntil.set(modelName, Date.now() + 45000);
      }
    }
  }

  return buildLocalFallbackResponse(story, userAction, messages, lastError);
}
