export type PageId = 'home' | 'services' | 'about' | 'cms';

export type ProjectCategory =
  | 'Solar Systems'
  | 'Inverter & Battery'
  | 'Wind & Hybrid'
  | 'Energy Audit';

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export type PropertyType = 'Home / Residential' | 'Office / Commercial' | 'Business / Industrial';

export type ConsultationServiceType =
  | 'Solar Installation Site Inspection'
  | 'Energy Audit'
  | 'Inverter & Battery Upgrade'
  | 'Wind & Hybrid Assessment'
  | 'Maintenance & Repair';

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  capacity: string;
  year: string;
  clientType: string;
  summary: string;
  outcome: string;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
}

export interface CalculatorEstimate {
  monthlySpendNaira: number;
  propertyType: PropertyType;
  backupHours: number;
  systemSizeKw: number;
  inverterKva: number;
  batteryKwh: number;
  estimatedMonthlySavings: number;
  estimatedAnnualSavings: number;
  estimatedSystemCost: number;
  paybackYears: number;
  co2SavedKgPerYear: number;
}

export interface ConsultationBooking {
  id: string;
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  serviceType: ConsultationServiceType;
  propertyType: PropertyType;
  area: string;
  streetAddress: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
  estimateSummary?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  tier: 'residential' | 'commercial' | 'maintenance';
  subtitle: string;
  priceLabel: string;
  priceNote: string;
  capacity: string;
  idealFor: string;
  features: string[];
  highlighted?: boolean;
  bookingService: ConsultationServiceType;
  bookingProperty: PropertyType;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  location: string;
  systemInstalled: string;
  quote: string;
  outcome: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  initials: string;
}

export const COMPANY_INFO = {
  name: 'Beautiful Gate Solar',
  phoneDisplay: '+234 706 071 1738',
  phoneHref: 'tel:+2347060711738',
  email: 'beatricekc1@gmail.com',
  emailHref: 'mailto:beatricekc1@gmail.com',
  address: '24 Muyideen Agbako, Eleshin, Ikorodu, Lagos state, Nigeria',
  shortAddress: '24 Muyideen Agbako, Eleshin, Ikorodu, Lagos',
  hoursWeekday: 'Mon – Fri: 8:00 AM – 6:00 PM',
  hoursSaturday: 'Sat: 9:00 AM – 4:00 PM',
};

export const GENERATED_IMAGES = {
  heroSolarLagos: '/src/assets/images/hero_solar_lagos_1798635317987.jpg',
  windSolarHybrid: '/src/assets/images/wind_solar_hybrid_1798635317957.jpg',
  inverterBatteryRoom: '/src/assets/images/inverter_battery_room_1798635318896.jpg',
  commercialAuditTeam: '/src/assets/images/commercial_audit_team_1798635319997.jpg',
  residentialSolarVilla: '/src/assets/images/residential_solar_villa_1798635319387.jpg',
  officeSolarRooftop: '/src/assets/images/office_solar_rooftop_1798635319270.jpg',
};

export const GALLERY_PRESETS = [
  {
    label: 'Modern Lagos Solar Home',
    url: GENERATED_IMAGES.heroSolarLagos,
    alt: 'Modern residential house in Lagos with black monocrystalline solar panels and tropical garden',
  },
  {
    label: 'Solar & Wind Hybrid Facility',
    url: GENERATED_IMAGES.windSolarHybrid,
    alt: 'Commercial green energy facility featuring rooftop solar panels and a sleek white wind turbine',
  },
  {
    label: 'Inverter & Lithium Battery Room',
    url: GENERATED_IMAGES.inverterBatteryRoom,
    alt: 'Clean indoor wall-mounted hybrid solar inverters and stacked LiFePO4 battery cabinets',
  },
  {
    label: 'Rooftop Audit Engineers',
    url: GENERATED_IMAGES.commercialAuditTeam,
    alt: 'Two Nigerian solar engineers inspecting rooftop panels with digital tablet during site audit',
  },
  {
    label: 'Dusk Residential Villa',
    url: GENERATED_IMAGES.residentialSolarVilla,
    alt: 'Two-story residential villa powered by solar lighting at dusk with landscaped green lawn',
  },
  {
    label: 'Commercial Office Array',
    url: GENERATED_IMAGES.officeSolarRooftop,
    alt: 'Aerial view of modern commercial office rooftop fitted with organized monocrystalline solar array',
  },
];

