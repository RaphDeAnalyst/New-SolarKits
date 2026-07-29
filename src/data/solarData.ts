import { SolarBundle, ProblemEntryPoint, DispatchLog, FAQItem, ParkLocation } from '../types';

export const SOLAR_BUNDLES: SolarBundle[] = [
  {
    id: 'personal-emergency-300w',
    name: 'Personal & Room Power Station (350W - 500W)',
    badge: 'ENTRY / ROOM BACKUP',
    tier: 'personal',
    capacity: '350W Solar Array / 500VA Power Kit',
    targetUser: 'Single room, bed space, self-contained apartment, or remote laptop setup.',
    idealFor: [
      'Laptops, Workstations & WiFi Routers',
      'LED Lighting (3-5 bulbs)',
      'Stand Fan / DC Cooling Fan',
      'Phones, Powerbanks & Small Gadgets'
    ],
    startingPrice: 380000,
    maxPrice: 490000,
    whatsIncluded: [
      '1× 350W Grade-A Mono Solar Panel',
      '1× 600VA Pure Sine Wave Mini Inverter',
      '1× 100Ah 12V Deep Cycle Gel / Tubular Battery',
      '1× 30A PWM Smart Solar Charge Controller',
      '1× DC Inline Fuse Set & Battery Terminal Clamps'
    ],
    whatsNotIncluded: [
      'Cabling beyond standard 10m length (priced separately on WhatsApp)',
      'Roof mounting brackets or metal rack fabrication',
      'Wall sockets and house rewiring'
    ],
    configGroups: [
      {
        id: 'panel-choice',
        label: 'Panel Wattage Upgrade',
        defaultOptionId: 'panel-350w',
        options: [
          { id: 'panel-350w', name: '1× 350W Mono Panel (Standard)' },
          { id: 'panel-550w', name: '1× 550W Tier-1 Mono Panel (+₦55,000)' }
        ]
      },
      {
        id: 'battery-choice',
        label: 'Battery Chemistry',
        defaultOptionId: 'battery-100ah-gel',
        options: [
          { id: 'battery-100ah-gel', name: '100Ah Deep Cycle Gel' },
          { id: 'battery-150ah-tubular', name: '150Ah Tall Tubular Battery (+₦75,000)' }
        ]
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548337138-e87d889cc369?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592833159155-c62df135c88e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558441719-670b357021bc?q=80&w=1200&auto=format&fit=crop'
    ],
    verifiedDispatchVideoUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=800&auto=format&fit=crop',
    dispatchCount: 312,
    popular: false
  },
  {
    id: 'home-essentials-1-2kw',
    name: 'Home Essentials Bundle (1.5kVA / 1.2kW System)',
    badge: 'MOST POPULAR FOR APARTMENTS',
    tier: 'home',
    capacity: '1.5kVA Inverter / 1.1kW Solar Panels',
    targetUser: '1 to 2 bedroom flat seeking uninterrupted 24/7 power for electronics and fans.',
    idealFor: [
      '55" to 65" Smart TV & Decoder',
      'Standing Fans (2-3) & All LED Lighting',
      'Refrigerators (Inverter Technology models up to 200L)',
      'Laptops, Fiber Modems, Soundbars & Phones'
    ],
    startingPrice: 890000,
    maxPrice: 1250000,
    whatsIncluded: [
      '2× 550W Tier-1 Mono Solar Panels (1100W Total)',
      '1× 1.5kVA / 12V Pure Sine Wave Smart Inverter',
      '1× 220Ah / 12V Tall Tubular Heavy-Duty Battery',
      '1× 60A MPPT Solar Charge Controller',
      '1× AC/DC Breaker Safety Distribution Box'
    ],
    whatsNotIncluded: [
      'Cabling beyond standard 15m run (priced based on install distance via WhatsApp)',
      'Changeover switch & installation labor fee',
      'Heavy non-inverter freezer or AC units'
    ],
    configGroups: [
      {
        id: 'panel-wattage',
        label: 'Solar Panel Spec',
        defaultOptionId: 'panel-550w-mono',
        options: [
          { id: 'panel-550w-mono', name: '2× 550W Tier-1 Mono Panels (1100W)' },
          { id: 'panel-600w-mono', name: '2× 600W High Efficiency Mono Panels (+₦35,000)' }
        ]
      },
      {
        id: 'battery-tech',
        label: 'Battery Configuration',
        defaultOptionId: 'battery-220ah-tubular',
        options: [
          { id: 'battery-220ah-tubular', name: '1× 220Ah / 12V Heavy-Duty Tubular (Standard)' },
          { id: 'battery-lithium-2.5kwh', name: '1× 2.56kWh / 12V LiFePO4 Lithium Wall-Mount (+₦480,000)' }
        ]
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=1200&auto=format&fit=crop'
    ],
    verifiedDispatchVideoUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=800&auto=format&fit=crop',
    dispatchCount: 645,
    popular: true
  },
  {
    id: 'battery-system-2-tubular',
    name: '2-Battery Tubular System (2kVA / 24V Hub)',
    badge: 'HIGH STORAGE RELIABILITY',
    tier: 'battery',
    capacity: '2kVA Pure Sine Wave / 24V Dual-Battery Rig',
    targetUser: 'Homeowners & shop owners needing long night backup and heavy surge support.',
    idealFor: [
      'Deep Freezers (Inverter Type) & Refrigerators',
      'Multiple TVs, Fans, Workstations & POS Terminals',
      'Water Pumping Machine (Small 0.5HP Inverter Pump)',
      'Security Cameras & Continuous Lighting'
    ],
    startingPrice: 1450000,
    maxPrice: 1850000,
    whatsIncluded: [
      '2× 220Ah / 12V Heavy Duty Tall Tubular Batteries (24V Bank)',
      '1× 2kVA / 24V Pure Sine Wave High-Surge Inverter',
      '1× 60A MPPT High-Efficiency Charge Controller',
      '1× AC/DC Dual Breaker Distribution & Surge Protector Box',
      '2× 550W Tier-1 Mono Solar Panels'
    ],
    whatsNotIncluded: [
      'Cabling priced separately based on install distance (confirmed on WhatsApp)',
      'Metal battery rack or protective casing',
      'On-site roof mounting & technician labor'
    ],
    configGroups: [
      {
        id: 'panel-capacity',
        label: 'Solar Array Capacity',
        defaultOptionId: '2-panels-550w',
        options: [
          { id: '2-panels-550w', name: '2× 550W Panels (1100W Total)' },
          { id: '4-panels-550w', name: '4× 550W Panels (2200W Maximum Solar Input) (+₦220,000)' }
        ]
      },
      {
        id: 'battery-brand',
        label: 'Tubular Battery Series',
        defaultOptionId: 'eastman-220ah',
        options: [
          { id: 'eastman-220ah', name: '2× Eastman / Luminous 220Ah Tall Tubular' },
          { id: 'felicity-lithium-5kwh', name: 'Upgrade to 1× 5kWh LiFePO4 Lithium Battery (+₦850,000)' }
        ]
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1542336391-ae2936d8eff4?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542336391-ae2936d8eff4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558441719-670b357021bc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548337138-e87d889cc369?q=80&w=1200&auto=format&fit=crop'
    ],
    verifiedDispatchVideoUrl: 'https://images.unsplash.com/photo-1542336391-ae2936d8eff4?q=80&w=800&auto=format&fit=crop',
    dispatchCount: 420,
    popular: true
  },
  {
    id: 'full-home-3.6kw',
    name: 'Full Home Solar Power System (3.6kW / 24V-48V)',
    badge: '3-BEDROOM FULL BACKUP',
    tier: 'home',
    capacity: '3.6kVA Hybrid Inverter / 2.2kW Solar Array',
    targetUser: 'Entire 3-4 bedroom duplex or apartment with multiple fridges, TVs, and lighting.',
    idealFor: [
      'All Household Refrigerators & Deep Freezers',
      'Inverter Air Conditioner (1HP Inverter AC during sunlight peak)',
      'Pumping Machine (0.5HP - 1HP)',
      '4-5 Bedrooms, TVs, Laptops & Washing Machine'
    ],
    startingPrice: 2200000,
    maxPrice: 2950000,
    whatsIncluded: [
      '4× 550W Tier-1 Mono Solar Panels (2200W Total)',
      '1× 3.6kVA / 24V Pure Sine Wave Hybrid Solar Inverter',
      '2× 220Ah Tall Tubular Batteries OR 1× 4.8kWh Lithium Battery',
      '1× Integrated MPPT Solar Controller & AC Transfer Switch',
      '1× Industrial AC/DC Breaker & Lightning Surge Protection Box'
    ],
    whatsNotIncluded: [
      'Heavy solar panel mounting rails & high-rise roof scaffolding',
      'Extended DC cable runs over 25 meters (quoted on WhatsApp)',
      'Non-inverter 2HP Air Conditioners'
    ],
    configGroups: [
      {
        id: 'storage-choice',
        label: 'Energy Storage Tech',
        defaultOptionId: 'tubular-24v',
        options: [
          { id: 'tubular-24v', name: '2× 220Ah Tall Tubular Battery Array' },
          { id: 'lithium-5kwh-wall', name: '1× 5.12kWh LiFePO4 Wall-Mounted Lithium Bank (+₦920,000)' }
        ]
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548337138-e87d889cc369?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592833159155-c62df135c88e?q=80&w=1200&auto=format&fit=crop'
    ],
    verifiedDispatchVideoUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop',
    dispatchCount: 288,
    popular: false
  },
  {
    id: 'business-heavy-7-10kw',
    name: 'Business & Commercial Power Hub (7.6kW - 10kW)',
    badge: 'HEAVY COMMERCIAL / SHOP',
    tier: 'business',
    capacity: '7.6kW to 10kW Hybrid Solar & Lithium Matrix',
    targetUser: 'Shops, plazas, cold rooms, medical labs, supermarket equipment, and office buildings.',
    idealFor: [
      'Multiple Air Conditioners (1.5HP - 2HP Inverter ACs)',
      'Heavy Commercial Printing Equipment & Computers',
      'Commercial Refrigeration, Ice Block Makers & Freezers',
      'Full Office Operations & Water Pumps'
    ],
    startingPrice: 5800000,
    maxPrice: 8500000,
    whatsIncluded: [
      '8× to 12× 550W Tier-1 Mono Solar Panels (4.4kW - 6.6kW Array)',
      '1× 8kVA to 10kVA / 48V Pure Sine Wave Commercial Hybrid Inverter',
      '1× 10kWh to 15kWh High-Capacity LiFePO4 Lithium Battery Rack',
      '1× Dual-MPPT High Voltage Charge Controller Hub',
      '1× Commercial Grade Breaker, ATS Auto-Transfer & Surge Array'
    ],
    whatsNotIncluded: [
      'Cabling runs beyond standard package (custom quoted per site)',
      'Steel mounting structure / ground frame engineering',
      'State municipal electrical permits'
    ],
    configGroups: [
      {
        id: 'inverter-rating',
        label: 'Inverter Capacity',
        defaultOptionId: 'inverter-8kva',
        options: [
          { id: 'inverter-8kva', name: '8kVA / 48V Industrial Hybrid' },
          { id: 'inverter-10kva', name: '10kVA / 48V Commercial Heavy Duty (+₦750,000)' }
        ]
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop'
    ],
    verifiedDispatchVideoUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=800&auto=format&fit=crop',
    dispatchCount: 115,
    popular: false
  },
  {
    id: 'custom-configuration-quote',
    name: 'Custom Engineered Solar Solution',
    badge: 'TAILORED QUOTE',
    tier: 'custom',
    capacity: 'Custom Sized (15kW+, Tri-phase, Cold Storage, Factory)',
    targetUser: 'Non-standard setups, heavy industrial machinery, or specialized agricultural systems.',
    idealFor: [
      'Tri-Phase (3-Phase) Industrial Machines',
      'Solar Powered Boreholes & Irrigation Systems',
      'Petrol Station Pumps & Billboard Lighting',
      'Custom Multi-Building Microgrids'
    ],
    startingPrice: 0,
    maxPrice: 0,
    whatsIncluded: [
      'Custom load assessment by Alaba Senior Engineers',
      'Direct WhatsApp consultation & bench test planning',
      'Component breakdown (Inverters, Lithium, Solar Arrays)',
      'Pre-dispatch video verification of every custom module'
    ],
    whatsNotIncluded: [
      'Fixed pricing (Priced dynamically based on exact appliances)'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542336391-ae2936d8eff4?q=80&w=1200&auto=format&fit=crop'
    ],
    verifiedDispatchVideoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    dispatchCount: 180,
    popular: false
  }
];

export const PROBLEM_ENTRY_POINTS: ProblemEntryPoint[] = [
  {
    id: 'backup-room',
    title: 'I need backup for my room',
    subtitle: 'Keep my laptop, phone, WiFi router, lights, and fan running through every power outage.',
    iconName: 'Smartphone',
    recommendedBundleId: 'personal-emergency-300w',
    typicalLoad: ['Laptop', 'WiFi Router', 'Standing Fan', '4 LED Bulbs', 'Phones'],
    estimatedCostRange: '₦380,000 – ₦490,000'
  },
  {
    id: 'power-flat',
    title: 'I need power for my house',
    subtitle: 'Run my TV, decoder, fridge, fans, and lighting smoothly without hearing generator noise.',
    iconName: 'Home',
    recommendedBundleId: 'home-essentials-1-2kw',
    typicalLoad: ['Smart TV', 'Inverter Fridge', '3 Fans', 'Full Lighting', 'Laptops'],
    estimatedCostRange: '₦890,000 – ₦1,250,000'
  },
  {
    id: 'power-shop',
    title: 'I need power for my shop',
    subtitle: 'Protect my POS, freezer, lighting, and customer displays from revenue-killing blackouts.',
    iconName: 'ShoppingBag',
    recommendedBundleId: 'battery-system-2-tubular',
    typicalLoad: ['POS Machine', 'Deep Freezer', 'Display Lights', 'CCTV', 'Fans'],
    estimatedCostRange: '₦1,450,000 – ₦1,850,000'
  },
  {
    id: 'power-business',
    title: 'I need power for my business',
    subtitle: 'Power full office workstations, multiple inverter air conditioners, and servers 24/7.',
    iconName: 'Building2',
    recommendedBundleId: 'business-heavy-7-10kw',
    typicalLoad: ['Inverter ACs', 'Multiple Computers', 'Freezers', 'Printer', 'Pumping Machine'],
    estimatedCostRange: '₦5,800,000 – ₦8,500,000'
  },
  {
    id: 'power-custom',
    title: 'I need a custom installation',
    subtitle: 'Have specific high-power appliances or a non-standard roof setup? Speak directly with our engineer.',
    iconName: 'Wrench',
    recommendedBundleId: 'custom-configuration-quote',
    typicalLoad: ['3-Phase Loads', 'Boreholes', 'Plaza Systems', 'Cold Storage'],
    estimatedCostRange: 'Custom WhatsApp Quote'
  }
];

export const DISPATCH_LOGS: DispatchLog[] = [
  {
    id: 'disp-101',
    destinationState: 'Enugu State',
    destinationPark: 'Holy Ghost Park, Enugu',
    bundleName: 'Home Essentials Bundle (1.5kVA)',
    dispatchDate: 'Today, 09:30 AM',
    status: 'Dispatched',
    videoThumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=600&auto=format&fit=crop',
    customerNote: 'Video recorded testing 1.1kW panel VOC output & inverter sine wave before loading onto Peace Mass Transit bus.'
  },
  {
    id: 'disp-102',
    destinationState: 'Kano State',
    destinationPark: 'Sabon Gari Motor Park, Kano',
    bundleName: '2-Battery Tubular System (2kVA)',
    dispatchDate: 'Yesterday, 04:15 PM',
    status: 'Arrived at Park',
    videoThumbnail: 'https://images.unsplash.com/photo-1542336391-ae2936d8eff4?q=80&w=600&auto=format&fit=crop',
    customerNote: 'Customer inspected 2x Eastman 220Ah tubular batteries at park. Payment verified by park dispatch agent.'
  },
  {
    id: 'disp-103',
    destinationState: 'Abuja (FCT)',
    destinationPark: 'Utako Motor Park, Abuja',
    bundleName: 'Full Home Solar Power System (3.6kW)',
    dispatchDate: '2 Days Ago',
    status: 'Verified & Paid',
    videoThumbnail: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=600&auto=format&fit=crop',
    customerNote: '3.6kVA Hybrid inverter & 5.12kWh Lithium battery pack video tested under 2.5kW resistive load before dispatch.'
  },
  {
    id: 'disp-104',
    destinationState: 'Rivers State',
    destinationPark: 'Waterlines Park, Port Harcourt',
    bundleName: 'Business & Commercial Power Hub (8kVA)',
    dispatchDate: '3 Days Ago',
    status: 'Verified & Paid',
    videoThumbnail: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=600&auto=format&fit=crop',
    customerNote: 'Commercial shop array tested with dual MPPT controllers. Shipped safely via ABC Transport.'
  },
  {
    id: 'disp-105',
    destinationState: 'Oyo State',
    destinationPark: 'Iwo Road Park, Ibadan',
    bundleName: 'Personal & Room Power Station',
    dispatchDate: 'Today, 11:05 AM',
    status: 'Testing on Bench',
    videoThumbnail: 'https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=600&auto=format&fit=crop',
    customerNote: 'Testing 350W panel voltage & 100Ah battery discharge parameters on bench at Alaba hub.'
  }
];

export const PARK_LOCATIONS: ParkLocation[] = [
  { state: 'Lagos', city: 'Ikeja / Ojota / Berger', parkName: 'Ikeja / Ojota Logistics Hub', transitHours: 'Same Day (2–4 hrs)', deliveryFeeEstimate: '₦8,000 – ₦15,000' },
  { state: 'Abuja (FCT)', city: 'Utako', parkName: 'Utako Central Motor Park', transitHours: '24–36 Hours', deliveryFeeEstimate: '₦20,000 – ₦35,000' },
  { state: 'Rivers', city: 'Port Harcourt', parkName: 'Waterlines / Mile 3 Park', transitHours: '24–36 Hours', deliveryFeeEstimate: '₦22,000 – ₦38,000' },
  { state: 'Enugu', city: 'Enugu Urban', parkName: 'Holy Ghost Central Park', transitHours: '18–24 Hours', deliveryFeeEstimate: '₦18,000 – ₦30,000' },
  { state: 'Kano', city: 'Kano Municipal', parkName: 'Sabon Gari Central Park', transitHours: '36–48 Hours', deliveryFeeEstimate: '₦25,000 – ₦45,000' },
  { state: 'Anambra', city: 'Onitsha', parkName: 'Upper Iweka Park', transitHours: '12–18 Hours', deliveryFeeEstimate: '₦15,000 – ₦28,000' },
  { state: 'Oyo', city: 'Ibadan', parkName: 'Iwo Road Transport Hub', transitHours: '6–12 Hours', deliveryFeeEstimate: '₦12,000 – ₦20,000' },
  { state: 'Edo', city: 'Benin City', parkName: 'Uselu / Ramat Park', transitHours: '12–18 Hours', deliveryFeeEstimate: '₦15,000 – ₦25,000' },
  { state: 'Cross River', city: 'Calabar', parkName: 'Etim Edem Park', transitHours: '36–48 Hours', deliveryFeeEstimate: '₦25,000 – ₦40,000' },
  { state: 'Delta', city: 'Warri / Asaba', parkName: 'Effurun / Asaba Central Park', transitHours: '18–24 Hours', deliveryFeeEstimate: '₦18,000 – ₦32,000' }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'payment',
    question: 'How does Payment on Delivery (POD) work at motor parks?',
    answer: 'We test your equipment live at our Alaba International Market hub, record a video showing multimeter voltage, wave frequency, and item serial numbers, and send the video to your WhatsApp before dispatch. The goods are waybilled via a verified transport company (like Peace Mass, GUO, ABC, or GIG) marked "Pay on Delivery". When the truck arrives at your city\'s park, the park agent calls you. You come to the park, inspect the sealed equipment against the video sent, and pay the park agent directly before taking your item home.'
  },
  {
    id: 'faq-2',
    category: 'testing',
    question: 'How do I know the equipment isn\'t refurbished or fake?',
    answer: 'Every item sent from SolarKit undergoes bench testing before packing. We send you a timestamped video clip showing the exact serial number on the inverter/panels/batteries, along with a digital meter readout testing Voc (open circuit voltage), Isc (short circuit current), and inverter output sine wave. You match these exact serial numbers when inspecting at the motor park.'
  },
  {
    id: 'faq-3',
    category: 'delivery',
    question: 'Which states in Nigeria do you deliver to?',
    answer: 'We deliver nationwide across all 36 Nigerian states and FCT Abuja through established interstate motor park logistics networks (e.g., Utako Park in Abuja, Holy Ghost in Enugu, Upper Iweka in Onitsha, Sabon Gari in Kano, Waterlines in PH).'
  },
  {
    id: 'faq-4',
    category: 'warranty',
    question: 'What is the warranty policy on inverters, panels, and batteries?',
    answer: 'Solar panels come with a 10 to 25-year manufacturer performance warranty. Inverters carry a 12 to 24-month repair/replacement warranty against factory defects. Tubular and lithium batteries carry 12 to 36 months direct replacement warranties depending on brand (Eastman, Luminous, Felicity, Must). Warranty terms are detailed in writing on your sales invoice sent on WhatsApp.'
  },
  {
    id: 'faq-5',
    category: 'technical',
    question: 'Why are solar cables and installation priced separately?',
    answer: 'Solar cable lengths depend entirely on the physical distance between your roof and your battery/inverter room. A 1-story flat might need 12 meters of 6mm² solar DC cable, while a duplex might need 35 meters. Rather than charging everyone an inflated average cable price, we calculate your exact distance on WhatsApp so you only pay for what you actually use.'
  },
  {
    id: 'faq-6',
    category: 'technical',
    question: 'Tubular vs. Lithium Batteries: Which one should I choose for my house?',
    answer: 'Tubular batteries (e.g. 220Ah) are lower initial cost, extremely durable in high ambient heat, and ideal for standard daily heavy backup. Lithium batteries (LiFePO4) cost more upfront but last 8-10+ years (vs 3-5 years for tubular), charge 3x faster from solar, take up 70% less space, and can be discharged to 90% without degrading.'
  }
];

export const MARKETPLACE_COMPARISON = [
  {
    feature: 'Pre-Dispatch Testing',
    solarkit: '100% Bench tested with multimeter, digital load, and sine wave check',
    others: 'Box shipped directly off shelf without unboxing or testing'
  },
  {
    feature: 'Video Verification',
    solarkit: 'HD Video of your exact serial numbers & testing sent to WhatsApp before shipping',
    others: 'Generic stock photo or no video confirmation'
  },
  {
    feature: 'Payment Model',
    solarkit: 'Pay on Delivery at verified motor park hub after physical inspection',
    others: '100% upfront bank transfer required before dispatch'
  },
  {
    feature: 'Item Authenticity',
    solarkit: 'Direct Alaba Int’l authorized Tier-1 distributor specs with verified copper windings',
    others: 'Risk of re-badged aluminum wind inverters or downgraded panel watts'
  },
  {
    feature: 'Post-Delivery Technical Support',
    solarkit: 'Dedicated engineer video call support for your local electrician during install',
    others: 'Phone switched off or "Contact manufacturer" response'
  }
];
