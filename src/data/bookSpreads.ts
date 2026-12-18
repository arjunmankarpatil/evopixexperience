export interface SpreadTheme {
  leftBg: string;
  rightBg: string;
  leftText: string;
  rightText: string;
  mutedText: string;
  accent: string;
  border: string;
  isDark?: boolean;
  spineColor: string;
}

export interface BookSpreadMeta {
  index: number;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  theme: SpreadTheme;
}

export const BOOK_SPREADS: BookSpreadMeta[] = [
  {
    index: 0,
    code: '00',
    shortLabel: 'COVER',
    title: 'EvoPix Field Manual',
    subtitle: 'Photoshop power, on your phone, without the internet.',
    theme: {
      leftBg: '#1D3E8A',
      rightBg: '#162F6B',
      leftText: '#F8FAFC',
      rightText: '#F8FAFC',
      mutedText: 'rgba(248, 250, 252, 0.72)',
      accent: '#F59E0B',
      border: 'rgba(255, 255, 255, 0.16)',
      isDark: true,
      spineColor: '#E2E8F0',
    },
  },
  {
    index: 1,
    code: '01',
    shortLabel: 'OVERVIEW',
    title: 'EvoPix in One Paragraph',
    subtitle: 'Zero cloud uploads. Real layers, masks & free on-phone AI.',
    theme: {
      leftBg: '#F66D69',
      rightBg: '#F66D69',
      leftText: '#1F1B18',
      rightText: '#1F1B18',
      mutedText: 'rgba(31, 27, 24, 0.76)',
      accent: '#1D3E8A',
      border: 'rgba(31, 27, 24, 0.16)',
      isDark: false,
      spineColor: '#FFFFFF',
    },
  },
  {
    index: 2,
    code: '02',
    shortLabel: 'LAYOUTS',
    title: 'Classic & Pro',
    subtitle: 'Two apps in one install—switchable any time.',
    theme: {
      leftBg: '#F7F3EA',
      rightBg: '#EDE7DA',
      leftText: '#1C1B18',
      rightText: '#1C1B18',
      mutedText: 'rgba(28, 27, 24, 0.68)',
      accent: '#1D4ED8',
      border: 'rgba(28, 27, 24, 0.12)',
      isDark: false,
      spineColor: '#D6D0C4',
    },
  },
  {
    index: 3,
    code: '03',
    shortLabel: 'DAILY JOBS',
    title: 'Passport & PDF',
    subtitle: 'Official ID print sheets & crisp multi-page PDFs.',
    theme: {
      leftBg: '#E3ECE2',
      rightBg: '#F4F7F3',
      leftText: '#16281E',
      rightText: '#16281E',
      mutedText: 'rgba(22, 40, 30, 0.7)',
      accent: '#1F6B45',
      border: 'rgba(22, 40, 30, 0.14)',
      isDark: false,
      spineColor: '#CBD5CC',
    },
  },
  {
    index: 4,
    code: '04',
    shortLabel: 'ON-PHONE AI',
    title: 'Free Offline AI',
    subtitle: 'epiCRealism, LaMa, IS-Net, Object Wand & Design Assistant.',
    theme: {
      leftBg: '#1D1F24',
      rightBg: '#252830',
      leftText: '#F4F2EC',
      rightText: '#F4F2EC',
      mutedText: 'rgba(244, 242, 236, 0.68)',
      accent: '#F59E0B',
      border: 'rgba(255, 255, 255, 0.14)',
      isDark: true,
      spineColor: '#64748B',
    },
  },
  {
    index: 5,
    code: '05',
    shortLabel: 'STUDIO',
    title: 'Create & Design',
    subtitle: 'PPT Maker, 100+ Posters, Carousels, QR & Golden Ratio.',
    theme: {
      leftBg: '#F5E7C6',
      rightBg: '#FAF2DF',
      leftText: '#231C12',
      rightText: '#231C12',
      mutedText: 'rgba(35, 28, 18, 0.7)',
      accent: '#B45309',
      border: 'rgba(35, 28, 18, 0.14)',
      isDark: false,
      spineColor: '#D9C7A3',
    },
  },
  {
    index: 6,
    code: '06',
    shortLabel: 'TOOLKIT',
    title: 'Full Editing & Languages',
    subtitle: 'PSD, RAW, 3D Warp, LUTs & 8 offline languages.',
    theme: {
      leftBg: '#F5F7FA',
      rightBg: '#E9EEF6',
      leftText: '#141B29',
      rightText: '#141B29',
      mutedText: 'rgba(20, 27, 41, 0.68)',
      accent: '#1D4ED8',
      border: 'rgba(20, 27, 41, 0.12)',
      isDark: false,
      spineColor: '#CBD5E1',
    },
  },
  {
    index: 7,
    code: '07',
    shortLabel: 'COMPARE',
    title: 'Why EvoPix Wins',
    subtitle: '9 reasons it stands apart & evopix.in access.',
    theme: {
      leftBg: '#FAF7F0',
      rightBg: '#F2ECE0',
      leftText: '#1B1917',
      rightText: '#1B1917',
      mutedText: 'rgba(27, 25, 23, 0.68)',
      accent: '#DC2626',
      border: 'rgba(27, 25, 23, 0.13)',
      isDark: false,
      spineColor: '#D6D0C4',
    },
  },
];

