import { ServiceItem, StepItem, StatItem, BlogPost, ProjectItem } from './types';

// Image paths matching our beautifully generated assets
export const IMAGES = {
  hero: '/src/assets/images/hvac_hero_1779252005694.png',
  commercial: '/src/assets/images/hvac_commercial_1779252021893.png',
  industrial: '/src/assets/images/hvac_industrial_1779252040181.png',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'commercial',
    title: 'HVAC Solutions for Commercial Sectors',
    subtitle: 'Comfort-Driven. Efficiency-Focused.',
    description: 'We deliver custom climate systems designed to maximize workplace comfort, ensure optimal indoor air quality (IAQ), and significantly reduce your commercial building operations costs.',
    bullets: [
      'Multi-zone variable refrigerant flow (VRF) systems',
      'Advanced smart commercial automation integrations',
      'Custom preventative HVAC/R maintenance plans',
      'High-durability rooftops, packaged units & split installations'
    ],
    icon: 'Building2'
  },
  {
    id: 'industrial',
    title: 'HVAC Solutions for Industrial Sectors',
    subtitle: 'Precision Control. Industrial Performance.',
    description: 'Our industrial team excels at building environmental control systems designed for strict thermal tolerances, heavy ventilation, complex cleanrooms, and chemical processes.',
    bullets: [
      'Extreme tolerance precision process chillers & boilers',
      'High-velocity exhaust & particulate filtration networks',
      'Cleanroom environmental systems (positive/negative pressure)',
      'Heavy-duty industrial make-up air (MUA) ventilators'
    ],
    icon: 'Factory'
  }
];

export const SERVICES_DROPDOWN_ITEMS = [
  { id: 'heating', name: 'Commercial Heating Systems', desc: 'Boilers, premium furnaces, and heat pump infrastructure.' },
  { id: 'cooling', name: 'Industrial Chiller & Colling', desc: 'Large scale water/air-cooled chillers, cooling towers.' },
  { id: 'ventilation', name: 'Advanced IAQ & Ventilation', desc: 'HEPA filtration, energy recovery ventilators (ERVs).' },
  { id: 'refrigeration', name: 'Commercial Refrigeration', desc: 'Walk-in coolers, freezers, and industrial refrigeration lines.' },
];

export const SECTORS_DROPDOWN_ITEMS = [
  { id: 'healthcare', name: 'Healthcare & Pharmacies', desc: 'Strict negative/positive pressure rooms & extreme filtration.' },
  { id: 'education', name: 'Schools & Educational Facilities', desc: 'Optimized acoustics, ventilation rates, and carbon efficiency.' },
  { id: 'manufacturing', name: 'Industrial Plants & Warehouses', desc: 'Process heating/cooling, heavy gas exhausts, climate arrays.' },
  { id: 'retail', name: 'Retail, Hotels & Office Towers', desc: 'Flexible tenant conditioning, zoned comfort, high aesthetics.' }
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: 1,
    title: 'Consultation',
    description: 'We analyze your architecture, operational loads, and energy profiles to formulate an optimal climate matrix.'
  },
  {
    number: 2,
    title: 'Agreement',
    description: 'Receive transparent engineering proposals, custom ROI models, and fixed scope schedules aligned with your budgets.'
  },
  {
    number: 3,
    title: 'Execution',
    description: 'Certified thermal engineers deploy, calibrate, and program systems with minimal disruptions to active operations.'
  },
  {
    number: 4,
    title: 'Quality Check',
    description: 'We conduct full commissioning, verify fluid flows, audit electrical balances, and deliver complete operational manuals.'
  }
];

export const STATS: StatItem[] = [
  {
    value: '850+',
    label: 'Projects Completed',
    sublabel: 'Across British Columbia'
  },
  {
    value: '100%',
    label: 'Customer Satisfaction',
    sublabel: 'Rated 4.9/5 stars'
  },
  {
    value: '25+',
    label: 'Years of Experience',
    sublabel: 'Serving Western Canada since 1999'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog1',
    category: 'Energy Savings',
    title: 'A GMs Guide to VRF Upgrades: Saving 40% on Operating Audits',
    excerpt: 'Variable Refrigerant Flow (VRF) technology is transforming HVAC efficiencies in British Columbia. Explore key layout strategies to cut energy footprints by up to 40%.',
    date: 'May 12, 2026',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600',
    readTime: '5 min read'
  },
  {
    id: 'blog2',
    category: 'Maintenance',
    title: 'The Hidden Risks of Poor Industrial Air Filtration',
    excerpt: 'Particulate build-ups in heavy manufacturing don’t just affect air quality; they degrade motor lifespans. Learn how regular preventive cycles save thousands.',
    date: 'April 28, 2026',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600',
    readTime: '4 min read'
  },
  {
    id: 'blog3',
    category: 'Regulatory Compliance',
    title: 'Understanding BC Energy Step Code Requirements',
    excerpt: 'Navigating local building mandates doesn’t have to be complex. Here is your roadmap to HVAC regulations compliance for all office modifications in Kelowna and Okanagan.',
    date: 'March 15, 2026',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    readTime: '6 min read'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj1',
    title: 'Kelowna Technology Hub',
    sector: 'Commercial',
    location: 'Kelowna, BC',
    stats: 'Multi-Zone Comfort System for 85,000 sq ft Office Complex',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'proj2',
    title: 'Okanagan Cold Storage & Distribution',
    sector: 'Industrial',
    location: 'Lake Country, BC',
    stats: 'Precision Sub-Zero Refrigeration and High-Velocity MUA Units',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'proj3',
    title: 'Westside Healthcare Center',
    sector: 'Specialty',
    location: 'Kelowna, BC',
    stats: 'Complex HEPA-14 & Negative Pressure Quarantine HVAC Setup',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'proj4',
    title: 'Lake Country Winery Processing Facility',
    sector: 'Industrial',
    location: 'Lake Country, BC',
    stats: 'Relative Humidity Control & Glycol Piping Retrofit Project',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
  }
];

export const FAQS = [
  {
    question: 'Do you offer emergency HVAC repair or same-day diagnostics?',
    answer: 'Yes! We prioritize unexpected downtime for commercial properties and industrial facilities. While our standard office hours are Monday to Friday (8 AM - 5 PM), our contract maintenance accounts include 24/7/365 priority dispatcher routing.'
  },
  {
    question: 'How does the BC Energy Step Code impact commercial upgrades?',
    answer: 'The Step Code mandates specific performance structures for modern commercial builds. We provide complete administrative energy reports, and design equipment (high-COP electric heat pumps, energy-recovery ventilators) that directly comply or exceed these requirements, often qualifying you for generous FortisBC rebates!'
  },
  {
    question: 'What is the standard lifespan of a commercial rooftop HVAC package?',
    answer: 'Generally, a well-commissioned commercial system lasts 15 to 20 years. However, severe Okanagan temperature extremes can shorten this to 12 years if not supported by scheduled filter, belt, and pressure calibrations twice a year.'
  },
  {
    question: 'Can you work with complex, legacy variable volume air handlers?',
    answer: 'Absolutely. Our senior Journeyman mechanics are trained in legacy pneumatic, analog electronic, and modern Direct Digital Controls (DDC). We operate on all major manufacturers including Trane, Carrier, Lennox, Daikin, and Lennox.'
  }
];
