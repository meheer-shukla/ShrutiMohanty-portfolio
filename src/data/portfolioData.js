/**
 * Centralised Portfolio Content
 *
 * Replace placeholder strings and image paths (`src: null` → `src: '/images/...'`)
 * to populate your actual portfolio without touching any layout components.
 *
 * Place real image files inside `public/images/` and reference them with
 * root-relative paths (for example: `"/images/hero-portrait.webp"`).
 */

export const siteProfile = {
  name: 'Shruti Mohanty',
  shortMark: 'SM',
  logo: '/images/shrutimohanty-signature.webp', // Drop PNG in public/images/logo.png and set to '/images/logo.png'
  role: 'Creative Director · Visual Storyteller · Brand Strategist',
  intro:
    'A media and communications creative working across photography, cinematography, videography, video editing, advertising, branding and social media management. From behind the lens to building brand narratives and managing digital platforms, I bring creativity and strategy together to make ideas work.',
  editionLabel: 'Portfolio ',
  email: 'shrutimohantyportfolio@gmail.com',
  location: 'Bengaluru, India',
  availability: 'Open for collaborations , freelance and full time work',
  heroPortrait: {
    src: '/images/hero-portrait.webp',
    alt: 'Shruti Mohanty — Personal portrait photograph',
    label: 'Portrait Plate',
    ratioLabel: '4 : 5',
    aspectRatio: '4 / 5',
    hint: 'Add portrait path in siteProfile.heroPortrait.src',
  },
  socialLinks: [
    { label: 'Instagram', href: 'https://www.instagram.com/sochography_', placeholder: '@sochography_' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shrutimohanty', placeholder: 'shrutimohanty' },
  ],
};

export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'visual-storytelling', label: 'Visual Storytelling' },
  { id: 'advertising-csr', label: 'Advertising & CSR' },
  { id: 'branding', label: '360 Degree Branding' },
  { id: 'social-media', label: 'Social Media Management' },
];

export const sectionIntros = {
  visualStorytelling: {
    index: '01',
    eyebrow: 'Photography & Visual Narrative',
    title: 'Visual Storytelling',
    description:
      'Intimate, atmospheric and detail-driven imagery, capturing people, places and fleeting moments through thoughtful framing, natural textures and a cinematic eye, letting every frame tell its own story.',
  },
  advertisingCSR: {
    index: '02',
    eyebrow: 'Campaigns & Social Impact',
    title: 'Advertising & CSR',
    description:
      'I approach campaigns with a mix of creative thinking and audience understanding, developing concepts, visual narratives and communication that give brands a reason to connect.',
  },
  branding: {
    index: '03',
    eyebrow: 'Identity Systems & Applications',
    title: '360 Degree Branding',
    description:
      'I enjoy building brands from the idea up, exploring their identity, visual language and personality to create cohesive experiences across digital, print and packaging.',
  },
  socialMedia: {
    index: '04',
    eyebrow: 'Strategy, Content & Channel Direction',
    title: 'Social Media Management',
    description:
      'I approach advertising through storytelling and audience insight, turning ideas into thoughtful campaigns that balance creative expression, brand objectives and meaningful communication.',
  },
};

/**
 * Visual Storytelling Gallery Data
 *
 * Add, reorder, or remove objects freely — the asymmetric grid and lightbox
 * adapt automatically. Supported `span` options: 'wide', 'tall', 'standard', 'square'.
 * Keep `aspectRatio` aligned with each photograph's natural proportions.
 */