export const CLASSIC_TILES = [
  {
    id: 'passport',
    title: 'Passport photo',
    color: '#2563EB',
    detail: 'Auto face-detect, background removal, official India & global sizes, 300 dpi print sheets.',
  },
  {
    id: 'pdf',
    title: 'Create PDF',
    color: '#059669',
    detail: 'Combine photos into small, sharp multi-page PDFs (A4, Letter, Legal, fit/fill, reorder & rotate).',
  },
  {
    id: 'ppt',
    title: 'Make a PPT',
    color: '#D97706',
    detail: 'Build or edit real .pptx decks on your phone with 10 themes, 9 slide layouts & 8 starter decks.',
  },
  {
    id: 'edit',
    title: 'Edit photo',
    color: '#DC2626',
    detail: 'Easy mode tabs (Photo, Add, Fix, More), thumbnail filters, 5 main sliders & one-tap AI tools.',
  },
  {
    id: 'canvas',
    title: 'Blank canvas',
    color: '#7C3AED',
    detail: 'Start from custom dimensions, layered posters, collages, golden-ratio logos or QR graphics.',
  },
  {
    id: 'carousel',
    title: 'Insta carousel',
    color: '#0D9488',
    detail: 'Split wide panoramas into seamless ordered slides or use slide guides and carousel templates.',
  },
];

export const PASSPORT_PRESETS = [
  {
    id: 'india-pp',
    label: 'India Passport',
    dimensions: '35 × 45 mm',
    headRatio: '70–80% frame',
    copies6x4: 8,
    copiesA4: 35,
  },
  {
    id: 'us-visa',
    label: 'US Visa / Green Card',
    dimensions: '51 × 51 mm (2 × 2 in)',
    headRatio: '50–69% frame',
    copies6x4: 6,
    copiesA4: 20,
  },
  {
    id: 'schengen',
    label: 'UK / Schengen',
    dimensions: '35 × 45 mm',
    headRatio: '32–36 mm head',
    copies6x4: 8,
    copiesA4: 35,
  },
  {
    id: 'pan-aadhaar',
    label: 'PAN / Aadhaar / Exam',
    dimensions: '25 × 35 mm / 35 × 45 mm',
    headRatio: 'Auto-framed',
    copies6x4: 12,
    copiesA4: 48,
  },
];

export const PASSPORT_BACKGROUNDS = [
  { id: 'white', label: 'White', swatch: '#FFFFFF' },
  { id: 'light-blue', label: 'Light Blue', swatch: '#CFE8FA' },
  { id: 'light-grey', label: 'Light Grey', swatch: '#E2E8F0' },
  { id: 'red', label: 'Official Red', swatch: '#DC2626' },
  { id: 'studio', label: 'Studio Backdrop', swatch: 'linear-gradient(135deg, #334155, #64748B)' },
];

export const AI_ENGINES = [
  {
    id: 'ai-image',
    name: 'AI Image',
    engine: 'epiCRealism · LCM 8-bit',
    badge: 'Free · Offline',
    summary:
      'Type what you want and paint photorealistic pictures on your phone—never cartoons. Choose Fast, Balanced or Best quality across 9 shape tiles, lighting/camera chips, 1–4 images, keep-same-look and film grain.',
    uses: 'Poster backgrounds, social visuals, product mock-ups, 2× project starter.',
  },
  {
    id: 'object-remover',
    name: 'Object Remover',
    engine: 'LaMa Network + Colour Join',
    badge: 'Free · Offline',
    summary:
      'Paint over any person, sign, wire or spot and watch it vanish. LaMa reconstructs missing structure and joins surrounding colour seamlessly so no square patch ever shows.',
    uses: 'Tourists in travel shots, power lines, dustbins, watermarks on your photos, blemishes.',
  },
  {
    id: 'bg-remover',
    name: 'BG Remover',
    engine: 'IS-Net Edge-Snap Cutout',
    badge: 'Free · Offline',
    summary:
      'Tap a person, car, animal or product to isolate it—or remove people and keep the scene. Pro cut-out preserves thin mirrors, spokes, antennas and leaves snapped to real edges.',
    uses: 'Product listings, car dealer posts, stickers, composite portraits.',
  },
  {
    id: 'object-wand',
    name: 'Object Wand',
    engine: '150+ Semantic Object Classes',
    badge: 'Free · Offline',
    summary:
      'Tap a chair and select only that chair—not the table beside it. Understands ~150 object classes, paired with classic Magic Wand (drag tolerance, Follow gradients, Edge stop, Add/Subtract/Intersect).',
    uses: 'Recolour one object, adjust only the sky or subject, fast cutouts.',
  },
  {
    id: 'text-layers',
    name: 'Text Layers',
    engine: 'Offline OCR + Google Fonts Match',
    badge: 'Free · Offline',
    summary:
      'Converts flat text inside posters, screenshots or flyers into real editable text layers. Reads English, Hindi & Marathi, matches Google Fonts, colour, gradient, outline, shadow, slant & tilt, and cleans old text.',
    uses: 'Update a date, price or phone number on a received poster, or translate a flyer offline.',
  },
  {
    id: 'gen-fill',
    name: 'Gen Fill & Sky',
    engine: 'Pro Fill + 10 Auto Skies',
    badge: 'Pro / Free Skies',
    summary:
      'Generative Fill (Pro) offers AI, Smart (texture & line continuation) and Smooth styles with New variation. Sky Replacement automatically finds gaps between leaves and wires across 10 skies.',
    uses: 'Extend backgrounds, rebuild missing corners, swap dull grey skies for sunset or pastel.',
  },
];