export const IKORODU_AREAS = [
  'Eleshin',
  'Igbogbo',
  'Ipakodo',
  'Agricola',
  'Gberigbe',
  'Maya',
  'Imota',
  'Baiyeku',
  'Odogunyan',
  'Ijede',
  'Garage / Sabo',
  'Other Area in Lagos State',
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '04:00 PM',
];

export const DEFAULT_PORTFOLIO: PortfolioProject[] = [
  {
    id: 'proj-eleshin-villa',
    title: 'Eleshin Family Residence',
    category: 'Solar Systems',
    location: 'Eleshin, Ikorodu',
    capacity: '10 kVA Hybrid',
    year: '2026',
    clientType: 'Residential Home',
    summary:
      'Complete 6.6 kW monocrystalline rooftop array paired with dual 5.12 kWh lithium storage units to power air conditioning, refrigeration, pumping, and evening home lighting.',
    outcome: 'Cut monthly generator fuel spend by 86%',
    imageUrl: GENERATED_IMAGES.residentialSolarVilla,
    imageAlt: 'Two-story residential villa in Eleshin Ikorodu illuminated at dusk by solar and battery power',
    featured: true,
  },
  {
    id: 'proj-igbogbo-office',
    title: 'Igbogbo Corporate Annex',
    category: 'Solar Systems',
    location: 'Igbogbo, Ikorodu',
    capacity: '20 kVA Commercial',
    year: '2026',
    clientType: 'Office Building',
    summary:
      'Grid-tied commercial rooftop solar installation delivering uninterrupted daytime power for 18 workstations, servers, printers, and inverter cooling units.',
    outcome: 'Zero daytime downtime across 9 months',
    imageUrl: GENERATED_IMAGES.officeSolarRooftop,
    imageAlt: 'Aerial view of a commercial office rooftop array installed by Beautiful Gate Solar in Ikorodu',
    featured: true,
  },
  {
    id: 'proj-ipakodo-hybrid',
    title: 'Ipakodo Coastal Eco-Centre',
    category: 'Wind & Hybrid',
    location: 'Ipakodo, Ikorodu',
    capacity: '15 kW Solar + 3 kW Wind',
    year: '2025',
    clientType: 'Hospitality & Retail',
    summary:
      'Dual-source lagoon-breeze wind turbine combined with angled solar panels to sustain overnight lighting and cold-room compressors during overcast weather.',
    outcome: '24/7 clean generation with 92% autonomy',
    imageUrl: GENERATED_IMAGES.windSolarHybrid,
    imageAlt: 'Commercial eco-centre featuring rooftop solar panels and a white wind turbine near the lagoon',
    featured: true,
  },
  {
    id: 'proj-agricola-battery',
    title: 'Agricola Clinic Power Room',
    category: 'Inverter & Battery',
    location: 'Agricola, Ikorodu',
    capacity: '12 kVA / 20.4 kWh LiFePO4',
    year: '2026',
    clientType: 'Healthcare Business',
    summary:
      'High-cycle lithium iron phosphate storage upgrade and dual pure sine-wave hybrid inverters engineered for vaccine refrigeration, diagnostics, and emergency lights.',
    outcome: '14-hour seamless silent backup overnight',
    imageUrl: GENERATED_IMAGES.inverterBatteryRoom,
    imageAlt: 'Spotless utility wall with dual hybrid solar inverters and stacked LiFePO4 lithium battery packs',
    featured: true,
  },
  {
    id: 'proj-odogunyan-audit',
    title: 'Odogunyan Light Factory Audit',
    category: 'Energy Audit',
    location: 'Odogunyan, Ikorodu',
    capacity: '45 kW Load Profile',
    year: '2025',
    clientType: 'Industrial SME',
    summary:
      'Thermal imaging inspection, power-factor analysis, and load scheduling blueprint that eliminated peak transformer losses before solar commissioning.',
    outcome: 'Reduced peak demand charges by 31%',
    imageUrl: GENERATED_IMAGES.commercialAuditTeam,
    imageAlt: 'Beautiful Gate Solar engineers conducting a rooftop energy audit and thermal inspection in Lagos',
    featured: false,
  },
  {
    id: 'proj-maya-duplex',
    title: 'Maya Estate Solar Duplex',
    category: 'Solar Systems',
    location: 'Maya, Ikorodu',
    capacity: '7.5 kVA Hybrid',
    year: '2026',
    clientType: 'Residential Home',
    summary:
      'Architectural flush-mounted solar array designed to preserve modern roof lines while delivering quiet round-the-clock power for a five-bedroom family home.',
    outcome: 'Projected 3.1-year full return on investment',
    imageUrl: GENERATED_IMAGES.heroSolarLagos,
    imageAlt: 'Modern duplex home in Maya Ikorodu fitted with sleek monocrystalline rooftop solar panels',
    featured: false,
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  // Residential
  {
    id: 'res-essential',
    name: 'Home Essential',
    tier: 'residential',
    subtitle: 'Quiet daily power for lighting, TVs, fans, Wi-Fi, laptops, and energy-saving fridge.',
    priceLabel: '₦2,450,000',
    priceNote: 'Turnkey supply & installation',
    capacity: '3.5 kVA / 5.12 kWh Lithium',
    idealFor: '2–3 bedroom flats & bungalows',
    features: [
      '4 × 550W Monocrystalline Tier-1 Panels',
      '3.5 kVA Pure Sine-Wave Hybrid Inverter',
      '5.12 kWh LiFePO4 Lithium Battery (6,000+ cycles)',
      'DC/AC Surge Protection & Neat Trunking',
      '5-Year Workmanship & 25-Year Panel Warranty',
    ],
    bookingService: 'Solar Installation Site Inspection',
    bookingProperty: 'Home / Residential',
  },
  {
    id: 'res-family',
    name: 'Family Comfort',
    tier: 'residential',
    subtitle: 'Balanced solar and storage built to run pumping machines, freezers, and inverter AC.',
    priceLabel: '₦4,850,000',
    priceNote: 'Most popular for Ikorodu homes',
    capacity: '6 kVA / 10.24 kWh Lithium',
    idealFor: '4–5 bedroom duplexes & family villas',
    features: [
      '8 × 550W Monocrystalline Tier-1 Panels',
      '6 kVA Smart MPPT Hybrid Inverter',
      '10.24 kWh Wall-Mounted LiFePO4 Battery Bank',
      'Automatic Grid / Generator Changeover',
      'Free Post-Install Performance Check (90 Days)',
    ],
    highlighted: true,
    bookingService: 'Solar Installation Site Inspection',
    bookingProperty: 'Home / Residential',
  },
  {
    id: 'res-estate',
    name: 'Estate Autonomous',
    tier: 'residential',
    subtitle: 'High-capacity independent living with optional small-scale wind hybrid readiness.',
    priceLabel: '₦8,900,000',
    priceNote: 'Includes comprehensive load audit',
    capacity: '10 kVA / 20.48 kWh Lithium',
    idealFor: 'Large residences & multi-unit compounds',
    features: [
      '14 × 550W High-Efficiency Half-Cut Panels',
      '10 kVA Dual-MPPT Hybrid Inverter System',
      '20.48 kWh Modular LiFePO4 Battery Rack',
      'Smart Mobile Monitoring & Earthing Grid',
      'Wind Hybrid Integration Ready',
    ],
    bookingService: 'Wind & Hybrid Assessment',
    bookingProperty: 'Home / Residential',
  },
  // Commercial
  {
    id: 'com-office',
    name: 'Office Continuity',
    tier: 'commercial',
    subtitle: 'Eliminate work stoppages and noisy generator fumes during peak business hours.',
    priceLabel: '₦6,950,000',
    priceNote: 'Estimated starting package',
    capacity: '10 kVA / 15.36 kWh',
    idealFor: 'Clinics, pharmacies, salons & SME offices',
    features: [
      '12 × 550W Commercial Monocrystalline Panels',
      '10 kVA Industrial Pure Sine-Wave Hybrid Inverter',
      '15.36 kWh Deep-Cycle Lithium Storage',
      'Dedicated Critical-Load Sub-Panel Wiring',
      'Priority Support Within 24 Hours in Lagos',
    ],
    bookingService: 'Solar Installation Site Inspection',
    bookingProperty: 'Office / Commercial',
  },
  {
    id: 'com-business',
    name: 'Business Hybrid Pro',
    tier: 'commercial',
    subtitle: 'Scalable three-phase solar and wind-hybrid architecture engineered for commercial ROI.',
    priceLabel: '₦14,800,000',
    priceNote: 'Custom-sized after site inspection',
    capacity: '20 kVA / 30.72 kWh',
    idealFor: 'Schools, hotels, supermarkets & workshops',
    features: [
      '24 × 550W Solar Array + Optional Wind Assist',
      '20 kVA Three-Phase Hybrid Inverter Bank',
      '30.72 kWh Commercial LiFePO4 Battery Cabinet',
      'Full Electrical Earthing & Lightning Arrestor',
      '12-Month Preventive Maintenance Included',
    ],
    highlighted: true,
    bookingService: 'Solar Installation Site Inspection',
    bookingProperty: 'Business / Industrial',
  },
  {
    id: 'com-industrial',
    name: 'Industrial & Wind Hybrid',
    tier: 'commercial',
    subtitle: 'Bespoke utility-offset solar plants and lagoon-corridor wind turbine installations.',
    priceLabel: 'Custom Quote',
    priceNote: 'Following formal energy audit',
    capacity: '30 kW – 250 kW+',
    idealFor: 'Factories, estates, cold-rooms & agricultural hubs',
    features: [
      'Detailed Irradiance & Wind Velocity Site Study',
      'Parallel Three-Phase Hybrid Inverters & Telemetry',
      'Industrial Containerized or Rack Battery Banks',
      'Zero-Downtime Phased Commissioning',
      'Dedicated Service-Level Agreement (SLA)',
    ],
    bookingService: 'Wind & Hybrid Assessment',
    bookingProperty: 'Business / Industrial',
  },
  // Maintenance & Audits
  {
    id: 'mnt-audit',
    name: 'Residential Energy Audit',
    tier: 'maintenance',
    subtitle: 'Full measurement of appliance consumption, leakage currents, and roof shading.',
    priceLabel: '₦65,000',
    priceNote: 'Credited toward any installation',
    capacity: 'Single Home Assessment',
    idealFor: 'Homeowners planning a right-sized upgrade',
    features: [
      'On-Site Appliance Load Logging (Ikorodu & Lagos)',
      'Roof Tilt, Azimuth & Shading Report',
      'Exact kVA Inverter & kWh Battery Sizing Sheet',
      'Estimated Generator vs Solar Payback Analysis',
      'Delivered Within 48 Hours',
    ],
    bookingService: 'Energy Audit',
    bookingProperty: 'Home / Residential',
  },
  {
    id: 'mnt-care',
    name: 'Annual Solar Care Plan',
    tier: 'maintenance',
    subtitle: 'Scheduled preventive care to keep panels clean, terminals tight, and batteries healthy.',
    priceLabel: '₦180,000 / yr',
    priceNote: 'Covers systems up to 15 kVA',
    capacity: '2 Scheduled Visits / Year',
    idealFor: 'Existing solar & inverter system owners',
    features: [
      'De-ionized Soft Panel Cleaning & Frame Check',
      'Battery Cell Balancing & Health Diagnostic',
      'MC4 Connector, Breaker & Cable Thermal Scan',
      'Inverter Firmware Optimization & Surge Check',
      'Discounted Spare Parts & Emergency Call-Out',
    ],
    highlighted: true,
    bookingService: 'Maintenance & Repair',
    bookingProperty: 'Home / Residential',
  },
  {
    id: 'mnt-commercial',
    name: 'Commercial Energy Audit',
    tier: 'maintenance',
    subtitle: 'Engineering-grade load profiling and power-quality study for offices and factories.',
    priceLabel: '₦195,000',
    priceNote: 'Full engineering dossier',
    capacity: 'Up to 100 kW Facility',
    idealFor: 'Businesses cutting diesel & grid costs',
    features: [
      'Harmonic, Power-Factor & Peak Load Audit',
      'Solar + Wind Feasibility & Financial Model',
      'Distribution Board Safety & Earthing Inspection',
      'Phased Upgrade Roadmap to Fit Budget',
      'Executive Presentation for Facility Teams',
    ],
    bookingService: 'Energy Audit',
    bookingProperty: 'Business / Industrial',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Engr. Olawale Adebayo',
    role: 'Homeowner',
    organization: 'Eleshin Estate',
    location: 'Ikorodu, Lagos',
    systemInstalled: '6 kVA Family Comfort System',
    quote:
      'Before Beautiful Gate Solar, we spent over ₦180,000 every month buying fuel just to keep the freezer and fans running at night. Their engineers audited every room in our house first and installed the neatest conduit wiring I have ever seen.',
    outcome: 'Down to zero night-time generator use',
  },
  {
    id: 'test-2',
    name: 'Dr. Chinwe Okonkwo',
    role: 'Medical Director',
    organization: 'Graceview Diagnostics & Clinic',
    location: 'Agricola, Ikorodu',
    systemInstalled: '12 kVA / 20.4 kWh Lithium System',
    quote:
      'Vaccine storage and lab equipment cannot suffer sudden power cuts. Since our lithium inverter room went live, changeover has been completely silent and our staff work comfortably without exhausting diesel fumes.',
    outcome: '100% uninterrupted cold-chain storage',
  },
  {
    id: 'test-3',
    name: 'Babajide Ogunleye',
    role: 'Operations Manager',
    organization: 'Lagoon Crest Learning Hub',
    location: 'Igbogbo, Ikorodu',
    systemInstalled: '20 kVA Commercial Hybrid',
    quote:
      'They showed up on the exact morning we booked, gave us an honest pricing table with no hidden extras, and finished commissioning ahead of the new term. Their quarterly panel check keeps output strong even after dusty Harmattan weeks.',
    outcome: '₦320,000 average monthly diesel savings',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Beatrice K. Chukwu',
    role: 'Founder & Managing Director',
    credentials: 'Clean Energy Strategy & Client Operations',
    bio: 'Founded Beautiful Gate Solar in Ikorodu with a practical mission: replace expensive, noisy fuel generators with transparent, properly engineered solar and wind power built for Nigerian homes and businesses.',
    initials: 'BC',
  },
  {
    id: 'team-2',
    name: 'Engr. Tunde Bakare',
    role: 'Lead Solar & Hybrid Engineer',
    credentials: 'MNSE · COREN Registered Electrical Engineer',
    bio: 'Designs residential, commercial, and wind-hybrid electrical architectures with strict adherence to surge protection, earthing standards, and balanced battery sizing.',
    initials: 'TB',
  },
  {
    id: 'team-3',
    name: 'Ngozi E. Nwosu',
    role: 'Head of Energy Audits & Quality',
    credentials: 'Certified Energy Auditor · Thermal Diagnostics',
    bio: 'Leads on-site load profiling and post-installation verification across Lagos State so every client invests in the right system size—never overbuilt, never underpowered.',
    initials: 'NN',
  },
  {
    id: 'team-4',
    name: 'Samuel O. Adeoti',
    role: 'Field Installation & Maintenance Lead',
    credentials: '10+ Years Rooftop & Utility Commissioning',
    bio: 'Supervises roof mounting integrity, weatherproof cabling, lithium rack commissioning, and rapid scheduled maintenance across Eleshin, Igbogbo, Ipakodo, and greater Lagos.',
    initials: 'SA',
  },
];

const PORTFOLIO_STORAGE_KEY = 'bgs_portfolio_v1';
const BOOKINGS_STORAGE_KEY = 'bgs_bookings_v1';

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getFutureIso(daysAhead: number): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + daysAhead);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultBookings(): ConsultationBooking[] {
  return [
    {
      id: 'bk-sample-1',
      reference: 'BGS-2026-1042',
      fullName: 'Adeyemi Fashola',
      phone: '+2348034452190',
      email: 'adeyemi.fashola@example.com',
      serviceType: 'Solar Installation Site Inspection',
      propertyType: 'Home / Residential',
      area: 'Igbogbo',
      streetAddress: '14 Obafemi Awolowo Way, Igbogbo',
      preferredDate: getFutureIso(2),
      preferredTime: '10:30 AM',
      notes: 'Looking to power 2 inverter ACs, deep freezer, and water pump.',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'bk-sample-2',
      reference: 'BGS-2026-1048',
      fullName: 'Folake Martins',
      phone: '+2348129083311',
      email: 'folake@crestpharmacy.ng',
      serviceType: 'Energy Audit',
      propertyType: 'Office / Commercial',
      area: 'Eleshin',
      streetAddress: '8 Eleshin Road, opposite Market Junction',
      preferredDate: getFutureIso(4),
      preferredTime: '02:00 PM',
      notes: 'Community pharmacy needing quiet overnight backup for refrigerators.',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    },
  ];
}

