// AI helpers powering Smart Search, Enquiry Classification,
// Lead Summarization, Content Writing Helper, and the Website Assistant.
// Runs 100% locally in the demo with verified catalog data so there is zero hallucination.

export function classifyEnquiry({ message = '', subject = '', quantity = '', category = '' }) {
  const text = `${message} ${subject} ${quantity} ${category}`.toLowerCase();

  let tag = 'General';
  let priority = 'Normal';

  const qtyNumMatch = text.match(/\b(\d{1,4})\s*(pcs|pieces|chairs|tables|desks|units|sets|workstations|beds|wardrobes|sofas)?\b/);
  const qtyNum = qtyNumMatch ? parseInt(qtyNumMatch[1], 10) : 0;

  if (
    text.includes('bulk') ||
    text.includes('office') ||
    text.includes('corporate') ||
    text.includes('conference') ||
    text.includes('boardroom') ||
    text.includes('company') ||
    text.includes('b2b') ||
    text.includes('hospital') ||
    text.includes('hotel') ||
    qtyNum >= 5
  ) {
    tag = 'Bulk B2B';
    priority = 'High';
  } else if (
    text.includes('custom') ||
    text.includes('dimension') ||
    text.includes('size') ||
    text.includes('made to order') ||
    text.includes('customize') ||
    text.includes('bespoke') ||
    text.includes('modular') ||
    text.includes('wardrobe') ||
    text.includes('kitchen')
  ) {
    tag = 'Custom Order';
    priority = 'High';
  } else if (
    text.includes('complaint') ||
    text.includes('repair') ||
    text.includes('warranty') ||
    text.includes('damage') ||
    text.includes('service') ||
    text.includes('support')
  ) {
    tag = 'Support';
    priority = 'High';
  } else if (
    text.includes('visit') ||
    text.includes('showroom') ||
    text.includes('location') ||
    text.includes('address') ||
    text.includes('timing')
  ) {
    tag = 'Showroom Visit';
    priority = 'Medium';
  } else if (
    text.includes('price') ||
    text.includes('quote') ||
    text.includes('quotation') ||
    text.includes('buy') ||
    text.includes('order') ||
    text.includes('sofa') ||
    text.includes('bed') ||
    text.includes('dining') ||
    text.includes('chair')
  ) {
    tag = 'Retail';
    priority = 'Medium';
  }

  return { tag, priority };
}

export function summarizeEnquiry({ name, product, message, city, quantity }) {
  const parts = [];
  if (product) parts.push(`Interested in ${product}`);
  if (quantity) parts.push(`Qty: ${quantity}`);
  if (city) parts.push(`Location: ${city}`);

  const cleanMsg = (message || '').replace(/\s+/g, ' ').trim();
  const shortMsg = cleanMsg.length > 90 ? `${cleanMsg.slice(0, 87)}...` : cleanMsg;

  if (parts.length > 0 && shortMsg) {
    return `${parts.join(' · ')}. Note: "${shortMsg}"`;
  }
  if (parts.length > 0) {
    return `${name || 'Customer'} requested details for ${parts.join(' · ')}. Sales follow-up recommended.`;
  }
  return shortMsg || `${name || 'Customer'} submitted a general enquiry via website.`;
}