export const ASSISTANT_COMMANDS = [
  {
    prompt: '“make it brighter”',
    reply: 'Applied +18% Exposure & lifted Shadows cleanly while preserving highlights.',
    score: 'Light & Contrast: 92%',
  },
  {
    prompt: '“remove background”',
    reply: 'IS-Net cut out foreground subject (hair & thin edges preserved) onto transparent layer.',
    score: 'Edge Precision: Clean',
  },
  {
    prompt: '“open passport photo”',
    reply: 'Launched Passport Studio pre-set to India 35 × 45 mm with 300 dpi print sheet ready.',
    score: 'Tool Action: Ready',
  },
  {
    prompt: '“Design check”',
    reply: 'Scored Harmony, Mood, Balance, Empty Space, Readability & Hierarchy—1-tap font contrast fix ready.',
    score: 'Design Score: 88 · 1 Fix',
  },
];

export const OFFLINE_LANGUAGES = [
  { code: 'EN', name: 'English', sampleHeading: 'Edit offline, own your craft.', sampleAction: 'Open Studio' },
  { code: 'HI', name: 'हिन्दी', sampleHeading: 'बिना इंटरनेट, पूरी गोपनीयता के साथ।', sampleAction: 'स्टूडियो खोलें' },
  { code: 'MR', name: 'मराठी', sampleHeading: 'पूर्णपणे ऑफलाइन आणि सुरक्षित एडिटिंग.', sampleAction: 'स्टुडिओ उघडा' },
  { code: 'ES', name: 'Español', sampleHeading: 'Edita sin conexión, sin subir nada.', sampleAction: 'Abrir estudio' },
  { code: 'PT', name: 'Português', sampleHeading: 'IA no seu celular, sem nuvem.', sampleAction: 'Abrir estúdio' },
  { code: 'ID', name: 'Bahasa', sampleHeading: 'Edit foto offline, AI gratis di HP.', sampleAction: 'Buka Studio' },
  { code: 'AR', name: 'العربية', sampleHeading: 'تعديل احترافي بالكامل بدون إنترنت.', sampleAction: 'افتح الاستوديو' },
  { code: 'UR', name: 'اردو', sampleHeading: 'مکمل آف لائن فوٹو ایڈیٹر اور ڈیزائن۔', sampleAction: 'اسٹوڈیو کھولیں' },
];

export const COMPARISON_ROWS = [
  { need: 'AI tools', others: 'Online, sign-in, daily credits', evopix: 'On-phone, no login, free (except Gen fill)' },
  { need: 'Privacy', others: 'Photos uploaded to servers', evopix: 'Nothing leaves your phone' },
  { need: 'Layers & masks', others: 'Basic stickers only', evopix: 'Full layers, masks, blend modes, PSD in/out' },
  { need: 'Passport photo', others: 'Separate app, paid per print', evopix: 'Built in, India & global sizes, print sheets' },
  { need: 'PDF and PPT', others: 'Separate scanner & office apps', evopix: 'Built in (.pptx, PDF, PNG)' },
  { need: 'Edit flat poster text', others: 'Rare, usually cloud-only', evopix: 'Offline OCR + Google Fonts matching' },
  { need: 'Indian posters', others: 'Global templates only', evopix: 'Leader birthday, festivals, Hindi/Marathi, Hinglish' },
  { need: 'Beginners & experts', others: 'One fixed interface', evopix: 'Classic & Pro layouts, switch anytime' },
  { need: 'Works offline', others: 'Partly', evopix: 'Fully offline after one-time model download' },
];

export const NINE_REASONS = [
  'Truly offline and private — zero account, zero cloud upload.',
  'AI without credits — AI image, LaMa, IS-Net, Wand, Sky, Text Layers & Assistant are free.',
  'A real desktop-class layer editor — masks, blend modes, smart objects, PSD import/export.',
  'Two apps in one — Classic for beginners, Pro for designers, switchable any time.',
  'Daily-life jobs beside editing — Passport print sheets, PDF maker, PPT maker, QR & carousels.',
  'Made for India first, open to the world — PAN, Aadhaar, Hindi/Marathi OCR, leader & festival posters.',
  'Text you can edit in any picture — flat posters converted back to editable matched fonts offline.',
  'A design teacher built in — scores harmony, hierarchy & contrast and explains why.',
  'Light on cost — Pro is mainly ad-free, Generative fill & layered PSD export.',
];
