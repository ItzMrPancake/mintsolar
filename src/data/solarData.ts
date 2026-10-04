import { UtilityProvider, SolarProject, Testimonial, FaqItem } from '../types/solar';

export const COMPANY_INFO = {
  name: 'MINT Solar',
  tagline: 'Leave your property in MINT condition',
  subTagline: 'Clean Energy, Real Savings, Mint Quality',
  phone: '(214) 214-6468',
  altPhone: '(469) 570-6468',
  email: 'info@mintsolar.com',
  address: '2761 N. Hwy 77 Suite 120, Waxahachie, TX 75165',
  headquarters: 'Waxahachie, TX & Lehi, UT',
  hours: 'Monday – Saturday: 8:00 AM – 7:00 PM',
  sisterCompany: 'MINT Exteriors (Owens Corning Preferred Contractor)',
  warranties: {
    powerProduction: '25-30 Year Linear Power Guarantee',
    inverters: '25-Year Inverter & Microinverter Warranty',
    workmanship: '10-Year Workmanship & Roof Penetration Guarantee',
    taxCredit: '30% Federal Investment Tax Credit (ITC)',
  },
  serviceAreas: [
    'Waxahachie',
    'Ellis County',
    'Dallas',
    'Fort Worth',
    'Arlington',
    'Mansfield',
    'Midlothian',
    'Ennis',
    'Grand Prairie',
    'Plano',
    'Frisco',
    'Denton',
    'North & Central Texas'
  ]
};

export const TEXAS_UTILITIES: UtilityProvider[] = [
  { id: 'oncor', name: 'Oncor Electric Delivery (DFW & North Texas)', region: 'DFW / North TX', avgRatePerKwh: 0.165, buybackAvailable: true },
  { id: 'centerpoint', name: 'CenterPoint Energy (Houston & Gulf)', region: 'Houston Metro', avgRatePerKwh: 0.172, buybackAvailable: true },
  { id: 'tnmp', name: 'Texas-New Mexico Power (TNMP)', region: 'Central & West TX', avgRatePerKwh: 0.168, buybackAvailable: true },
  { id: 'aep', name: 'AEP Texas (North & Central)', region: 'Central TX', avgRatePerKwh: 0.158, buybackAvailable: true },
  { id: 'coop', name: 'Electric Cooperative (Hilco, Navarro, etc.)', region: 'Rural & Suburbs', avgRatePerKwh: 0.152, buybackAvailable: true },
];