export function loadPortfolio(): PortfolioProject[] {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PORTFOLIO;
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function savePortfolio(items: PortfolioProject[]): void {
  try {
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadBookings(): ConsultationBooking[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return getDefaultBookings();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getDefaultBookings();
  } catch {
    return getDefaultBookings();
  }
}

export function saveBookings(items: ConsultationBooking[]): void {
  try {
    window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3) return isoDate;
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return dt.toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function generateBookingReference(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `BGS-${year}-${suffix}`;
}

export function calculateSolarEstimate(
  monthlySpendNaira: number,
  propertyType: PropertyType,
  backupHours: number
): CalculatorEstimate {
  // Practical Nigerian solar sizing tuned for Lagos (~4.8 peak sun hours) and current diesel/grid cost blend
  const costPerKwh = propertyType === 'Business / Industrial' ? 280 : propertyType === 'Office / Commercial' ? 255 : 225;
  const estimatedMonthlyKwh = Math.max(120, monthlySpendNaira / costPerKwh);
  const dailyKwh = estimatedMonthlyKwh / 30;

  // Peak sun hours in Ikorodu, Lagos average ~4.6–5.0 hrs; include 0.78 derating factor
  const rawSystemKw = dailyKwh / (4.8 * 0.78);
  const systemSizeKw = Math.max(1.5, Math.round(rawSystemKw * 2) / 2);

  // Recommend standard inverter ratings
  const inverterTiers = [3.5, 5, 6, 7.5, 10, 12, 15, 20, 30, 40, 50];
  const desiredInverter = systemSizeKw * 1.25;
  const inverterKva = inverterTiers.find((t) => t >= desiredInverter) ?? Math.ceil(desiredInverter / 5) * 5;

  // Battery bank in kWh (80% DoD LiFePO4) covering desired evening/backup hours
  const hourlyLoadKw = dailyKwh / 16;
  const rawBattery = (hourlyLoadKw * backupHours) / 0.8;
  const batteryStep = 5.12;
  const batteryKwh = Math.max(batteryStep, Math.ceil(rawBattery / batteryStep) * batteryStep);

  // Estimated installed cost in Naira (blended Tier-1 panels + LiFePO4 + hybrid inverter + BOS)
  const panelCost = systemSizeKw * 440000;
  const batteryCost = batteryKwh * 365000;
  const inverterAndBos = inverterKva * 240000 + 380000;
  const estimatedSystemCost = Math.round((panelCost + batteryCost + inverterAndBos) / 50000) * 50000;

  // Realistic savings offset percentage (75–88% of monthly electricity + fuel expenditure)
  const offsetRatio = backupHours >= 12 ? 0.86 : backupHours >= 8 ? 0.8 : 0.72;
  const estimatedMonthlySavings = Math.round((monthlySpendNaira * offsetRatio) / 1000) * 1000;
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;
  const paybackYears = Math.max(1.8, Math.round((estimatedSystemCost / Math.max(1, estimatedAnnualSavings)) * 10) / 10);

  // Approximate CO2 avoided vs diesel generator (~0.68 kg CO2 / kWh displaced)
  const co2SavedKgPerYear = Math.round(estimatedMonthlyKwh * offsetRatio * 12 * 0.68);

  return {
    monthlySpendNaira,
    propertyType,
    backupHours,
    systemSizeKw,
    inverterKva,
    batteryKwh: Math.round(batteryKwh * 100) / 100,
    estimatedMonthlySavings,
    estimatedAnnualSavings,
    estimatedSystemCost,
    paybackYears,
    co2SavedKgPerYear,
  };
}