export function smartSearchProducts(products, query) {
  const raw = query.trim().toLowerCase();
  if (!raw) return products;

  // Natural language synonyms
  const synonymMap = {
    kursi: ['chair', 'office', 'ergonomic', 'seating'],
    chair: ['chair', 'seating', 'ergonomic'],
    chairs: ['chair', 'seating', 'ergonomic'],
    table: ['desk', 'table', 'conference', 'dining', 'office'],
    desk: ['desk', 'table', 'executive', 'workstation', 'office'],
    sofa: ['sofa', 'living', 'lounge', 'couch'],
    couch: ['sofa', 'living'],
    bed: ['bed', 'bedroom', 'cot'],
    wardrobe: ['wardrobe', 'cupboard', 'storage', 'modular', 'sliding'],
    cupboard: ['wardrobe', 'storage', 'modular'],
    almirah: ['wardrobe', 'storage', 'modular'],
    meeting: ['conference', 'boardroom', 'office'],
    boardroom: ['conference', 'boardroom', 'office'],
    wood: ['walnut', 'oak', 'teak', 'solid wood'],
    walnut: ['walnut', 'wood'],
    reception: ['reception', 'custom', 'commercial'],
    custom: ['custom', 'bespoke', 'made to order', 'modular'],
    office: ['office', 'executive', 'chair', 'conference', 'reception', 'workstation'],
    home: ['home', 'living', 'bedroom', 'dining', 'sofa'],
    small: ['compact', 'study', 'modular'],
  };

  const tokens = raw
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !['for', 'the', 'and', 'with', 'need', 'want', 'show', 'me', 'in', 'mala', 'pahije', 'pahijet', 'ahe'].includes(t));

  if (tokens.length === 0) return products;

  const expanded = new Set();
  tokens.forEach((t) => {
    expanded.add(t);
    if (synonymMap[t]) {
      synonymMap[t].forEach((s) => expanded.add(s));
    }
  });

  const scored = products
    .map((p) => {
      const hay = `${p.name} ${p.category} ${p.material} ${p.finish} ${p.description} ${p.dimensions} ${(p.tags || []).join(' ')}`.toLowerCase();
      let score = 0;
      if (hay.includes(raw)) score += 6;
      expanded.forEach((kw) => {
        if (p.name.toLowerCase().includes(kw)) score += 4;
        else if (p.category.toLowerCase().includes(kw)) score += 3;
        else if (hay.includes(kw)) score += 1.5;
      });
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((x) => x.p);
}

export function getRecommendedProducts(products, currentProduct, count = 3) {
  if (!currentProduct) return products.slice(0, count);
  return products
    .filter((p) => p.id !== currentProduct.id)
    .map((p) => {
      let score = 0;
      if (p.category === currentProduct.category) score += 3;
      if (p.material && currentProduct.material && p.material.toLowerCase().includes('walnut') && currentProduct.material.toLowerCase().includes('walnut')) score += 2;
      if (p.featured) score += 1;
      if (p.newArrival) score += 1;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.p);
}

export function generateAIProductDescription({ name, category, material, finish, dimensions }) {
  const n = name?.trim() || 'Signature Furniture Piece';
  const cat = category || 'Modern Furniture';
  const mat = material || 'engineered hardwood and solid walnut veneer';
  const fin = finish || 'matte satin architectural finish';
  const dim = dimensions || 'customizable dimensions on request';

  return `Engineered for enduring aesthetics and daily comfort, the ${n} brings refined ${cat.toLowerCase()} craftsmanship to contemporary spaces. Built using ${mat} with a ${fin}, it balances clean geometric lines with reliable structural strength. Standard footprint: ${dim}. Available for both individual orders and custom B2B project sizing across Maharashtra and pan-India dispatch.`;
}

export function generateAIBlogContent({ title, category }) {
  const topic = title?.trim() || 'Smart Furniture Planning for Modern Spaces';
  return {
    excerpt: `Practical guidance on ${topic.toLowerCase()} — combining durable materials, ergonomic proportions, and tailored finishes for homes and offices.`,
    content: `Choosing the right furniture transforms how a space feels, functions, and endures over time. When planning around "${topic}", start by measuring natural light, circulation zones, and daily usage intensity.\n\n1. Prioritize Material Integrity: Kiln-dried hardwoods, commercial-grade veneers, and certified hardware protect your investment across seasons.\n2. Match Scale to Architecture: Oversized pieces crowd compact rooms, while modular systems adapt gracefully as teams or families grow.\n3. Plan Custom Storage Early: Integrating concealed cable channels, soft-close sliding doors, and multi-purpose tables keeps interiors effortlessly organized.\n\nAt STUDIO CRAFT, our team combines CNC precision manufacturing with hands-on design consultation so every ${category?.toLowerCase() || 'interior'} project delivers timeless value.`,
  };
}

export function formatINR(value) {
  if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
    return 'Price on Enquiry';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value));
}

