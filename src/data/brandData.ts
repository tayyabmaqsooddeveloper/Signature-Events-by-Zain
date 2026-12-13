export const IMAGES = {
  logo: './src/assets/images/logo.png',
  heroGrandWedding: './src/assets/images/hero_grand_wedding_1796239671869.jpg',
  corporateGala: './src/assets/images/service_corporate_gala_1796239672032.jpg',
  floralStage: './src/assets/images/service_floral_stage_1796239670424.jpg',
  privateSoiree: './src/assets/images/service_private_soiree_1796239671525.jpg',
  engagementHall: './src/assets/images/portfolio_engagement_hall_1796239673415.jpg',
  birthdayLounge: './src/assets/images/portfolio_birthday_lounge_1796239674564.jpg',
} as const;

export type ServiceCategory = 'Wedding & Cultural' | 'Pre-Wedding' | 'Baby Welcome' | 'Corporate';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  subtitle: string;
  description: string;
  image: string;
  imagePosition?: string;
  deliverables: string[];
  typicalScale: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'weddings',
    number: '01',
    title: 'Weddings',
    category: 'Wedding & Cultural',
    subtitle: 'Full-scale royal ballroom & destination wedding productions',
    description:
      'Complete architectural wedding scenography from custom floral stages and crystal chandeliers to guest hospitality, show calling, and white-glove execution.',
    image: IMAGES.heroGrandWedding,
    deliverables: ['3D Stage & Venue Scenography', 'Luxury Floral & Chandelier Rig', 'End-to-End Show Direction'],
    typicalScale: '200 – 2,000 Guests',
  },
  {
    id: 'mehndi',
    number: '02',
    title: 'Mehndi',
    category: 'Wedding & Cultural',
    subtitle: 'Vibrant marigold canopies, royal swings & choreographed lighting',
    description:
      'Richly layered Mehndi celebrations blending traditional vibrant florals, custom lounge seating, illuminated dance floors, and theatrical dhol & music staging.',
    image: IMAGES.floralStage,
    imagePosition: 'object-left',
    deliverables: ['Custom Mehndi Stage & Seating', 'Marigold & Orchid Floristry', 'Dynamic Dance Floor Lighting'],
    typicalScale: '150 – 800 Guests',
  },
  {
    id: 'dholki',
    number: '03',
    title: 'Dholki',
    category: 'Wedding & Cultural',
    subtitle: 'Intimate musical evenings with bespoke lounge & fairy-light canopies',
    description:
      'Warm, inviting Dholki nights featuring plush floor & sofa seating, acoustic-friendly staging, cascading warm lights, and artisan floral backdrops.',
    image: IMAGES.privateSoiree,
    deliverables: ['Bespoke Lounge & Cushioned Seating', 'Warm Fairy & Lantern Canopy', 'Intimate Floral Backdrop'],
    typicalScale: '50 – 250 Guests',
  },
  {
    id: 'baat-pakki',
    number: '04',
    title: 'Baat Pakki',
    category: 'Wedding & Cultural',
    subtitle: 'Refined family union setups with ivory florals & candlelit dining',
    description:
      'Graceful, intimate Baat Pakki environments designed with ivory & champagne floral arrangements, custom gifting tables, and refined family dining salons.',
    image: IMAGES.engagementHall,
    deliverables: ['Signature Floral Stage & Backdrop', 'Custom Mithai & Gift Display', 'Luxury Family Dining Setup'],
    typicalScale: '40 – 200 Guests',
  },
  {
    id: 'nikah-engagement',
    number: '05',
    title: 'Nikah / Engagement',
    category: 'Wedding & Cultural',
    subtitle: 'Serene white-and-gold Nikah canopies & mirrored engagement aisles',
    description:
      'Sacred and timeless Nikah & Engagement architecture featuring suspended floral halos, bespoke Nikah partitions, dual throne seating, and warm candlelight.',
    image: IMAGES.engagementHall,
    imagePosition: 'object-center',
    deliverables: ['Nikah Canopy & Floral Partition', 'Mirrored Processional Walkway', 'Ring Reveal Lighting Cue'],
    typicalScale: '80 – 600 Guests',
  },
  {
    id: 'baraat',
    number: '06',
    title: 'Baraat',
    category: 'Wedding & Cultural',
    subtitle: 'Grand royal processions, entry arches & monumental stage reveals',
    description:
      'Commanding Baraat productions with ceremonial welcome arches, royal horse/vintage car processional styling, cold-spark entry cues, and grand reception stages.',
    image: IMAGES.heroGrandWedding,
    imagePosition: 'object-center',
    deliverables: ['Grand Welcome & Entry Tunnel', 'Royal Baraat Procession Styling', 'Main Stage & Sound Production'],
    typicalScale: '300 – 2,000 Guests',
  },
  {
    id: 'walima',
    number: '07',
    title: 'Walima',
    category: 'Wedding & Cultural',
    subtitle: 'Champagne-gold ballroom receptions & crystal chandelier dining',
    description:
      'Elevated Walima receptions with sweeping ivory floral installations, tiered crystal chandeliers, mirrored dining tablescapes, and soft golden ambiance.',
    image: IMAGES.heroGrandWedding,
    imagePosition: 'object-right',
    deliverables: ['Crystal Chandelier Ballroom', 'Couture Tablescape & Floristry', 'Live Orchestra / Acoustic Rig'],
    typicalScale: '250 – 2,000 Guests',
  },
  {
    id: 'bride-to-be',
    number: '08',
    title: 'Bride To Be',
    category: 'Pre-Wedding',
    subtitle: 'Chic pastel & blush balloon arches, neon signage & photo salons',
    description:
      'Curated Bride To Be soirées featuring custom organic balloon installations, glowing neon backdrops, plush velvet lounge corners, and dessert bar styling.',
    image: IMAGES.birthdayLounge,
    deliverables: ['Custom Neon & Balloon Arch', 'Bridal Lounge & Photo Booth', 'Curated Dessert & Mocktail Bar'],
    typicalScale: '20 – 120 Guests',
  },
  {
    id: 'groom-to-be',
    number: '09',
    title: 'Groom To Be',
    category: 'Pre-Wedding',
    subtitle: 'Midnight-gold arches, bespoke lounge bars & celebratory staging',
    description:
      'Sophisticated Groom To Be celebrations with obsidian-and-gold balloon arches, custom neon branding, sculptural bar setups, and nocturnal lighting.',
    image: IMAGES.birthdayLounge,
    imagePosition: 'object-center',
    deliverables: ['Obsidian & Gold Arch Backdrop', 'Custom Bar & Lounge Setup', 'Signature Lighting & Sound'],
    typicalScale: '20 – 150 Guests',
  },
  {
    id: 'its-a-baby-boy',
    number: '10',
    title: "It's a Baby Boy",
    category: 'Baby Welcome',
    subtitle: 'Powder-blue & white organic balloon garlands & storybook props',
    description:
      'Heartwarming welcome celebrations for your baby boy featuring custom powder-blue balloon architecture, illuminated signage, plush teddy props, and dessert plinths.',
    image: IMAGES.privateSoiree,
    deliverables: ['Blue & White Balloon Garland', 'Custom Illuminated Name Backdrop', 'Themed Cake & Gift Plinths'],
    typicalScale: '25 – 150 Guests',
  },
  {
    id: 'its-a-baby-girl',
    number: '11',
    title: "It's a Baby Girl",
    category: 'Baby Welcome',
    subtitle: 'Blush-pink & ivory balloon arches, floral accents & keepsake corners',
    description:
      'Dreamy welcome celebrations for your baby girl with blush-pink organic balloon clouds, custom typography backdrops, floral accents, and curated sweet tables.',
    image: IMAGES.privateSoiree,
    deliverables: ['Blush & Ivory Balloon Cloud', 'Custom Welcome Signage', 'Floral & Dessert Table Styling'],
    typicalScale: '25 – 150 Guests',
  },
  {
    id: 'corporate-events',
    number: '12',
    title: 'Corporate Events',
    category: 'Corporate',
    subtitle: 'Executive summits, black-tie galas & monumental brand launches',
    description:
      'Precision-engineered corporate gatherings where LED stage architecture, theatrical lighting choreography, and broadcast-grade acoustics command every keynote and gala.',
    image: IMAGES.corporateGala,
    deliverables: ['Keynote LED Stage & Audio-Visual', 'Executive Hospitality Suites', 'Brand Architecture Integration'],
    typicalScale: '100 – 2,500 Guests',
  },
];

