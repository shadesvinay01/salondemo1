import { assetPath } from "@/lib/assetPath";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  editorialNote: string;
  image: string;
  imageAlt: string;
  duration: string;
  priceFrom: number;
  priceLabel: string;
  leadArtistId: string;
  highlights: {
    name: string;
    duration: string;
    price: string;
  }[];
  process: string[];
  aspectClass: string;
  imagePosition?: string;
}

export interface TransformationItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  duration: string;
  artistName: string;
  beforeLabel: string;
  afterLabel: string;
  beforeFilter: string;
  afterFilter: string;
  beforeCaption: string;
  afterCaption: string;
  serviceId: string;
}

export interface ArtistItem {
  id: string;
  name: string;
  firstName: string;
  role: string;
  tenure: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  shortBio: string;
  fullBio: string;
  philosophy: string;
  specialties: string[];
  signatureLook: string;
  editorialQuote: string;
  serviceIds: string[];
  portfolioNotes: {
    title: string;
    category: string;
    detail: string;
  }[];
}

export interface JournalArticle {
  id: string;
  issue: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  pullQuote: string;
  paragraphs: string[];
  keyNotes: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  context: string;
  service: string;
}

export interface ExperienceOffer {
  id: string;
  tag: string;
  title: string;
  description: string;
  priceLabel: string;
  inclusions: string[];
  ctaLabel: string;
}