export const photographs = [
  {
    id: 'photo-01',
    src: '/images/frame01.webp',
    alt: 'Photography placeholder 01 — editorial portrait frame',
    caption: 'Sakhi',
    category: 'Magazine Cover',
    year: '2024',
    aspectRatio: '3 / 4',
    ratioLabel: '3 : 4',
    layout: 'col-5',
  },
  {
    id: 'photo-02',
    src: '/images/frame02.webp',
    alt: 'Photography placeholder 02 — wide landscape frame',
    caption: 'Suryamukhi',
    category: 'Shortfilm',
    year: '2023',
    aspectRatio: '16 / 10',
    ratioLabel: '16 : 10',
    layout: 'col-7',
  },
  {
    id: 'photo-03',
    src: '/images/frame03.webp',
    alt: 'Photography placeholder 03 — square still life frame',
    caption: 'Noori - Timeless Trinkets',
    category: 'Product',
    year: '2024',
    aspectRatio: '1 / 1',
    ratioLabel: '1 : 1',
    layout: 'col-4',
  },
  {
    id: 'photo-04',
    src: '/images/frame04.webp',
    alt: 'Photography placeholder 04 — vertical architectural frame',
    caption: 'Noori - Timeless Trinkets',
    category: 'Potrait / Studio',
    year: '2024',
    aspectRatio: '4 / 5',
    ratioLabel: '4 : 5',
    layout: 'col-4',
  },
  {
    id: 'photo-05',
    src: '/images/frame05.webp',
    alt: 'Photography placeholder 05 — documentary frame',
    caption: 'Sundari',
    category: 'Automobile',
    year: '2026',
    aspectRatio: '4 / 3',
    ratioLabel: '4 : 3',
    layout: 'col-4',
  },
  {
    id: 'photo-06',
    src: '/images/frame06.webp',
    alt: 'Photography placeholder 06 — horizontal visual narrative frame',
    caption: 'The Switch',
    category: 'Short film',
    year: '2026',
    aspectRatio: '16 / 9',
    ratioLabel: '16 : 9',
    layout: 'col-8',
  },
  {
    id: 'photo-07',
    src: '/images/frame07.webp',
    alt: 'Photography placeholder 07 — portrait study frame',
    caption: 'Weightless ambition',
    category: 'Still Life',
    year: '2024',
    aspectRatio: '4 / 5',
    ratioLabel: '4 : 5',
    layout: 'col-4',
  },
];

/**
 * Advertising & CSR Projects
 * Structured campaign dossiers — no fabricated clients or results.
 */
export const advertisingProjects = [
  {
    id: 'adv-01',
    number: '01',
    category: 'Campaign / Integrated Advertising',
    title: 'Leroc CX - AIDS awareness campaign',
    summary:
      'Contributed to a World AIDS Day CSR campaign focused on HIV/AIDS awareness, stigma reduction, and promoting inclusivity through impactful social media communication.',
    role: 'CSR Social Media Manager',
    objectives: 'Raising HIV/AIDS awareness, breaking stigma, and fostering inclusivity through meaningful social engagement.',
    approach: 'Awareness-driven storytelling through informative, empathetic, and engaging social media content.',
    outcome: 'Increased awareness, encouraged meaningful conversations, and reinforced inclusive attitudes towards HIV/AIDS.',
    media: {
      src: 'images/CSR/csr1.webp',
      alt: 'Project 01 campaign visual placeholder',
      label: 'Campaign Key Visual',
      ratioLabel: '16 : 10',
      aspectRatio: '16 / 10',
      hint: 'Poster, key visual, or campaign still',
    },
    secondaryMedia: {
      src: 'images/CSR/csr2.webp',
      alt: 'Project 01 supporting material placeholder',
      label: 'Supporting Collateral',
      ratioLabel: '4 : 3',
      aspectRatio: '4 / 3',
      hint: 'Print, OOH, or digital adaptation',
    },
  },
  {
    id: 'adv-02',
    number: '02',
    category: 'CSR Initiative / Purpose Communication',
    title: 'Let Us Dream - Community Conference',
    summary:
      'Combined on-ground storytelling, conversational interviewing and visual documentation to capture authentic perspectives and communicate the conference’s larger vision of community-led change.',
    role: 'On-ground Interviewer & Social Media Content Creator',
    objectives: 'Highlight community-driven change and the importance of collective action.',
    approach: 'Conducted an on-ground conversation with Dr. Fr. Lijo Thomas, capturing his perspective on community development and social impact through an engaging interview format.',
    outcome: ' Created people-led conference content that amplified the speaker’s vision and brought the conference’s message to a wider digital audience.',
    media: {
      src: 'images/CSR/csr3.webp',
      alt: 'Project 02 CSR initiative visual placeholder',
      label: 'Initiative Lead Visual',
      ratioLabel: '4 : 5',
      aspectRatio: '4 / 5',
      hint: 'Hero photograph or awareness poster',
    },
    secondaryMedia: null,
  },
];