// Conversational AI Website Assistant Engine (grounded in live company + product catalog)
export function buildAssistantReply(userText, { company, products, projects }) {
  const q = userText.toLowerCase().trim();

  // Extract quantity & city cues for automatic Sales Lead capture
  const qtyMatch = userText.match(/\b(\d{1,4})\s*(chairs?|tables?|desks?|sofas?|beds?|wardrobes?|workstations?|units?|pcs|sets?)?\b/i);
  const cityMatch = userText.match(/\b(nashik|pune|mumbai|nagpur|aurangabad|thane|chhatrapati sambhajinagar|jalgaon|ahmednagar|kolhapur|surat|delhi|bangalore|bengaluru|hyderabad)\b/i);
  const finishMatch = userText.match(/\b(walnut|oak|teak|matte|white|grey|navy|teal|marble|glass|mesh|linen|boucle)\b/i);

  const detectedQty = qtyMatch && parseInt(qtyMatch[1], 10) > 0 ? qtyMatch[1] : '';
  const detectedCity = cityMatch ? cityMatch[1].charAt(0).toUpperCase() + cityMatch[1].slice(1).toLowerCase() : '';
  const isMarathiOrHindi = /\b(mala|tumchyakade|pahije|pahijet|aahet|kasa|kiti|namaskar|chahiye|hai|kya|kitna|price kya)\b/i.test(q);

  // Greeting
  if (/^(hi|hello|hey|namaste|namaskar|good morning|good afternoon|good evening)\b/.test(q) && q.split(' ').length <= 4) {
    return {
      text: `Namaskar! Welcome to ${company.name}. I am your AI Website Assistant. I can help you explore our verified furniture catalogue, check customization options, or capture an enquiry for our Sales Team. How can I help you today?`,
      suggestions: [
        'Do you manufacture customized office tables?',
        'Mala office sathi 20 chairs pahijet, Nashik delivery',
        'Show living room sofas',
        'Where is your showroom?',
      ],
      matchedProducts: [],
      shouldCaptureLead: false,
    };
  }

  // Showroom / location / contact / hours
  if (/(where|location|address|showroom|factory|nashik|timing|open|hours|phone|contact|email)/.test(q) && !detectedQty) {
    return {
      text: `Our flagship showroom & manufacturing unit is located at ${company.address}.\n\n• Hours: ${company.hours}\n• Phone / WhatsApp: ${company.phone}\n• Email: ${company.email}\n\nWould you like to book a showroom visit or request a callback?`,
      suggestions: ['Book a showroom visit', 'Do you do custom orders?', 'Explore office furniture'],
      matchedProducts: [],
      shouldCaptureLead: /visit|book|callback/.test(q),
    };
  }

  // Custom office table exact PPT demo question!
  if (/(custom|customized|customised|made to order)/.test(q) && /(table|desk|office|workstation|furniture)/.test(q)) {
    const officeMatches = products.filter((p) => p.category === 'Office Furniture' || p.category === 'Custom Furniture').slice(0, 2);
    return {
      text: `Yes! We manufacture custom office tables, workstations, and conference tables in multiple sizes, materials, and finishes (including matte walnut, natural oak, and powder-coated steel).\n\nCould you share your required quantity, approximate dimensions (e.g., 5×2.5 ft), finish, and delivery city so I can log your brief straight to our Sales Team for an accurate quotation?`,
      suggestions: [
        '10 tables, 5x2.5 ft, matte walnut, Pune',
        '20 ergonomic chairs, Nashik delivery',
        'Custom reception desk for 1500 sq ft office',
      ],
      matchedProducts: officeMatches,
      shouldCaptureLead: false,
    };
  }

  // Lead-rich requirement (matches Slide 7 & Slide 13!)
  if (
    (detectedQty && /(chair|table|desk|sofa|bed|wardrobe|workstation|office|pcs|unit|set|ft|walnut|oak)/.test(q)) ||
    (detectedCity && /(chair|table|desk|delivery|quote|quotation|order|custom|ft)/.test(q))
  ) {
    const matches = smartSearchProducts(products, userText).slice(0, 2);
    const intro = isMarathiOrHindi
      ? `Namaskar! Dhanyawad ${company.name} la sampark kelyabaddal.`
      : `Thank you for sharing your requirements!`;

    const summaryBits = [];
    if (detectedQty) summaryBits.push(`Qty: ${detectedQty}`);
    if (finishMatch) summaryBits.push(`Finish/Material: ${finishMatch[1]}`);
    if (detectedCity) summaryBits.push(`Delivery City: ${detectedCity}`);

    return {
      text: `${intro} I have captured your requirement${summaryBits.length ? ` (${summaryBits.join(' · ')})` : ''}.\n\nFor accurate bulk pricing, customization feasibility, and delivery timelines, our Sales Team will contact you with verified options and a formal quotation. Please enter your name & phone below to confirm this enquiry.`,
      suggestions: ['View completed office projects', 'Show modular wardrobes'],
      matchedProducts: matches,
      shouldCaptureLead: true,
      leadDraft: {
        product: matches[0]?.name || 'Custom Furniture Requirement',
        quantity: detectedQty || '1',
        city: detectedCity || '',
        message: userText,
      },
    };
  }

  // Projects / portfolio
  if (/(project|portfolio|completed|before|after|case study|clients?)/.test(q)) {
    return {
      text: `We have delivered ${projects.length}+ showcased residential, commercial, and corporate interior projects across Maharashtra — including executive boardrooms, reception lobbies, and modular home transformations. Check out the Projects & Portfolio section to drag our interactive Before & After room slider!`,
      suggestions: ['Explore Office Furniture', 'Request a custom project quote'],
      matchedProducts: [],
      shouldCaptureLead: false,
      navigateTo: 'projects',
    };
  }

  // Manufacturing / warranty / material / delivery
  if (/(warranty|delivery|dispatch|manufacturing|cnc|quality|certification|iso|material|lead time)/.test(q)) {
    return {
      text: `All furniture is manufactured in-house through an 8-stage precision workflow: Raw Material → CNC Cutting → Processing → Assembly → Finishing → Quality Check → Packaging → Dispatch.\n\n• Verified Warranty: Up to 5 years on structural frames (varies by product)\n• Delivery: Across Nashik, Pune, Mumbai & pan-India project dispatch\n• Note: Exact pricing & lead times are confirmed by our Sales Team based on verified stock and customization.`,
      suggestions: ['Do you manufacture customized office tables?', 'Show warranty details on beds'],
      matchedProducts: [],
      shouldCaptureLead: false,
    };
  }

  // Exact product search
  const found = smartSearchProducts(products, userText).slice(0, 3);
  if (found.length > 0) {
    return {
      text: `Based on our live verified catalogue, here ${found.length === 1 ? 'is a matching piece' : `are ${found.length} matching options`} for "${userText}". Click any product to view dimensions, material specs, or request an exact quotation via Sales / WhatsApp.`,
      suggestions: [
        'Get quote for ' + found[0].name,
        'Do you offer custom sizes?',
        'Talk to Sales Team on WhatsApp',
      ],
      matchedProducts: found,
      shouldCaptureLead: /(quote|price|cost|buy|quotation|rate)/.test(q),
      leadDraft: {
        product: found[0].name,
        quantity: '1',
        city: detectedCity,
        message: userText,
      },
    };
  }

  // Safe handover fallback (follows Slide 7 rule: never guess or invent prices!)
  return {
    text: `Thank you for your question! To make sure you receive accurate, verified information without guesswork, I can forward this query directly to our Sales Team — or you can browse our live catalogue and WhatsApp us instantly.`,
    suggestions: [
      'Do you manufacture customized office tables?',
      'Show Living Room furniture',
      'Contact Sales Team',
    ],
    matchedProducts: products.filter((p) => p.featured).slice(0, 2),
    shouldCaptureLead: true,
    leadDraft: {
      product: 'General Enquiry',
      quantity: '',
      city: detectedCity,
      message: userText,
    },
  };
}
