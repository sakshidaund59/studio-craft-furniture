// Editorial data for STUDIO CRAFT — Luxury Architectural Furniture.
// Note: No invented company awards, certifications, statistics, or real customer reviews.
// Placeholder labels clearly identify sample preview content until verified client data is supplied.

export const BRAND = {
  name: 'STUDIO CRAFT',
  subtitle: 'Architectural Furniture',
  addressPlaceholder: '[Company Showroom & Manufacturing Address, City, State — PIN]',
  phonePlaceholder: '[+91 XXXXX XXXXX]',
  emailPlaceholder: '[sales@yourfurniturecompany.com]',
  hoursPlaceholder: '[Mon – Sat · 10:00 AM – 7:00 PM]',
  mapNote: 'Replace with your verified Google Maps embed URL once showroom location is confirmed.',
};

export const COLLECTIONS = [
  {
    id: 'living',
    title: 'Living Room Furniture',
    tag: '01',
    subtitle: 'Modular sofas, sculptural lounge chairs & architectural coffee tables.',
    image: '/images/hero-living-room.jpg',
    countLabel: 'Signature Series',
  },
  {
    id: 'bedroom',
    title: 'Bedroom Furniture',
    tag: '02',
    subtitle: 'Minimalist walnut bed frames, calm storage & integrated study spaces.',
    image: '/images/bedroom-after.jpg',
    countLabel: 'Quiet Sanctuary',
  },
  {
    id: 'dining',
    title: 'Dining Furniture',
    tag: '03',
    subtitle: 'Gathering tables sculpted in warm walnut and tailored natural linen.',
    image: '/images/conference-table.jpg',
    countLabel: 'Curated Gatherings',
  },
  {
    id: 'office',
    title: 'Office Furniture',
    tag: '04',
    subtitle: 'Executive desks, ergonomic task seating & refined leadership suites.',
    image: '/images/office-chair.jpg',
    countLabel: 'Workspace Design',
  },
  {
    id: 'modular',
    title: 'Modular Furniture',
    tag: '05',
    subtitle: 'Flush sliding wardrobes, acoustic panelling & intelligent storage.',
    image: '/images/modular-wardrobe.jpg',
    countLabel: 'Adaptive Systems',
  },
  {
    id: 'custom',
    title: 'Custom Furniture',
    tag: '06',
    subtitle: 'Made-to-measure commissions tailored to your architecture and finish.',
    image: '/images/executive-desk.jpg',
    countLabel: 'Bespoke Studio',
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'kanso-sofa',
    name: 'Kanso Modular Sofa',
    collection: 'living',
    collectionLabel: 'Living Room',
    description: 'Low-profile architectural sofa pairing a sculpted solid walnut plinth with breathable stone linen cushions.',
    material: 'Kiln-Dried Walnut · Performance Linen',
    finish: 'Natural Matte Oil / Stone Ivory',
    dimensions: 'Customizable modular configurations',
    leadTime: 'Confirmed upon order specification',
    image: '/images/hero-living-room.jpg',
  },
  {
    id: 'solstice-wardrobe',
    name: 'Solstice Sliding Wardrobe',
    collection: 'modular',
    collectionLabel: 'Modular',
    description: 'Full-height sliding wardrobe uniting warm oak veneer grain, soft-close tracks, and frosted ivory glass.',
    material: 'Oak Veneer · Lacquered Glass · Brushed Brass',
    finish: 'Warm Oak / Matte Ivory',
    dimensions: 'Tailored wall-to-wall dimensions',
    leadTime: 'Confirmed upon site measurement',
    image: '/images/modular-wardrobe.jpg',
  },
  {
    id: 'aeromesh-chair',
    name: 'AeroMesh Executive Chair',
    collection: 'office',
    collectionLabel: 'Office',
    description: 'Ergonomic silhouette with sculpted lumbar geometry, breathable tension mesh, and cast aluminum base.',
    material: 'High-Tension Mesh · Brushed Aluminum · Moulded Foam',
    finish: 'Deep Charcoal / Satin Metal',
    dimensions: 'Adjustable ergonomic frame',
    leadTime: 'Single or bulk project orders',
    image: '/images/office-chair.jpg',
  },
  {
    id: 'vertex-table',
    name: 'Vertex Walnut Table',
    collection: 'dining',
    collectionLabel: 'Dining & Boardroom',
    description: 'Solid sculptural slab table engineered with concealed power integration and chamfered architectural edges.',
    material: 'Selected Walnut Veneer · Reinforced Core',
    finish: 'Smoked Satin Walnut',
    dimensions: 'Made to seating count & room scale',
    leadTime: 'Custom production schedule',
    image: '/images/conference-table.jpg',
  },
  {
    id: 'serene-suite',
    name: 'Serene Bed & Study Suite',
    collection: 'bedroom',
    collectionLabel: 'Bedroom',
    description: 'Harmonized minimalist bedroom ensemble designed to maximize daylight and calm storage in modern homes.',
    material: 'Walnut Frame · Engineered Oak Panels',
    finish: 'Matte Walnut / Warm White',
    dimensions: 'Available for custom room layouts',
    leadTime: 'Confirmed upon design approval',
    image: '/images/bedroom-after.jpg',
  },
  {
    id: 'atelier-desk',
    name: 'Atelier Sculpted Desk',
    collection: 'custom',
    collectionLabel: 'Custom',
    description: 'Curved executive desk and acoustic walnut slat composition crafted for calm leadership environments.',
    material: 'Fluted Walnut · Architectural Timber',
    finish: 'Warm Walnut / Subtle Gold Rim',
    dimensions: 'Bespoke architectural fabrication',
    leadTime: 'Made to order',
    image: '/images/executive-desk.jpg',
  },
];

