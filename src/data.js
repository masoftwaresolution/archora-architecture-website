import { Ruler, Home, Building2, Armchair, Box, Hammer } from 'lucide-react';

export const IMG = {
  logo: '/images/logo.png', hero: '/images/hero.jpg',
  p1: '/images/project1.jpg', p2: '/images/project2.jpg', p3: '/images/project3.jpg', p4: '/images/project4.jpg',
};

export const NAV = [
  { to: '/', label: 'Home' }, { to: '/about', label: 'About Us' }, { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' }, { to: '/contact', label: 'Contact Us' },
];

// Projects 01 and 02 use the supplied photography. Others are sample entries: replace
// public/images/project3.jpg and project4.jpg (and add more) with real photography.
export const PROJECTS = [
  { slug: 'modern-residence', title: 'Monolith House', cat: 'Residential', label: 'Residential Architecture', loc: 'Lahore, Pakistan', year: 2024, img: IMG.p1, pos: 'center', ratio: 'aspect-square', area: '4,200 sq ft', status: 'Completed',
    text: 'A two-storey family residence composed of crisp white volumes, charcoal planes and a stone-clad spine that anchors the entrance. Deep cantilevers shade the glazing while a first-floor terrace extends the living spaces outdoors.' },
  { slug: 'luxury-villa', title: 'Aurum Villa', cat: 'Residential', label: 'Luxury Residential Architecture', loc: 'Dubai, UAE', year: 2024, img: IMG.p2, pos: 'center', ratio: 'aspect-[3/4]', area: '7,800 sq ft', status: 'Completed',
    text: 'A contemporary luxury villa whose floating timber-lined canopy and layered terraces glow at dusk. Warm wood, pale stone and landscaped balconies blur the line between architecture and garden.' },
  { slug: 'cedar-court', title: 'Cedar Court', cat: 'Residential', label: 'Residential Architecture', loc: 'Islamabad, Pakistan', year: 2023, img: IMG.p3, pos: '30% 70%', ratio: 'aspect-[4/5]', area: '3,600 sq ft', status: 'Completed',
    text: 'A courtyard-led home organised around light and cross-ventilation, finished in quiet neutral tones with carefully framed garden views.' },
  { slug: 'meridian-offices', title: 'Meridian Offices', cat: 'Commercial', label: 'Commercial Architecture', loc: 'Karachi, Pakistan', year: 2023, img: IMG.p4, pos: '50% 20%', ratio: 'aspect-[4/3]', area: '18,000 sq ft', status: 'In construction',
    text: 'A workplace that pairs a bold, layered facade with generous shaded terraces, giving staff and visitors a clear sense of arrival.' },
  { slug: 'atelier-lounge', title: 'Atelier Lounge', cat: 'Interior', label: 'Interior Design', loc: 'Dubai, UAE', year: 2025, img: IMG.p2, pos: '45% 62%', ratio: 'aspect-[4/5]', area: '2,100 sq ft', status: 'Concept',
    text: 'A warm, tactile interior scheme of timber slats, stone and discreet lighting, designed to flatter both evening gatherings and quiet mornings.' },
  { slug: 'haven-residence', title: 'Haven Residence', cat: 'Residential', label: 'Residential Architecture', loc: 'Lahore, Pakistan', year: 2022, img: IMG.p1, pos: '75% 40%', ratio: 'aspect-[3/4]', area: '5,100 sq ft', status: 'Completed',
    text: 'A restrained family home where texture does the talking: natural stone, matte render and slim black framing in a calm, balanced composition.' },
  { slug: 'skyline-pavilion', title: 'Skyline Pavilion', cat: 'Commercial', label: 'Commercial Architecture', loc: 'Doha, Qatar', year: 2025, img: IMG.p2, pos: '50% 15%', ratio: 'aspect-[4/3]', area: '12,500 sq ft', status: 'Concept',
    text: 'A hospitality pavilion defined by a floating roof plane, filtered light and a generous terrace facing the city.' },
  { slug: 'noor-suites', title: 'Noor Suites', cat: 'Interior', label: 'Interior Design', loc: 'Riyadh, Saudi Arabia', year: 2024, img: IMG.p1, pos: '25% 55%', ratio: 'aspect-square', area: '1,800 sq ft', status: 'Completed',
    text: 'Bespoke interiors for a boutique residential suite, balancing soft stone, bronze details and layered ambient light.' },
];

export const SERVICES = [
  { icon: Ruler, title: 'Architectural Design', img: IMG.p1, pos: '50% 30%', text: 'Concept to construction drawings, shaped around your site, climate and way of living. We design buildings that feel inevitable once they exist.', points: ['Site and feasibility studies', 'Concept and schematic design', 'Construction documentation'] },
  { icon: Home, title: 'Residential Architecture', img: IMG.p1, pos: '30% 70%', text: 'Private homes and villas with clear plans, generous light and materials chosen to age well.', points: ['Custom family homes', 'Luxury villas', 'Multi-unit residences'] },
  { icon: Building2, title: 'Commercial Architecture', img: IMG.p2, pos: '50% 10%', text: 'Offices, retail and hospitality spaces that express a brand and work hard for the people inside them.', points: ['Workplaces and headquarters', 'Retail and showrooms', 'Hospitality spaces'] },
  { icon: Armchair, title: 'Interior Design', img: IMG.p2, pos: '45% 60%', text: 'Layered, considered interiors that continue the architecture: lighting, joinery, finishes and furniture.', points: ['Space planning', 'Lighting and joinery design', 'Furniture and finishes curation'] },
  { icon: Box, title: '3D Architectural Visualization', img: IMG.p2, pos: '70% 40%', text: 'Photorealistic renders and walkthroughs so you can see and approve the design before construction begins.', points: ['Exterior and interior renders', 'Animated walkthroughs', 'Material and lighting studies'] },
  { icon: Hammer, title: 'Renovation & Remodeling', img: IMG.p1, pos: '80% 50%', text: 'Thoughtful updates to existing buildings, improving layout, light and performance while respecting what works.', points: ['Full-home remodeling', 'Extensions and additions', 'Facade refurbishment'] },
];

export const PROCESS = [
  ['Listen', 'We begin with your goals, budget, site and daily routines.'],
  ['Concept', 'Sketches and massing studies explore bold, workable ideas.'],
  ['Develop', 'The chosen concept is refined into plans, materials and details.'],
  ['Visualize', '3D renders let you walk through the design before it is built.'],
  ['Document', 'Precise drawings give contractors everything they need.'],
  ['Deliver', 'We stay involved through construction until handover.'],
];

export const TESTIMONIALS = [
  { q: 'Archora understood our brief within a single meeting. The finished house feels calm, bright and unmistakably ours.', n: 'Sample Client', r: 'Private residence' },
  { q: 'Clear communication, beautiful drawings and a team that cared about every detail on site.', n: 'Sample Client', r: 'Villa development' },
  { q: 'They turned a difficult plot into the most admired building on our street.', n: 'Sample Client', r: 'Commercial project' },
];

export const TEAM = [
  { n: 'Principal Architect', r: 'Founder and Design Director' },
  { n: 'Senior Architect', r: 'Residential and Villas' },
  { n: 'Interior Lead', r: 'Interiors and Furniture' },
  { n: 'Visualization Artist', r: '3D and Animation' },
];