export interface ExperiencePillar {
  number: string;
  title: string;
  metric: string;
  description: string;
  image: string;
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    title: 'Architectural Venue Transformation',
    metric: '18,000 sq ft average build',
    description:
      'Every celebration begins with raw spatial geometry. We draft full 3D venue models before a single column or arch enters fabrication, turning ballrooms and private estates into cohesive worlds.',
    image: IMAGES.heroGrandWedding,
  },
  {
    number: '02',
    title: 'Theatrical Lighting & Shadow Play',
    metric: '240+ programmed lighting cues',
    description:
      'Light defines emotion. Our technical directors layer warm 2700K candlelight, razor-sharp architectural pin spots, and sweeping golden beams so photography and live atmosphere feel equally cinematic.',
    image: IMAGES.corporateGala,
  },
  {
    number: '03',
    title: 'Sculptural Floristry & Chandeliers',
    metric: '12,000+ fresh blooms per gala',
    description:
      'Suspended floral halos, cascading ivory orchids, and hand-rigged crystal chandeliers create vertical drama that draws the eye upward from the moment guests cross the threshold.',
    image: IMAGES.engagementHall,
  },
  {
    number: '04',
    title: 'Monolithic Stage Engineering',
    metric: 'Zero-compromise structural safety',
    description:
      'Mirrored obsidian runways, brushed brass proscenium arches, and concealed audio lines deliver museum-grade finishes engineered to withstand multi-day productions without a visible seam.',
    image: IMAGES.floralStage,
  },
];