export const CRAFTSMANSHIP_STAGES = [
  {
    number: '01',
    title: 'Material Selection',
    description: 'Careful sourcing and inspection of hardwoods, veneers, engineered boards, upholstery textiles, and architectural hardware before production begins.',
    detail: 'Timber seasoning & grain matching',
  },
  {
    number: '02',
    title: 'Wood Processing',
    description: 'Precision panel sizing, edge conditioning, and structural preparation executed on organized production benches for clean tolerances.',
    detail: 'Dimensional stability & clean joinery',
  },
  {
    number: '03',
    title: 'Precision Manufacturing',
    description: 'CNC-guided cutting and skilled artisan assembly unite modern repeatability with subtle hand-finished architectural curves.',
    detail: 'Hybrid CNC & artisan craft',
  },
  {
    number: '04',
    title: 'Quality Inspection',
    description: 'Multi-point verification of alignment, surface smoothness, hardware motion, and structural balance prior to finishing.',
    detail: 'Stage-wise checklist verification',
  },
  {
    number: '05',
    title: 'Final Finishing',
    description: 'Low-sheen matte oils, protective lacquers, and edge-safe transit packaging designed so every piece arrives showroom-ready.',
    detail: 'Protected dispatch & installation',
  },
];

export const INTERIOR_EXPERIENCES = [
  {
    id: 'living-exp',
    label: 'Modern Living Rooms',
    title: 'Light, Proportion & Effortless Calm',
    description: 'Balanced modular seating, tactile linen textures, and warm walnut accents shaped around natural daylight.',
    image: '/images/hero-living-room.jpg',
  },
  {
    id: 'bedroom-exp',
    label: 'Luxury Bedrooms',
    title: 'Quiet Sanctuaries Built to Measure',
    description: 'Space-intelligent wardrobes, calm timber tones, and clean study nooks tailored to contemporary architecture.',
    image: '/images/bedroom-after.jpg',
    beforeImage: '/images/bedroom-before.jpg',
  },
  {
    id: 'dining-exp',
    label: 'Contemporary Dining & Meeting',
    title: 'Sculptural Tables That Anchor Rooms',
    description: 'Long-span walnut tables crafted for unhurried family dinners and decisive executive conversations.',
    image: '/images/conference-table.jpg',
  },
  {
    id: 'office-exp',
    label: 'Premium Office Interiors',
    title: 'Workspaces That Inspire Focus',
    description: 'Warm architectural panelling paired with ergonomic seating and custom desking built for lasting comfort.',
    image: '/images/executive-desk.jpg',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'quality',
    title: 'Premium Quality',
    description: 'Thoughtful construction standards focused on structural integrity and refined surface finishes.',
  },
  {
    id: 'design',
    title: 'Modern Designs',
    description: 'Timeless minimalist silhouettes free from passing trends, suited for homes and commercial spaces.',
  },
  {
    id: 'custom',
    title: 'Customization',
    description: 'Dimensions, timber tones, and upholstery tailored cleanly to your floor plan and aesthetic.',
  },
  {
    id: 'durable',
    title: 'Durable Materials',
    description: 'Engineered boards, solid hardwood accents, and dependable fittings selected for everyday use.',
  },
  {
    id: 'craft',
    title: 'Skilled Craftsmanship',
    description: 'Combining disciplined modern machinery with experienced furniture-making attention to detail.',
  },
  {
    id: 'support',
    title: 'Customer Support',
    description: 'Guided consultation from initial inquiry through specification, delivery, and after-sales care.',
  },
];

// Clearly marked sample preview testimonials per brief rule #11 & #16
export const SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    quote: '[Sample Preview] The warmth of the walnut finish and the calmness of the minimalist sofa elevated our entire living room while keeping everyday comfort effortless.',
    author: 'Sample Client Name A',
    role: 'Residential Living Room Project · Sample Entry',
    projectImage: '/images/hero-living-room.jpg',
  },
  {
    id: 'sample-2',
    quote: '[Sample Preview] Clear dimensional planning and soft-close sliding joinery turned a compact bedroom into an airy, well-organized sanctuary.',
    author: 'Sample Client Name B',
    role: 'Bespoke Bedroom & Wardrobe · Sample Entry',
    projectImage: '/images/bedroom-after.jpg',
  },
  {
    id: 'sample-3',
    quote: '[Sample Preview] From material selection to final installation, the custom walnut boardroom table brought quiet architectural presence to our workspace.',
    author: 'Sample Client Name C',
    role: 'Corporate Interior Commission · Sample Entry',
    projectImage: '/images/conference-table.jpg',
  },
];