export const SOLAR_PROJECTS: SolarProject[] = [
  {
    id: 'proj-waxahachie-res',
    title: 'Waxahachie Modern Estate',
    location: 'Waxahachie, TX',
    systemSizeKw: 11.2,
    panelCount: 28,
    batteryInfo: 'Tesla Powerwall 3 (13.5 kWh)',
    annualSavings: 2450,
    category: 'residential',
    image: '/src/assets/images/mint_solar_hero_1791082084283.jpg',
    highlights: ['100% Net-zero electric offset', 'Integrated with new Owens Corning roof', 'Seamless black-on-black panels']
  },
  {
    id: 'proj-ftworth-comm',
    title: 'DFW Logistics Distribution Hub',
    location: 'Fort Worth, TX',
    systemSizeKw: 64.5,
    panelCount: 160,
    batteryInfo: 'Commercial Microgrid Ready',
    annualSavings: 14800,
    category: 'commercial',
    image: '/src/assets/images/commercial_solar_1791082094793.jpg',
    highlights: ['3.4 year estimated payback', 'Section 179 accelerated depreciation', 'Cut peak summer commercial demand charges']
  },
  {
    id: 'proj-midlothian-battery',
    title: 'Midlothian Country Home Outage Shield',
    location: 'Midlothian, TX',
    systemSizeKw: 14.8,
    panelCount: 36,
    batteryInfo: 'Dual Enphase IQ 5P Battery Banks',
    annualSavings: 3120,
    category: 'battery',
    image: '/src/assets/images/battery_storage_1791082103736.jpg',
    highlights: ['Whole-home backup during ERCOT grid freezes', 'Smart load shedding app control', 'Zero roof leaks guaranteed']
  },
  {
    id: 'proj-plano-roof-bundle',
    title: 'Plano Suburb Complete Roof + Solar',
    location: 'Plano, TX',
    systemSizeKw: 9.6,
    panelCount: 24,
    batteryInfo: 'Solar-ready inverter architecture',
    annualSavings: 2180,
    category: 'residential',
    image: '/src/assets/images/roof_solar_install_1791082113665.jpg',
    highlights: ['Single contractor warranty for roof & solar', 'Passed Oncor PTO inspection in 8 days', 'HOA rapid approval under Texas law']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Marcus & Elena Sterling',
    city: 'Waxahachie, TX',
    rating: 5,
    system: '12.4 kW Solar Array + Tesla Powerwall',
    quote: 'MINT Solar lived up to their name in every way. Our yard and driveway were left spotless, not a single stray screw or debris. During the summer heatwave when utility rates surged, our electric bill dropped from $410 to just the $15 grid connection fee. Honest local team!',
    date: 'August 2026',
    verified: true
  },
  {
    id: 'test-2',
    name: 'David R. - Logistics Director',
    city: 'Fort Worth, TX',
    rating: 5,
    system: '48 kW Commercial Rooftop System',
    quote: 'We vetted four commercial solar companies across Dallas-Fort Worth. MINT Solar stood out because of their roofing expertise through MINT Exteriors. They inspected our commercial roof before bolting anything down. The 30% tax credit combined with energy savings was a financial no-brainer.',
    date: 'June 2026',
    verified: true
  },
  {
    id: 'test-3',
    name: 'Brenda Kirkpatrick',
    city: 'Midlothian, TX',
    rating: 5,
    system: '10.8 kW System + Battery Storage',
    quote: 'Our HOA initially gave us pushback, but MINT Solar handled all the paperwork and reminded them of the Texas Solar Rights statute. The install team was polite, punctual, and finished in two days. Having battery backup gives our family total peace of mind.',
    date: 'May 2026',
    verified: true
  },
  {
    id: 'test-4',
    name: 'Travis & Sarah Miller',
    city: 'Mansfield, TX',
    rating: 5,
    system: '9.2 kW Solar System + Bundled Roof Replacement',
    quote: 'Our roof was 17 years old, and other solar companies wanted to slap solar over brittle shingles. MINT Solar replaced our roof with Owens Corning shingles and installed the panels simultaneously. We financed both under one monthly payment that is lower than our old electric bill!',
    date: 'September 2026',
    verified: true
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-hoa',
    category: 'general',
    question: 'Can my Texas HOA prevent me from installing solar panels?',
    answer: 'Under Texas Property Code § 202.010 (the Texas Solar Rights Law), Homeowners Associations cannot ban property owners from installing solar energy systems. While HOAs can designate reasonable aesthetic guidelines (such as panel flushness with rooflines and concealment of wiring), they cannot prohibit installation or force placement that reduces energy generation by more than 10%. MINT Solar manages all HOA paperwork and approvals for you.'
  },
  {
    id: 'faq-freeze',
    category: 'technical',
    question: 'Will my solar panels work during an ERCOT Texas grid blackout or freeze?',
    answer: 'Standard grid-tied solar systems automatically disconnect during power outages to protect utility workers. However, when paired with our battery backup systems (such as Tesla Powerwall or Enphase IQ Battery), your system instantly "islands" within milliseconds. This keeps your lights, HVAC, refrigerator, and critical medical or work devices powered continuously throughout winter freezes or summer brownouts.'
  },
  {
    id: 'faq-roofing',
    category: 'roofing',
    question: 'What happens if my roof needs repair or replacement before solar?',
    answer: 'This is the biggest advantage of choosing MINT Solar! We are a sister company to MINT Exteriors, an Owens Corning Preferred Contractor. Unlike generic solar salespeople who subcontract or ignore roof damage, our licensed roofing experts inspect your decking and shingles first. We can bundle a brand new architectural roof with your solar system, backed by a 10-year leak-free workmanship guarantee.'
  },
  {
    id: 'faq-tax-credit',
    category: 'financial',
    question: 'How does the 30% Federal Solar Investment Tax Credit (ITC) work?',
    answer: 'The federal government offers a 30% tax credit on the total cost of your solar panel system and battery storage installation. For example, on a $25,000 installation, you receive a direct $7,500 dollar-for-dollar reduction on your federal income taxes. If you also replace your roof to support the solar installation, certain roofing costs may qualify. MINT Solar provides full itemized documentation for your tax preparer.'
  },
  {
    id: 'faq-hail',
    category: 'technical',
    question: 'How do solar panels hold up against North Texas hail and high winds?',
    answer: 'All solar panels installed by MINT Solar are Tier-1 tempered glass systems rated for UL 61730 and ASTM standards, tested to withstand 1.5-inch hail traveling at 70+ mph and hurricane-force winds up to 140 mph. In fact, solar panels often act as an armor shield, protecting the underlying roof shingles from hail strikes.'
  },
  {
    id: 'faq-buyback',
    category: 'financial',
    question: 'How do Texas Solar Buyback plans and Net Metering work?',
    answer: 'In the deregulated Texas energy market (served by Oncor, CenterPoint, etc.), you can choose from dozens of Retail Electric Providers (REPs) such as Rhythm, Octopus Energy, TXU, and Chariot that offer solar buyback credits. When your panels generate more electricity than your home consumes during the day, the excess power flows back to the grid and earns credits on your bill.'
  },
  {
    id: 'faq-timeline',
    category: 'general',
    question: 'What is the installation timeline from contract to turning the power on?',
    answer: 'While average solar companies take 8 to 14 weeks, MINT Solar completes most installations within 2 to 4 weeks. Our physical roof installation typically takes just 1 to 2 days. The remaining time is for city permitting and utility Permission to Operate (PTO) meter upgrades, which our local team expedites.'
  }
];