export interface CredentialMetric {
  value: string;
  label: string;
  context: string;
}

export const CREDENTIALS: CredentialMetric[] = [
  { value: '420+', label: 'Signature Productions', context: 'Delivered since 2014' },
  { value: '12 Years', label: 'Atelier Heritage', context: 'Bespoke stage & decor' },
  { value: 'All Pakistan', label: 'Nationwide Reach', context: 'Khanewal · Lahore · Islamabad' },
  { value: '2,500', label: 'Guest Capacity', context: 'Single-venue scale' },
];

export type PortfolioCategory = 'All' | 'Weddings' | 'Corporate' | 'Private' | 'Stage';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  year: string;
  guests: string;
  image: string;
  summary: string;
  highlights: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'royal-obsidian-wedding',
    title: 'The Sovereign Gold Ballroom',
    category: 'Weddings',
    location: 'Dubai · Grand Palace',
    year: '2026',
    guests: '850 Guests',
    image: IMAGES.heroGrandWedding,
    summary:
      'Three monumental fluted champagne-gold proscenium arches framing a stepped marble ceremonial stage, crowned by tiered crystal chandeliers and 14,000 ivory orchids.',
    highlights: ['64-meter mirrored obsidian floor', 'Seven custom crystal chandeliers', 'Live 28-piece chamber orchestra'],
  },
  {
    id: 'meridian-executive-gala',
    title: 'Meridian Global Leadership Gala',
    category: 'Corporate',
    location: 'Abu Dhabi · Cultural Hall',
    year: '2026',
    guests: '1,200 Guests',
    image: IMAGES.corporateGala,
    summary:
      'An architectural black-tie summit featuring illuminated gold fluted stage colonnades, theatrical haze beams, and synchronized keynote lighting transitions.',
    highlights: ['Fluted champagne-gold keynote stage', 'Broadcast-grade spatial acoustics', 'Black-tie 5-course dining choreography'],
  },
  {
    id: 'celestial-halo-engagement',
    title: 'The Celestial Floral Halo',
    category: 'Weddings',
    location: 'London · Mayfair Conservatory',
    year: '2025',
    guests: '320 Guests',
    image: IMAGES.engagementHall,
    summary:
      'A suspended eight-meter circular champagne-and-ivory floral chandelier floating above an illuminated obsidian processional runway and sculpted dark velvet salons.',
    highlights: ['8-meter suspended floral halo', 'Gold-trimmed obsidian mirror catwalk', 'Custom brass hurricane candelabras'],
  },
  {
    id: 'gilded-arches-production',
    title: 'Gilded Proscenium Stage Build',
    category: 'Stage',
    location: 'Riyadh · Royal Pavilion',
    year: '2025',
    guests: '1,400 Guests',
    image: IMAGES.floralStage,
    summary:
      'Interlocking brushed-brass geometric arches draped with hanging Moroccan amber lanterns and cascading white orchids reflected across a glass-smooth black stage deck.',
    highlights: ['Custom-welded brushed gold trusses', 'Hand-blown amber lantern aisle', 'Timecoded grand entrance lighting'],
  },
  {
    id: 'twilight-estate-soiree',
    title: 'Villa Nocturne Estate Dinner',
    category: 'Private',
    location: 'Lake Como · Private Estate',
    year: '2025',
    guests: '90 Guests',
    image: IMAGES.privateSoiree,
    summary:
      'An intimate open-air velvet-draped twilight pavilion featuring a single monumental black marble dining table lit by antique gold candelabras and botanical runners.',
    highlights: ['Floor-to-ceiling charcoal velvet drapery', 'Heirloom crystal & gold table service', 'Bespoke ivory floral table runner'],
  },
  {
    id: 'obsidian-penthouse-milestone',
    title: 'The Golden Horizon Milestone',
    category: 'Private',
    location: 'Dubai · Sky Penthouse',
    year: '2026',
    guests: '180 Guests',
    image: IMAGES.birthdayLounge,
    summary:
      'A nocturnal milestone salon centered around a custom illuminated champagne-gold Art Deco curved bar overlooking the city skyline beneath crystal pendants.',
    highlights: ['Illuminated sculptural gold bar', 'Crystal rain pendant installation', 'Curated skyline jazz quartet'],
  },
];

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01',
    title: 'Architectural Concept & 3D Visualization',
    description:
      'Before fabrication begins, you walk through photorealistic 3D spatial renders, material finish boards, and lighting mood studies tailored to your venue.',
  },
  {
    number: '02',
    title: 'Bespoke Fabrication & Floral Engineering',
    description:
      'Our in-house scenic carpenters, metalworkers, lighting programmers, and master florists craft every arch, plinth, chandelier rig, and tablescape to millimeter tolerance.',
  },
  {
    number: '03',
    title: 'White-Glove Show Direction',
    description:
      'On event day, Zain and our senior show callers orchestrate every cue—from valet arrival and orchestral swells to spotlight reveals—so you remain fully present.',
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  event: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Walking into our reception felt like stepping onto a cinema soundstage built solely for us. Every candle, arch, and orchestral cue landed on the exact second promised.',
    author: 'Amira & Tariq Al-Mansoor',
    role: 'Private Wedding Clients',
    event: '850-Guest Royal Ballroom Wedding · Dubai',
  },
  {
    quote:
      'Signature Events by Zain transformed a raw convention hall into an architectural black-tie auditorium. Our board rated it the finest gala in our 25-year history.',
    author: 'Elena Rostova',
    role: 'VP of Global Brand Experience, Meridian Capital',
    event: '1,200-Guest Executive Leadership Gala · Abu Dhabi',
  },
];

export const BUDGET_RANGES = [
  'PKR 150,000 – 350,000',
  'PKR 350,000 – 750,000',
  'PKR 750,000 – 1,500,000',
  'PKR 1,500,000 – 3,500,000',
  'PKR 3,500,000+ (Bespoke Royal / Multi-Day)',
] as const;

export const CONTACT_INFO = {
  brandName: 'Signature Events by Zain',
  tagline: 'We Create Moments. You Remember Forever.',
  phone: '0304-7129541',
  whatsappNumber: '923047129541',
  email: 'concierge@signatureeventsbyzain.com',
  studio: 'Commercial Area, Al Madina Shopping Center, Near Jamia Masjid Bab-ul-Jannat, Gulzar-e-Ibrahim Town, Khanewal, Pakistan.',
  hours: 'Private Consultations · Monday – Sunday, 10:00 – 21:00',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
} as const;