/**
 * 360 Degree Branding Case Studies
 * Designed for long-form identity presentations.
 */
export const brandingProjects = [
  {
    id: 'brand-01',
    number: '01',
    brandName: 'P-OOKIES',
    title: 'P-OOKIES - Real Ingredients Better Choices',
    description:
      'P-OOKIES is a D2C cookie brand offering PCOS/PCOD-friendly, healthier snacking options. It targets women with PCOS/PCOD and health-conscious consumers through a fun, approachable brand identity.',
    strategy:
      'Positioning healthier cookies as enjoyable everyday treats through friendly, empathetic and informative communication.',
    pillars: [
      { label: 'Logo & Mark System', detail: 'A playful, bold wordmark reflecting the brand\'s youthful and approachable personality.' },
      { label: 'Typography & Colour', detail: 'Bold typography with pink, brown and yellow, complemented by matte gold accents.' },
      { label: 'Packaging & Print', detail: 'Attractive cookie packaging using the brand palette, with gold detailing and consistent visual elements.' },
      { label: 'Digital & Physical', detail: 'Consistent branding across social media, digital advertisements, product promotions and physical packaging.' },
    ],
    deliverables: ['Logo Design', 'Brand Guidelines', 'Typography & Colour', 'Packaging & Print'],
    leadVisual: {
      src: '/images/360Branding/ad4.webp',
      alt: 'Brand Identity Project 01 lead visual placeholder',
      label: 'Hero Brand Presentation',
      ratioLabel: '16 / 9',
      aspectRatio: '16 / 9',
      hint: 'Full-width brand world or identity spread',
    },
    gallery: [
      {
        src: '/images/360Branding/ad2.webp',
        alt: 'Brand Identity Project 01 logo and typography study',
        label: 'Identity System / Logotype',
        ratioLabel: '4 / 3',
        aspectRatio: '4 / 3',
        hint: 'Logo grid, marks, and colour swatches',
      },
      {
        src: '/images/360Branding/ad3.webp',
        alt: 'Brand Identity Project 01 packaging and print application',
        label: 'Packaging & Print Application',
        ratioLabel: '4 / 3',
        aspectRatio: '4 / 3',
        hint: 'Tactile print, packaging, or editorial sheet',
      },
    ],
  },
  {
    id: 'brand-02',
    number: '02',
    brandName: 'Roomie4U',
    title: 'Roomie4U – Same Walls. Same Page.',
    description:
      'Conceptualised Roomie4U from initial idea to campaign execution, creating a roommate-matching and shared-living service brand.',
    strategy:
      'Developed audience insights, brand positioning, communication messaging and campaign concepts focused on simplifying shared living through compatibility and convenience.',
    pillars: [
      { label: 'Brand Strategy', detail: 'Audience insights, brand positioning and communication tone.' },
      { label: 'Visual Identity', detail: 'Logo application, colour palette and campaign graphics.' },
      { label: 'Print Guidelines', detail: 'Promotional layouts, brochures and campaign collaterals.' },
      { label: 'Environmental Use', detail: 'Digital promotions, app mockups, QR codes and brand touchpoints.' },
    ],
    deliverables: ['Creative Strategy', 'Visual Identity', 'Brand Guidelines', 'Physical Applications'],
    leadVisual: {
      src: '/images/360Branding/ad5.webp',
      alt: 'Brand Development Project 02 lead visual placeholder',
      label: 'Brand Guidelines Spread',
      ratioLabel: '16 / 9',
      aspectRatio: '16 / 9',
      hint: 'Identity system sheet or flagship application',
    },
    gallery: [
      {
        src: '/images/360Branding/ad6.webp',
        alt: 'Brand Development Project 02 visual direction detail',
        label: 'Colour & Typography System',
        ratioLabel: '1 / 1',
        aspectRatio: '1 / 1',
        hint: 'Type specimens and palette hierarchy',
      },
      {
        src: '/images/360Branding/ad7.webp',
        alt: 'Brand Development Project 02 digital mockup',
        label: 'Digital Touchpoints',
        ratioLabel: '4 / 3',
        aspectRatio: '4 / 3',
        hint: 'Web presence, decks, or campaign frames',
      },
    ],
  },
  {
    id: 'brand-03',
    number: '03',
    brandName: 'Buzzy Bites',
    title: 'Buzzy Bites | Damage Control & Reputation Management',
    description:
      'Developed a cohesive 360° brand identity, connecting visual design, print collateral and digital communication into a unified brand experience.',
    strategy:
      'Established consistent brand messaging and visual communication across physical and digital touchpoints to strengthen brand recall.',
    pillars: [
      { label: 'Core Identity', detail: 'Logo system, brand elements and visual identity development.' },
      { label: 'Art Direction', detail: 'Creative styling, visual concepts and design direction.' },
      { label: 'Collateral Suite', detail: 'Packaging, promotional creatives and print materials.' },
      { label: 'Launch Rollout', detail: 'Packaging, promotional creatives and print materials.' },
    ],
    deliverables: ['360° Identity', 'Art Direction', 'Packaging & Print', 'Digital Applications'],
    leadVisual: {
      src: '/images/360Branding/ad1.webp',
      alt: 'Integrated Branding Project 03 lead visual placeholder',
      label: 'Integrated Brand Ecosystem',
      ratioLabel: '16 / 9',
      aspectRatio: '16 / 9',
      hint: 'Overview of physical and digital brand touchpoints',
    },
    gallery: [],
  },
];