export const BRAND_INFO = {
  name: "MAISON ÉLAN",
  tagline: "Beauty, composed differently.",
  supportingStatement:
    "An expression of individuality. A celebration of craftsmanship. A more considered approach to beauty.",
  locationShort: "BANDRA WEST · MUMBAI",
  address: "14 Pali Hill Lane, Bandra West, Mumbai 400050",
  addressNote: "Sample address — fictional demonstration salon",
  phoneDisplay: "+91 22 0000 0148 (Demo)",
  whatsappNumber: "919000000000",
  email: "concierge@maison-elan.example",
  hours: [
    { days: "Tuesday – Friday", time: "10:00 AM – 8:00 PM" },
    { days: "Saturday – Sunday", time: "9:30 AM – 8:30 PM" },
    { days: "Monday", time: "Closed for Editorial & Training" },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "hair-design",
    number: "01",
    title: "HAIR DESIGN",
    subtitle: "Sculptural cuts & lived-in movement",
    description:
      "Precision cuts, styling, blowouts and bespoke looks shaped to bone structure, texture and the way your hair naturally lives.",
    editorialNote:
      "Every appointment begins with a quiet consultation — observing natural fall, density and morning rhythm before a single shear touches hair.",
    image: assetPath("/images/service-hair-design.jpg"),
    imageAlt: "Precision dark bob haircut and fringe editorial portrait",
    duration: "60 – 90 min",
    priceFrom: 3200,
    priceLabel: "From ₹3,200 (Demo)",
    leadArtistId: "anaya-mehta",
    aspectClass: "aspect-[4/5]",
    imagePosition: "object-center",
    highlights: [
      { name: "Signature Cut & Editorial Blowout", duration: "75 min", price: "₹3,800" },
      { name: "Creative Director Restyle", duration: "90 min", price: "₹5,400" },
      { name: "Atelier Silk Blowout", duration: "45 min", price: "₹2,100" },
      { name: "Fringe & Silhouette Refinement", duration: "30 min", price: "₹1,200" },
    ],
    process: [
      "Architectural consultation covering face framing, texture and maintenance cadence.",
      "Botanical scalp cleanse with warm towel release.",
      "Dry-and-wet precision cutting tailored to natural growth direction.",
      "Finishing blowout with light heatless or satin styling.",
    ],
  },
  {
    id: "colour-studio",
    number: "02",
    title: "COLOUR STUDIO",
    subtitle: "Sunlit dimension & quiet contrast",
    description:
      "Balayage, global colour, highlights and colour transformations painted by hand for luminous depth and effortless grow-out.",
    editorialNote:
      "We favour rich, believable tonal palettes — espresso silk, burnished caramel, warm copper and soft amber gloss — formulated to protect fibre integrity.",
    image: assetPath("/images/service-colour.jpg"),
    imageAlt: "Dimensional caramel and brunette balayage waves seen from behind",
    duration: "120 – 210 min",
    priceFrom: 6500,
    priceLabel: "From ₹6,500 (Demo)",
    leadArtistId: "rhea-kapoor",
    aspectClass: "aspect-[4/5]",
    imagePosition: "object-[70%_center]",
    highlights: [
      { name: "Hand-Painted Bespoke Balayage", duration: "180 min", price: "₹9,800" },
      { name: "Single-Process Global Colour", duration: "120 min", price: "₹6,500" },
      { name: "Luminous Gloss & Tone Refresh", duration: "60 min", price: "₹3,600" },
      { name: "Multi-Dimensional Highlights", duration: "165 min", price: "₹8,900" },
    ],
    process: [
      "Skin-undertone colour mapping under daylight-balanced studio lighting.",
      "Bond-protective pre-treatment mixed directly into every custom formula.",
      "Freehand painting or micro-veil placement for seamless regrowth.",
      "Acidic gloss seal and reflective blow-dry finish.",
    ],
  },
  {
    id: "hair-rituals",
    number: "03",
    title: "HAIR RITUALS",
    subtitle: "Restorative apothecary treatments",
    description:
      "Keratin, smoothening, repair and nourishing treatments blending botanical oils with molecular bond science.",
    editorialNote:
      "Designed as an unhurried pause in the week: quiet acoustics, warm aromatic oils and targeted restoration from scalp to ends.",
    image: assetPath("/images/service-rituals.jpg"),
    imageAlt: "Warm amber glass botanical hair oil bottle and dropper on ivory plaster",
    duration: "60 – 150 min",
    priceFrom: 4200,
    priceLabel: "From ₹4,200 (Demo)",
    leadArtistId: "anaya-mehta",
    aspectClass: "aspect-[4/5]",
    imagePosition: "object-center",
    highlights: [
      { name: "Botanical Scalp & Oil Ceremony", duration: "60 min", price: "₹4,200" },
      { name: "Molecular Bond Repair Ritual", duration: "75 min", price: "₹4,800" },
      { name: "Silk Keratin Smoothening", duration: "150 min", price: "₹11,500" },
      { name: "Cashmere Hydration Mask", duration: "45 min", price: "₹2,900" },
    ],
    process: [
      "Scalp & strand hydration assessment.",
      "Slow acupressure massage with warmed botanical oil elixir.",
      "Micro-mist infusion to open and nourish the hair cuticle.",
      "Cool seal rinse and protective tension blow-dry.",
    ],
  },
  {
    id: "skin-beauty",
    number: "04",
    title: "SKIN & BEAUTY",
    subtitle: "Luminous skin-first rituals",
    description:
      "Facials, skincare and personalised beauty experiences tailored to restore clarity, calm sensitivity and revive natural radiance.",
    editorialNote:
      "Zero harsh theatrical claims — only tactile lymphatic work, barrier-respecting formulations and thoughtful daylight skin prep.",
    image: assetPath("/images/service-skin.jpg"),
    imageAlt: "Serene luxury facial treatment applied in warm studio lighting",
    duration: "60 – 90 min",
    priceFrom: 4500,
    priceLabel: "From ₹4,500 (Demo)",
    leadArtistId: "mira-sen",
    aspectClass: "aspect-[4/5]",
    imagePosition: "object-center",
    highlights: [
      { name: "Sculpting Botanical Facial", duration: "75 min", price: "₹5,200" },
      { name: "Calm Barrier Restore Ritual", duration: "60 min", price: "₹4,500" },
      { name: "Pre-Event Glass Skin Prep", duration: "60 min", price: "₹4,900" },
      { name: "Brow Architecture & Tint", duration: "40 min", price: "₹1,800" },
    ],
    process: [
      "Gentle double cleanse and tactile skin barrier reading.",
      "Custom clay, enzymatic or hydrating mask composition.",
      "Sculpting buccal and lymphatic drainage massage.",
      "Mist, ceramide finish and bespoke home-ritual guide.",
    ],
  },
  {
    id: "nail-artistry",
    number: "05",
    title: "NAIL ARTISTRY",
    subtitle: "Understated polish & sculptural detail",
    description:
      "Manicure, pedicure, nail extensions and nail design executed with quiet restraint, clean cuticle work and curated shades.",
    editorialNote:
      "From sheer milky ivory to deep espresso tortoiseshell and oxblood lacquers — our nail palette mirrors a tailored wardrobe.",
    image: assetPath("/images/service-nails.jpg"),
    imageAlt: "Glossy espresso and tortoiseshell editorial manicure with gold ring",
    duration: "45 – 90 min",
    priceFrom: 1900,
    priceLabel: "From ₹1,900 (Demo)",
    leadArtistId: "kiara-das",
    aspectClass: "aspect-[4/5]",
    imagePosition: "object-center",
    highlights: [
      { name: "Editorial Dry Manicure & Gel", duration: "60 min", price: "₹2,400" },
      { name: "Botanical Warm Stone Pedicure", duration: "75 min", price: "₹3,100" },
      { name: "Sculpted Soft-Gel Extensions", duration: "90 min", price: "₹4,600" },
      { name: "Minimalist Couture Nail Art", duration: "75 min", price: "₹3,400" },
    ],
    process: [
      "Gentle Russian-inspired cuticle refinement and nail shaping.",
      "Warm mineral soak and exfoliating balm massage.",
      "Precision thin-coat layering in curated neutral or deep lacquers.",
      "Cuticle oil ritual and high-gloss protective topcoat.",
    ],
  },
  {
    id: "bridal-occasion",
    number: "06",
    title: "BRIDAL & OCCASION",
    subtitle: "Heirloom beauty, composed for today",
    description:
      "Bridal styling, engagement looks and event makeup conceived to look luminous in person, timeless in print and unmistakably you.",
    editorialNote:
      "We collaborate with you months in advance — aligning hair architecture, jewellery weight, fabric drape and natural lighting into one serene look.",
    image: assetPath("/images/service-bridal.jpg"),
    imageAlt: "Editorial bride holding warm ivory, peach and burgundy bouquet in golden light",
    duration: "90 – 240 min",
    priceFrom: 8500,
    priceLabel: "From ₹8,500 (Demo)",
    leadArtistId: "mira-sen",
    aspectClass: "aspect-[4/3]",
    imagePosition: "object-center",
    highlights: [
      { name: "Signature Bridal Hair & Makeup", duration: "210 min", price: "₹34,000" },
      { name: "Engagement & Cocktail Styling", duration: "150 min", price: "₹16,500" },
      { name: "Private Bridal Trial Consultation", duration: "120 min", price: "₹8,500" },
      { name: "Occasion Draping & Hair Finish", duration: "90 min", price: "₹9,200" },
    ],
    process: [
      "Moodboard, jewellery and outfit silhouette consultation.",
      "Pre-event skin calm and hair texture preparation plan.",
      "Unrushed salon suite or on-location dressing experience.",
      "Touch-up veil and lip kit curated for your ceremony hours.",
    ],
  },
];

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "balayage-edit",
    category: "Colour & Gloss",
    title: "Warm Dimensional Caramel Melt",
    subtitle: "Illustrative Tone & Gloss Comparison",
    description:
      "A study in shifting flat, muted tones into sunlit caramel-espresso dimension with a reflective acidic gloss glaze and soft undone waves.",
    image: assetPath("/images/transform-balayage.jpg"),
    imageAlt: "Back view of long brunette wavy hair showing dimensional tone shift",
    duration: "180 min",
    artistName: "Rhea Kapoor",
    beforeLabel: "BEFORE · MUTED BASE",
    afterLabel: "AFTER · WARM GLOSS",
    beforeFilter: "saturate(0.32) contrast(0.9) brightness(0.95) hue-rotate(-8deg)",
    afterFilter: "saturate(1.22) contrast(1.08) brightness(1.02) sepia(0.14)",
    beforeCaption: "Cool, flat mid-lengths lacking warmth and reflected sheen.",
    afterCaption: "Hand-painted honey-caramel ribbons finished with satin gloss.",
    serviceId: "colour-studio",
  },
  {
    id: "cut-edit",
    category: "Styling & Finish",
    title: "Atelier Sculptural Wave Finish",
    subtitle: "Illustrative Texture & Shine Comparison",
    description:
      "Demonstrating how controlled heat shaping and botanical serum layering elevate dry matte texture into supple, light-catching movement.",
    image: assetPath("/images/transform-cut.jpg"),
    imageAlt: "Stylist wrapping brunette waves around a brass curling iron",
    duration: "75 min",
    artistName: "Anaya Mehta",
    beforeLabel: "BEFORE · UNSTYLIZED",
    afterLabel: "AFTER · POLISHED FINISH",
    beforeFilter: "saturate(0.28) contrast(0.88) brightness(0.92)",
    afterFilter: "saturate(1.18) contrast(1.1) brightness(1.04) sepia(0.1)",
    beforeCaption: "Raw unpolished texture before thermal smoothing & gloss oil.",
    afterCaption: "Sculpted soft-S waves with warm reflected espresso luminosity.",
    serviceId: "hair-design",
  },
  {
    id: "bridal-edit",
    category: "Skin & Radiance",
    title: "Botanical Luminous Skin Prep",
    subtitle: "Illustrative Ritual Glow Comparison",
    description:
      "Before event makeup ever touches skin, deep calm hydration and warm terracotta clay masking restore clarity, bounce and warmth.",
    image: assetPath("/images/transform-bridal.jpg"),
    imageAlt: "Serene woman receiving a terracotta botanical clay facial mask",
    duration: "75 min",
    artistName: "Mira Sen",
    beforeLabel: "BEFORE · PRE-RITUAL",
    afterLabel: "AFTER · RADIANT CALM",
    beforeFilter: "saturate(0.35) contrast(0.9) brightness(0.93) hue-rotate(6deg)",
    afterFilter: "saturate(1.2) contrast(1.06) brightness(1.04) sepia(0.12)",
    beforeCaption: "Fatigued, cool-toned surface awaiting restorative nourishment.",
    afterCaption: "Balanced warm glow ready for sheer skin-like bridal makeup.",
    serviceId: "skin-beauty",
  },
];

