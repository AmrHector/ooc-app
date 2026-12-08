import { AvatarProfile, ModelTier } from '../types/ooc';

export const MODEL_TIERS: ModelTier[] = [
  {
    id: 'max',
    name: 'Max',
    description: 'Uncompromising realism',
    cost: 195,
    geminiModel: 'gemini-4-hydrogen',
    fallbackModels: ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemma-4-31b-it'],
    temperature: 0.96,
    maxOutputTokens: 2400,
    targetParagraphs: '4–6 deeply grounded paragraphs',
    tierDirective:
      'MAX TIER — UNCOMPROMISING REALISM: Write 4 to 6 deeply detailed, consequential paragraphs. Track exact stamina, injuries, social status, hidden NPC agendas, spatial layout, and tactical cause-and-effect. Include multi-character dialogue with sharp subtext and bold-highlight key turning points.',
    rateLimitHint: 'Gemini 4 Hydrogen / 3.8 Flash • 5 RPM / 20 RPD Free',
    color: '#c084fc',
    badgeType: 'crown',
  },
  {
    id: 'apex',
    name: 'Apex',
    description: 'Gripping, character-driven stories',
    cost: 90,
    geminiModel: 'gemini-3.8-flash',
    fallbackModels: ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemma-4-31b-it'],
    temperature: 0.94,
    maxOutputTokens: 1900,
    targetParagraphs: '3–5 character-driven paragraphs',
    tierDirective:
      'APEX TIER — GRIPPING CHARACTER DRAMA: Write 3 to 5 emotionally charged paragraphs centered on NPC psychology, micro-expressions, shifting trust/rivalry, and expressive Name | "Dialogue" exchanges ending on a strong dramatic hook.',
    rateLimitHint: 'Gemini 3.8 / 3.6 Flash • 5 RPM / 20 RPD Free',
    color: '#f472b6',
    badgeType: 'spark',
  },
  {
    id: 'superb',
    name: 'Superb',
    description: 'Best quality, most immersive',
    cost: 90,
    geminiModel: 'gemini-3.6-flash',
    fallbackModels: ['gemini-3.5-flash', 'gemma-4-31b-it', 'gemini-3.5-flash-lite'],
    temperature: 0.92,
    maxOutputTokens: 1650,
    targetParagraphs: '3–4 immersive paragraphs',
    tierDirective:
      'SUPERB TIER — FLAGSHIP IMMERSION: Write 3 to 4 balanced, cinematic paragraphs blending rich sensory worldbuilding, punchy single-line impact beats, natural dialogue, and dynamic RPG progression.',
    rateLimitHint: 'Gemini 3.6 / 3.5 Flash • 5 RPM / 20 RPD Free',
    color: '#fb7185',
    badgeType: 'grid',
  },
  {
    id: 'skillful',
    name: 'Skillful',
    description: 'Vivid and descriptive narratives',
    cost: 60,
    geminiModel: 'gemini-3.5-flash',
    fallbackModels: ['gemma-4-31b-it', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'],
    temperature: 0.88,
    maxOutputTokens: 1300,
    targetParagraphs: '3 vivid descriptive paragraphs',
    tierDirective:
      'SKILLFUL TIER — VIVID & DESCRIPTIVE: Write 3 crisp, visually evocative paragraphs with strong sensory imagery, clear action resolution, and lively NPC reactions.',
    rateLimitHint: 'Gemini 3.5 Flash / Gemma 4 31B • Balanced',
    color: '#f59e0b',
    badgeType: 'diamond',
  },
  {
    id: 'extensive',
    name: 'Extensive',
    description: 'Strong details and long narratives',
    cost: 60,
    geminiModel: 'gemma-4-31b-it',
    fallbackModels: ['gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemma-4-26b-a4b-it'],
    temperature: 0.90,
    maxOutputTokens: 2100,
    targetParagraphs: '5–6 expanded long-form paragraphs',
    tierDirective:
      'EXTENSIVE TIER — LONG-FORM EXPANDED PROSE: Write 5 to 6 expansive, thorough paragraphs exploring environmental details, lore callbacks, internal thought, and extended dialogue scenes.',
    rateLimitHint: 'Gemma 4 31B • 30 RPM / 14.4K RPD Free',
    color: '#2dd4bf',
    badgeType: 'star',
  },
  {
    id: 'basic',
    name: 'Basic',
    description: 'Light and cheap',
    cost: 30,
    geminiModel: 'gemini-3.5-flash-lite',
    fallbackModels: ['gemma-4-26b-a4b-it', 'gemini-3.1-flash-lite', 'gemma-4-31b-it'],
    temperature: 0.78,
    maxOutputTokens: 650,
    targetParagraphs: '1–2 brisk paragraphs (under 140 words)',
    tierDirective:
      'BASIC TIER — LIGHT & FAST: Keep the response tight and snappy—write 1 to 2 concise paragraphs (under 140 words total) with brisk pacing, 1–2 quick lines of dialogue, and short action choices.',
    rateLimitHint: 'Gemini 3.5 Flash-Lite • 15 RPM / 500 RPD Free',
    color: '#38bdf8',
    badgeType: 'circle',
  },
];

export const API_USAGE_LIMITS = {
  freeTier: {
    label: 'Free Tier (Active Key)',
    projectId: 'projects/743679055418',
    rows: [
      { model: 'Gemini 3.5 / 3.1 Flash Lite', rpm: '15 RPM', tpm: '250K TPM', rpd: '500 RPD' },
      { model: 'Gemini 4 Hydrogen / 3.8 / 3.6 / 3 Flash', rpm: '5 RPM', tpm: '250K TPM', rpd: '20 RPD' },
      { model: 'Gemma 4 31B / 26B', rpm: '30 RPM', tpm: '16K TPM', rpd: '14,400 RPD' },
      { model: 'Gemini 4 Neon / Carbon / Argon / 3.1 Pro', rpm: '0 RPM', tpm: '0 TPM', rpd: '0 RPD (Paid Only)' },
    ],
  },
  tier1: {
    label: 'Tier 1 (Billing Account — Credits Depleted)',
    projectId: 'projects/286808957057',
    rows: [
      { model: 'Gemini 3.5 / 3.1 Flash Lite', rpm: '4,000 RPM', tpm: '4M TPM', rpd: '150K RPD' },
      { model: 'Gemini 4 Hydrogen / 3.8 / 3.6 Flash', rpm: '1,000 RPM', tpm: '2M TPM', rpd: '10K RPD' },
      { model: 'Gemini 4 Neon / Carbon / Argon', rpm: '1,000 RPM', tpm: '2M TPM', rpd: 'Unlimited RPD' },
      { model: 'Gemini 3.1 Pro', rpm: '25 RPM', tpm: '2M TPM', rpd: '250 RPD' },
    ],
  },
};

export const DEFAULT_AVATARS: AvatarProfile[] = [
  {
    id: 'herbert',
    name: 'Herbert EctorHjf9Db',
    description: 'Quick-witted traveler, calm under pressure, pragmatic tactician.',
  },
  {
    id: 'pats',
    name: 'Pats',
    description: 'Observant strategist who tests every system rule to its limit.',
  },
  {
    id: 'kael',
    name: 'Kael Vance',
    description: 'Former academy dropout with sharp instincts and dry humor.',
  },
];

export const CREDIT_PACKAGES = [
  {
    id: 'pack-first',
    credits: 21000,
    bonus: 0,
    price: 'US$19.99',
    originalPrice: 'US$28.49',
    badge: 'First Purchase Special Discount',
    discount: '30% OFF',
    timer: '23:53:57',
  },
  {
    id: 'pack-2000',
    credits: 2000,
    bonus: 0,
    price: 'US$2.89',
  },
  {
    id: 'pack-10000',
    credits: 10000,
    bonus: 300,
    price: 'US$14.49',
    popular: true,
  },
  {
    id: 'pack-20000',
    credits: 20000,
    bonus: 1000,
    price: 'US$28.49',
  },
  {
    id: 'pack-50000',
    credits: 50000,
    bonus: 3500,
    price: 'US$71.00',
  },
  {
    id: 'pack-100000',
    credits: 100000,
    bonus: 8000,
    price: 'US$139.99',
  },
];