/**
 * Social Media Management Projects
 * Structured around strategy, content formats, and editorial rhythm — zero fake metrics.
 */
export const socialMediaProjects = [
  {
    id: 'social-01',
    number: '01',
    brandName: 'LEROC',
    title: 'LEROC | Social Media & Brand Communication',
    platforms: ['Instagram', 'LinkedIn'],
    focusAreas: ['Content Strategy', 'Creative Direction', 'Post Designs', 'Reels'],
    strategy:
      'Developed brand-focused content strategies to strengthen digital presence, communicate services and showcase client projects.',
    calendarNote: 'Planned and executed monthly content calendars, balancing reels, carousels, static creatives and event-based content.',
    engagementNote: 'Monitored content performance, engagement metrics and audience interactions to evaluate reach and improve content effectiveness.',
    frames: [
      {
        src: '/images/SocialMedia/sm1.webp',
        alt: 'Social Media Project 01 vertical reel placeholder',
        label: 'Reel / Short Video',
        ratioLabel: '9 : 16',
        aspectRatio: '9 / 16',
        hint: 'Vertical video cover',
      },
      {
        src: 'images/SocialMedia/sm3.webp',
        alt: 'Social Media Project 01 carousel post placeholder',
        label: 'Feed Post / Carousel',
        ratioLabel: '4 : 5',
        aspectRatio: '4 / 5',
        hint: 'Editorial feed artwork',
      },
      {
        src: 'images/SocialMedia/sm2.webp',
        alt: 'Social Media Project 01 square post placeholder',
        label: 'Campaign Graphic',
        ratioLabel: '1 : 1',
        aspectRatio: '1 / 1',
        hint: 'Grid visual slot',
      },
    ],
  },
  {
    id: 'social-02',
    number: '02',
    brandName: 'REALTYTICS',
    title: 'REALTYTICS | Social Media & Real Estate Marketing',
    platforms: ['Instagram', 'LinkedIn'],
    focusAreas: ['Content Calendar', 'Editorial Grid', 'Copywriting', 'Community'],
    strategy:
      'Developed real estate-focused content strategies, aligning brand messaging, audience interests and property marketing objectives.',
    calendarNote: 'Planned monthly content around property promotions, market insights, real estate trends and brand awareness.',
    engagementNote: 'Tracked social media engagement, audience interactions and content performance to strengthen digital visibility and brand reach.',
    frames: [
      {
        src: '/images/SocialMedia/sm4.webp',
        alt: 'Content Strategy Project 02 post frame one',
        label: 'Series Frame 01',
        ratioLabel: '4 : 5',
        aspectRatio: '4 / 5',
        hint: 'Storytelling card or visual',
      },
      {
        src: '/images/SocialMedia/sm5.webp',
        alt: 'Content Strategy Project 02 post frame two',
        label: 'Series Frame 02',
        ratioLabel: '4 : 5',
        aspectRatio: '4 / 5',
        hint: 'Paired carousel slide',
      },
    ],
  },
];