export const ARTISTS: ArtistItem[] = [
  {
    id: "anaya-mehta",
    name: "Anaya Mehta",
    firstName: "Anaya",
    role: "Creative Director & Hair Artist",
    tenure: "12 Years · London & Mumbai",
    image: assetPath("/images/artist-anaya.jpg"),
    imageAlt: "Portrait of Anaya Mehta, Creative Director and Hair Artist",
    imagePosition: "object-top",
    shortBio:
      "Known for architectural silhouettes, soft fringes and effortless movement that looks better at week six than day one.",
    fullBio:
      "Trained across editorial ateliers in London before founding the artistic language of Maison Élan, Anaya approaches hair as sculpture in motion. Her work balances sharp tailoring with lived-in softness, prized by architects, editors and clients seeking quiet distinction.",
    philosophy:
      "A great haircut shouldn’t announce how hard it worked. It should simply feel unmistakably like you on your most confident morning.",
    specialties: ["Precision Cutting", "Editorial Styling", "Soft Fringes", "Creative Restyles"],
    signatureLook: "The Parisian Collarbone Cut",
    editorialQuote:
      "Structure gives freedom. When the internal line is right, styling takes five minutes.",
    serviceIds: ["hair-design", "hair-rituals"],
    portfolioNotes: [
      { title: "Monochrome Silhouette Series", category: "Editorial Cut", detail: "Sharp jawline bobs shaped dry for fine to medium density hair." },
      { title: "Autumn Campaign Styling", category: "Runway & Press", detail: "Undone brushed waves anchored with weightless botanical serum." },
      { title: "Bespoke Restyle Archive", category: "Atelier Clients", detail: "Long-to-midi transitions designed around natural collarlines." },
    ],
  },
  {
    id: "rhea-kapoor",
    name: "Rhea Kapoor",
    firstName: "Rhea",
    role: "Colour Specialist",
    tenure: "9 Years · Master Colourist",
    image: assetPath("/images/artist-rhea.jpg"),
    imageAlt: "Portrait of Rhea Kapoor, Master Colour Specialist",
    imagePosition: "object-top",
    shortBio:
      "Specialising in sunlit dimensional balayage, espresso glossing and seamless colour melts formulated for natural warmth.",
    fullBio:
      "Rhea built her reputation by refusing harsh contrast and over-processed highlights. Working almost exclusively with freehand painting and custom acidic glosses, she crafts quiet, multi-tonal brunettes, bronzes and rich coppers that grow out gracefully over months.",
    philosophy:
      "Colour should read like light caught on silk — never painted stripes. Healthy hair always holds the richer shade.",
    specialties: ["Hand-Painted Balayage", "Dimensional Brunettes", "Warm Copper & Amber", "Bond-Safe Glossing"],
    signatureLook: "Espresso-to-Caramel Ribbon Melt",
    editorialQuote:
      "The right undertone lifts your eyes and skin before anyone even notices your hair colour.",
    serviceIds: ["colour-studio", "hair-rituals"],
    portfolioNotes: [
      { title: "Burnished Bronze Study", category: "Balayage", detail: "Subtle two-level lift tailored to deep South Asian espresso bases." },
      { title: "Glass Espresso Glaze", category: "Global Gloss", detail: "Mirror-finish demi-permanent toning for rich natural depth." },
      { title: "Corrective Silk Melts", category: "Transformation", detail: "Restoring warmth and cohesion to brassy or banded previous colour." },
    ],
  },
  {
    id: "mira-sen",
    name: "Mira Sen",
    firstName: "Mira",
    role: "Beauty & Bridal Artist",
    tenure: "10 Years · Bridal & Skin Prep",
    image: assetPath("/images/artist-mira.jpg"),
    imageAlt: "Portrait of Mira Sen, Beauty and Bridal Artist",
    imagePosition: "object-top",
    shortBio:
      "Crafting serene, skin-first bridal portraits and heirloom hairstyles that honour personal warmth without heaviness.",
    fullBio:
      "Mira’s approach to bridal and occasion artistry is rooted in restraint. Combining soothing facial prep with sheer, breathable complexions and sculptural low chignons, she ensures every bride recognises herself in the mirror — calm, luminous and timeless.",
    philosophy:
      "We never mask a face for the camera. Real skin texture, warm undertones and quiet confidence photograph best decades later.",
    specialties: ["Contemporary Bridal", "Skin-First Makeup", "Sculpted Low Chignons", "Lymphatic Prep"],
    signatureLook: "Heirloom Velvet Skin & Soft Bun",
    editorialQuote:
      "The most unforgettable bridal look is one that still feels effortless twelve hours into the evening.",
    serviceIds: ["bridal-occasion", "skin-beauty"],
    portfolioNotes: [
      { title: "Ivory Tissue Bride", category: "Bridal Suite", detail: "Sheer terracotta flush, satin rosewood lip and tucked jasmine chignon." },
      { title: "Evening Glass Skin", category: "Editorial Beauty", detail: "Botanical lymphatic prep followed by pinpoint luminous concealer." },
      { title: "Cocktail Soft Waves", category: "Occasion", detail: "Brushed-out vintage bends balanced with brushed brow architecture." },
    ],
  },
  {
    id: "kiara-das",
    name: "Kiara Das",
    firstName: "Kiara",
    role: "Nail Artist",
    tenure: "7 Years · Couture Nail Care",
    image: assetPath("/images/artist-kiara.jpg"),
    imageAlt: "Portrait of Kiara Das, Couture Nail Artist",
    imagePosition: "object-top",
    shortBio:
      "Devoted to immaculate cuticle craft, delicate sheer washes and rich bordeaux-to-tortoiseshell editorial nail palettes.",
    fullBio:
      "Treating nail care as a miniature design discipline, Kiara blends gentle dry-manicure health with gallery-worthy finish. Her signature sets pair ultra-clean almond and squoval silhouettes with tailored shades drawn from vintage lacquer and tortoiseshell.",
    philosophy:
      "Well-kept hands are the quietest detail in any room. Precision and restraint outlast every passing trend.",
    specialties: ["Editorial Dry Manicure", "Tortoiseshell & Oxblood Art", "Soft-Gel Architecture", "Nail Health Rehab"],
    signatureLook: "Deep Bordeaux & Espresso Lacquer",
    editorialQuote:
      "Shape, cuticle clarity and gloss level matter far more than decoration.",
    serviceIds: ["nail-artistry"],
    portfolioNotes: [
      { title: "Tortoiseshell Capsule", category: "Nail Art", detail: "Translucent amber and espresso layers over ultra-thin builder gel." },
      { title: "Porcelain Bridal Set", category: "Minimalist", detail: "Milky sheer wash designed to complement heirloom gold and diamonds." },
      { title: "Warm Stone Hand Ritual", category: "Care", detail: "Botanical oil infusion and gentle strengthening manicure series." },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "new-language-hair-colour",
    issue: "NO. 01",
    category: "COLOUR",
    title: "The New Language of Hair Colour",
    excerpt:
      "Why quiet dimension, caramel undertones and reflective gloss are replacing stark, high-maintenance highlights.",
    readTime: "4 min read",
    date: "Autumn Edit",
    author: "Rhea Kapoor",
    image: assetPath("/images/journal-colour.jpg"),
    imageAlt: "Stylist blow-drying dimensional brunette hair in warm natural light",
    pullQuote:
      "The most expensive-looking colour never looks freshly done — it looks like sunlight happened to favour you all year.",
    paragraphs: [
      "For a decade, luxury hair colour was measured by how dramatically a single appointment could alter someone’s hair. Today, the conversation inside Maison Élan has shifted toward something far more enduring: tonal harmony, fibre integrity and seamless regrowth.",
      "Rather than lifting hair to stark contrast, our colourists paint subtle ribbons just two to three levels lighter than your natural base. Warm espresso evolves into burnished amber; soft chestnut catches hints of muted terracotta under afternoon light.",
      "The secret behind that glass-like finish isn’t bleach — it is an acidic demi-permanent gloss applied at the basin. It smooths the cuticle, enriches undertone warmth and allows clients to stretch major appointments to four or five calm months apart.",
    ],
    keyNotes: [
      "Ask for tonal framing around cheekbones instead of heavy root-to-tip streaks.",
      "Schedule a quick 45-minute gloss refresh halfway between balayage sessions.",
      "Use cool-to-lukewarm water at home to preserve mirror warmth longer.",
    ],
  },
  {
    id: "finding-signature-haircut",
    issue: "NO. 02",
    category: "DESIGN",
    title: "Finding Your Signature Haircut",
    excerpt:
      "Understanding natural fall, proportion and why restraint often makes the strongest editorial statement.",
    readTime: "5 min read",
    date: "Editorial Note",
    author: "Anaya Mehta",
    image: assetPath("/images/journal-haircut.jpg"),
    imageAlt: "Hair stylist shaping a precision blowout with wooden paddle brush",
    pullQuote:
      "A signature cut aligns with how you actually live — not only how you look leaving a salon chair.",
    paragraphs: [
      "We often arrive at consultations carrying images of hair with completely different density, climate and styling effort than our own. At the House, the first ten minutes are dedicated to unlearning comparison and reading what your natural hair wants to do.",
      "A sharp bob, soft collarbone layers or a delicately feathered fringe all rely on internal balance. When weight is carved thoughtfully while hair is dry, ends settle into place without demanding an hour of daily heat tools.",
      "True signature style emerges when the silhouette supports your jawline, shoulders and pace of life — remaining quietly compelling even on the mornings you let it air-dry.",
    ],
    keyNotes: [
      "Bring three reference photos that capture mood and movement, not exact clones.",
      "Factor humidity and weekly wash rhythm before committing to heavy bangs.",
      "Book subtle dustings every 8–10 weeks to maintain crisp architectural lines.",
    ],
  },
  {
    id: "art-effortless-styling",
    issue: "NO. 03",
    category: "STYLING",
    title: "The Art of Effortless Styling",
    excerpt:
      "How backstage techniques — lower heat, tension brushing and weightless oils — create modern undone polish.",
    readTime: "3 min read",
    date: "Studio Notes",
    author: "Anaya Mehta",
    image: assetPath("/images/journal-styling.jpg"),
    imageAlt: "Close-up of hands gently pinning soft sculpted waves",
    pullQuote:
      "Polish lives in the cooling period. Let every wave rest before your fingers touch it.",
    paragraphs: [
      "Modern elegance resists stiffness. The hallmark of contemporary editorial hair is touchability: curls dropped just enough to look fluid, crowns lifted subtly without visible teasing, and ends left deliberately straight for modern poise.",
      "Instead of high-temperature clamping, our artists alternate direction with a larger barrel and pin sections warmly while they cool. Once released and brushed gently with a natural boar-bristle paddle, the texture softens into a cohesive wave.",
      "Finish sparingly: two drops of light botanical oil warmed across the palms, skimmed only across mid-lengths and hairline flyaways.",
    ],
    keyNotes: [
      "Lower iron temperatures preserve shine and hold curl longer without scorching.",
      "Allow pinned sections 10 minutes to cool completely before brushing out.",
      "Always warm styling oil in palms first so application stays whisper-light.",
    ],
  },
  {
    id: "bridal-beauty-reconsidered",
    issue: "NO. 04",
    category: "BRIDAL",
    title: "Bridal Beauty, Reconsidered",
    excerpt:
      "Moving past heavy masks toward luminous skin, heirloom silhouettes and unhurried wedding morning rituals.",
    readTime: "4 min read",
    date: "Bridal Journal",
    author: "Mira Sen",
    image: assetPath("/images/journal-bridal.jpg"),
    imageAlt: "Editorial studio makeup brushes arranged in dark moody light",
    pullQuote:
      "Years from now, you should look at your wedding portraits and feel transported — not disguised.",
    paragraphs: [
      "Contemporary brides are rewriting long-standing conventions around heavy coverage and rigid hairsprays. The most requested bridal mood at Maison Élan today is quiet luminosity: balanced real skin, brushed brows, warm rosewood-terracotta lips and soft low chignons anchored with fresh blooms.",
      "Preparation matters far more than product volume. Three months of calm hydration rituals, gentle lymphatic massage and trial lighting tests allow makeup to sit nearly weightlessly from morning vows through late-night celebrations.",
      "Our private Bridal Suite is designed like a calm living room — natural light, soft linen seating and a dedicated team ensuring your dressing hours feel restorative rather than rushed.",
    ],
    keyNotes: [
      "Schedule your final colour gloss and brow shaping 7–10 days before the ceremony.",
      "Bring your dupatta or veil pin weight directly to your hair trial.",
      "Prioritise calm skin-barrier rituals over harsh exfoliation during wedding month.",
    ],
  },
  {
    id: "thoughtful-hair-care",
    issue: "NO. 05",
    category: "RITUALS",
    title: "A More Thoughtful Approach to Hair Care",
    excerpt:
      "Building a calm, three-step scalp and strand ritual grounded in consistency rather than cluttered shelves.",
    readTime: "4 min read",
    date: "Apothecary",
    author: "Anaya Mehta",
    image: assetPath("/images/journal-care.jpg"),
    imageAlt: "Overhead flatlay of amber glass dropper bottles and golden serum",
    pullQuote:
      "Healthy scalp, balanced moisture, gentle heat. Everything else is simply noise.",
    paragraphs: [
      "Beauty cabinets have never been fuller, yet overworked hair remains our most frequent salon concern. Layering heavy silicones, overlapping protein masks and constant clarifying cycles often create the very dullness they promise to fix.",
      "Our apothecary philosophy returns to deliberate simplicity: cleanse the scalp gently with warm massage, condition according to porosity rather than habit, and treat mid-lengths once weekly with a targeted bond or botanical oil ritual.",
      "When products are chosen intentionally and given time to work, hair regains natural bounce, quiet fragrance and effortless lustre.",
    ],
    keyNotes: [
      "Focus shampoo purely on the scalp; let suds gently cleanse lengths on rinse.",
      "Swap cotton bath towels for soft linen or microfibre to halve friction.",
      "Reserve deep oil ceremonies for calm weekend evenings once a week.",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Every detail felt unhurried and remarkably thoughtful. For the first time, someone looked at how my hair actually falls before picking up the scissors.",
    name: "Nandini R.",
    context: "Illustrative Demo Client · Mumbai",
    service: "Hair Design & Signature Cut",
  },
  {
    id: "t2",
    quote:
      "The colour feels entirely mine — sunlit, rich and soft even months later. Leaving the chair felt less like a salon visit and more like stepping out of a calm atelier.",
    name: "Kavya S.",
    context: "Illustrative Demo Client · Bandra",
    service: "Bespoke Balayage",
  },
  {
    id: "t3",
    quote:
      "Mira understood that I still wanted to look like myself on my wedding morning. Luminous skin, an effortless low bun and the calmest dressing hours imaginable.",
    name: "Devika M.",
    context: "Illustrative Demo Client · South Mumbai",
    service: "Bridal Suite Experience",
  },
];

export const EXPERIENCE_OFFERS: ExperienceOffer[] = [
  {
    id: "house-edit",
    tag: "SIGNATURE PACKAGE",
    title: "The Maison Reset",
    description:
      "Our half-day seasonal ritual combining architectural hair design, molecular restoration and luminous skin prep.",
    priceLabel: "₹11,500 · Illustrative",
    inclusions: [
      "Personalised Hair & Style Consultation",
      "Signature Cut & Editorial Blowout",
      "Botanical Scalp & Bond Repair Ritual",
      "Dry Manicure in Curated Lacquer",
    ],
    ctaLabel: "Enquire About Package",
  },
  {
    id: "gift-voucher",
    tag: "GIFT EXPERIENCE",
    title: "The Embossed Gift Folio",
    description:
      "Presented in handmade deckle-edged ivory linen paper and sealed in terracotta wax — an understated gesture for milestones and quiet celebrations.",
    priceLabel: "From ₹5,000 · Demo Only",
    inclusions: [
      "Custom Experience Value or Named Ritual",
      "Hand-Calligraphed Recipient Note",
      "Terracotta Wax-Sealed Ivory Folio",
      "Valid for 12 Months Across All Services",
    ],
    ctaLabel: "Request Gift Voucher",
  },
  {
    id: "atelier-membership",
    tag: "PRIVATE CIRCLE",
    title: "Atelier Quarterly Pass",
    description:
      "A considered seasonal cadence designed for regular patrons seeking priority morning appointments, gloss refreshes and private styling notes.",
    priceLabel: "By Enquiry · Demo Only",
    inclusions: [
      "Priority Tuesday–Sunday Suite Booking",
      "Seasonal Gloss & Tone Refreshes",
      "Complimentary Atelier Blowout Sessions",
      "Private Bridal & Occasion Concierge",
    ],
    ctaLabel: "Request Membership Info",
  },
];

export const BOOKING_TIME_SLOTS = [
  { label: "10:00 AM", period: "Morning", available: true },
  { label: "11:15 AM", period: "Morning", available: true },
  { label: "12:30 PM", period: "Midday", available: false },
  { label: "2:00 PM", period: "Afternoon", available: true },
  { label: "3:30 PM", period: "Afternoon", available: true },
  { label: "5:00 PM", period: "Evening", available: true },
  { label: "6:15 PM", period: "Evening", available: false },
  { label: "7:00 PM", period: "Evening", available: true },
];
