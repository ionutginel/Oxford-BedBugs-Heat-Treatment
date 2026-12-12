export interface TreatmentMethod {
  id: 'steam' | 'chemical' | 'heat';
  num: string;
  name: string;
  temperatureOrType: string;
  summary: string;
  highlights: string[];
}

export interface PricePlanOption {
  packageLabel: string;
  priceGbp: number;
  priceDisplay: string;
  summary: string;
  warranty?: string;
}

export interface PropertyPriceRow {
  sizeId: '1-room' | '1-bed' | '2-bed' | '3-bed' | '4-bed';
  label: string;
  sublabel: string;
  steamChemical: PricePlanOption;
  heatCombo: PricePlanOption;
}

export interface ServiceComparisonRow {
  factor: string;
  inspection: string;
  steamChemical: string;
  heatCombo: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccreditationBadge {
  id: string;
  name: string;
  alt: string;
  description: string;
  role: string;
  url: string;
  fallbackSrc: string;
  width: number;
  height: number;
}

export const COMPANY_PHONE = '01865 575 112';
export const COMPANY_PHONE_HREF = 'tel:+441865575112';
export const COMPANY_EMAIL = 'oxfordshirebedbugscontrol@gmail.com';
export const COMPANY_STREET_ADDRESS = 'Unit 2, Botley Road Enterprise Park';
export const COMPANY_LOCALITY = 'Oxford';
export const COMPANY_REGION = 'Oxfordshire';
export const COMPANY_POSTCODE = 'OX2 0AB';
export const COMPANY_ADDRESS = `${COMPANY_STREET_ADDRESS}, ${COMPANY_LOCALITY} ${COMPANY_POSTCODE}`;
export const COMPANY_COORDINATES = { lat: 51.7528, lng: -1.2707 };

export const ACCREDITATION_BADGES: AccreditationBadge[] = [
  {
    id: 'npta',
    name: 'NPTA — National Pest Technicians Association',
    alt: 'NPTA National Pest Technicians Association accredited member badge',
    description:
      'Official National Pest Technicians Association membership confirming audited UK residential and commercial pest control standards.',
    role: 'NPTA Accredited Member',
    url: '/assets/badges/npta.png',
    fallbackSrc: '/assets/badges/npta.png',
    width: 180,
    height: 65,
  },
  {
    id: 'basis-professional',
    name: 'BASIS Professional',
    alt: 'BASIS Professional pesticide safety accreditation badge',
    description:
      'BASIS Professional qualification certifying safe, compliant storage, transport, and targeted application of public health insecticides.',
    role: 'BASIS Professional',
    url: '/assets/badges/basis-professional.png',
    fallbackSrc: '/assets/badges/basis-professional.png',
    width: 390,
    height: 140,
  },
  {
    id: 'prompt',
    name: 'BASIS PROMPT Professional Pest Controllers Register',
    alt: 'BASIS PROMPT Professional Pest Controllers Register badge',
    description:
      'Active enrolment on the BASIS PROMPT Register requiring verified continuing professional development in bed bug biology and treatment.',
    role: 'PROMPT Registered',
    url: '/assets/badges/prompt.png',
    fallbackSrc: '/assets/badges/prompt.png',
    width: 390,
    height: 140,
  },
  {
    id: 'think-wildlife',
    name: 'Think Wildlife — Campaign for Responsible Rodenticide Use',
    alt: 'Think Wildlife environmental stewardship supporter logo',
    description:
      'Supporter of the Think Wildlife Campaign promoting targeted low-impact pest treatments and strict environmental care across Oxfordshire.',
    role: 'Think Wildlife supporter',
    url: '/assets/badges/think-wildlife.png',
    fallbackSrc: '/assets/badges/think-wildlife.png',
    width: 390,
    height: 140,
  },
  {
    id: 'axa',
    name: 'AXA XL Insurance Reinsurance',
    alt: 'AXA Public Liability Insurance badge',
    description:
      'Comprehensive AXA public liability insurance covering residential homes, student HMOs, and hospitality venues during treatment.',
    role: 'AXA Liability Insured',
    url: '/assets/badges/axa.png',
    fallbackSrc: '/assets/badges/axa.png',
    width: 390,
    height: 140,
  },
];

export const TREATMENT_METHODS: TreatmentMethod[] = [
  {
    id: 'steam',
    num: '01',
    name: 'Dry Steam Treatment',
    temperatureOrType: '160°C+ Precision Vapour',
    summary:
      'Commercial dry-steam applicators inject superheated, low-moisture vapour directly into mattress tufts, upholstered headboards, bed slats, and fabric seams—destroying adult bed bugs and surface eggs on immediate contact.',
    highlights: [
      'Instant contact kill on mattresses, cushions & soft furnishings',
      'Ultra-low moisture prevents dampness in timber & upholstery',
      'Safe to combine directly with residual chemical or heat cycles',
    ],
  },
  {
    id: 'chemical',
    num: '02',
    name: 'Targeted Chemical Treatment',
    temperatureOrType: 'Professional-use residual insecticides',
    summary:
      'Professional-grade micro-encapsulated insecticides applied over 2 scheduled visits spaced 14 days apart to bed frame joints, skirting perimeters, carpet edges, and hidden harbourages—targeting both active adults and nymphs hatching after the initial treatment.',
    highlights: [
      '2 visits spaced 14 days apart break the 10–14 day egg-hatch cycle',
      'Reaches narrow timber joints, sockets & wall-floor junctions',
      'Cost-effective solution for 1 room and 1–4 bed properties',
    ],
  },
  {
    id: 'heat',
    num: '03',
    name: 'Convective Heat Treatment',
    temperatureOrType: '56°C Whole-Room Thermal',
    summary:
      'High-airflow electric convective heaters raise room air and structural cold spots—verified with wireless probes—to 52°C–60°C, eliminating bed bugs and concealed eggs inside walls, floorboards, and furniture frames.',
    highlights: [
      'Penetrates deep structural cavities and pocket-sprung mattresses',
      'Combined with steam, chemical & follow-up on 1–4 bed packages',
      'Includes a 3-month written warranty on 1–4 bed Heat plans',
    ],
  },
];

export const INSPECTION_PRICE = {
  title: 'Full Property Bed Bug Inspection',
  packageLabel: 'Inspection — £120',
  priceGbp: 120,
  priceDisplay: '£120',
  description:
    'Comprehensive room-by-room visual and torch inspection of mattresses, bed frames, skirting boards, and upholstery across your Oxford property with a clear written treatment recommendation.',
};

export const PROPERTY_PRICE_ROWS: PropertyPriceRow[] = [
  {
    sizeId: '1-room',
    label: '1 Room / Studio',
    sublabel: 'Single affected bedroom or contained bedsit',
    steamChemical: {
      packageLabel: '1 room, steam and chemical, 2 visits (14 days apart) — £220',
      priceGbp: 220,
      priceDisplay: '£220',
      summary: '1 room, steam and chemical · 2 visits (14 days apart)',
    },
    heatCombo: {
      packageLabel: '1 room, heat, steam and chemical, 1 visit — £650',
      priceGbp: 650,
      priceDisplay: '£650',
      summary: '1 room, heat, steam and chemical, 1 visit',
    },
  },
  {
    sizeId: '1-bed',
    label: '1 Bedroom Property',
    sublabel: '1-bed flat, cottage, or annexe',
    steamChemical: {
      packageLabel: '1-bed: steam and chemical (2 visits, 14 days apart) — £420',
      priceGbp: 420,
      priceDisplay: '£420',
      summary: '1-bed: steam and chemical · 2 visits (14 days apart)',
    },
    heatCombo: {
      packageLabel: '1-bed: heat, steam and chemical, with follow-up, 3-month warranty — £750',
      priceGbp: 750,
      priceDisplay: '£750',
      summary: '1-bed: heat, steam and chemical, with follow-up',
      warranty: '3-month warranty included',
    },
  },
  {
    sizeId: '2-bed',
    label: '2 Bedroom Home or Flat',
    sublabel: 'Terraces, apartments & student lets',
    steamChemical: {
      packageLabel: '2-bed: steam and chemical (2 visits, 14 days apart) — £520',
      priceGbp: 520,
      priceDisplay: '£520',
      summary: '2-bed: steam and chemical · 2 visits (14 days apart)',
    },
    heatCombo: {
      packageLabel: '2-bed: heat, steam and chemical, with follow-up, 3-month warranty — £1,050',
      priceGbp: 1050,
      priceDisplay: '£1,050',
      summary: '2-bed: heat, steam and chemical, with follow-up',
      warranty: '3-month warranty included',
    },
  },
  {
    sizeId: '3-bed',
    label: '3 Bedroom House',
    sublabel: 'Family homes & multi-room lets',
    steamChemical: {
      packageLabel: '3-bed: steam and chemical (2 visits, 14 days apart) — £650',
      priceGbp: 650,
      priceDisplay: '£650',
      summary: '3-bed: steam and chemical · 2 visits (14 days apart)',
    },
    heatCombo: {
      packageLabel: '3-bed: heat, steam and chemical, with follow-up, 3-month warranty — £1,350',
      priceGbp: 1350,
      priceDisplay: '£1,350',
      summary: '3-bed: heat, steam and chemical, with follow-up',
      warranty: '3-month warranty included',
    },
  },
  {
    sizeId: '4-bed',
    label: '4 Bedroom House / HMO',
    sublabel: 'Larger family homes & shared HMOs',
    steamChemical: {
      packageLabel: '4-bed: steam and chemical (2 visits, 14 days apart) — £760',
      priceGbp: 760,
      priceDisplay: '£760',
      summary: '4-bed: steam and chemical · 2 visits (14 days apart)',
    },
    heatCombo: {
      packageLabel: '4-bed: heat, steam and chemical, with follow-up, 3-month warranty — £1,650',
      priceGbp: 1650,
      priceDisplay: '£1,650',
      summary: '4-bed: heat, steam and chemical, with follow-up',
      warranty: '3-month warranty included',
    },
  },
];

export const CONTACT_PACKAGE_OPTIONS: string[] = [
  INSPECTION_PRICE.packageLabel,
  ...PROPERTY_PRICE_ROWS.flatMap((row) => [row.steamChemical.packageLabel, row.heatCombo.packageLabel]),
];

export const SERVICE_COMPARISON_ROWS: ServiceComparisonRow[] = [
  {
    factor: 'Methods Included',
    inspection: 'Visual, torch & crevice diagnostic inspection across beds and furniture',
    steamChemical: 'High-temp dry steam + residual insecticide barrier',
    heatCombo: '56°C whole-room convective heat + dry steam + residual chemical barrier',
  },
  {
    factor: 'Best Suited For',
    inspection: 'Suspected bites, new move-ins, or confirming signs before treatment',
    steamChemical: 'Early-to-moderate infestations & budget-conscious 1 room to 4-bed homes',
    heatCombo: 'Established multi-harbourage cases needing maximum depth & warranty',
  },
  {
    factor: 'Appointments Included',
    inspection: '1 diagnostic visit across the property',
    steamChemical: '2 visits, 14 days apart (clears nymphs hatching after visit 1)',
    heatCombo: '1 visit (1 room £650) or heat + follow-up visit (1–4 bed plans)',
  },
  {
    factor: 'Mattress & Furniture Safety',
    inspection: 'Zero disruption to furniture or bedding',
    steamChemical: 'Treats seams, slats & frames in place — keep your bed',
    heatCombo: 'Sanitises deep mattress cores & wood frames without discarding furniture',
  },
  {
    factor: 'Warranty Included',
    inspection: 'Written diagnostic report & treatment quote',
    steamChemical: 'Residual active chemical barrier post-visit',
    heatCombo: '3-month written warranty on all 1–4 bed Heat, Steam & Chemical plans',
  },
  {
    factor: 'Oxford Pricing (No VAT)',
    inspection: '£120 fixed fee',
    steamChemical: '£220 (1 room) up to £760 (4-bed)',
    heatCombo: '£650 (1 room) up to £1,650 (4-bed)',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'three-methods',
    question: 'Why does Oxfordshire Bed Bugs Control combine steam, chemical, and heat treatments?',
    answer:
      'Every infestation is different. Dry steam immediately neutralises visible bugs and eggs on mattress seams and upholstery; residual chemical sprays protect skirting boards, bed frames, and floorboards over the weeks that follow; and 56°C convective heat penetrates deep wall cavities and dense furniture cores. By offering both Steam & Chemical packages and complete Heat, Steam & Chemical packages, we tailor the right intensity to your home and budget.',
  },
  {
    id: 'steam-chemical-vs-heat-combo',
    question: 'Should I choose Steam & Chemical or Heat, Steam & Chemical?',
    answer:
      'Our Steam & Chemical packages (from £220 for 1 room up to £760 for a 4-bed home) are delivered as 2 visits spaced 14 days apart so newly hatched nymphs emerging after the initial visit are cleared on the return treatment. If bed bugs have spread deeply behind fitted wardrobes, floorboards, or multiple sleeping areas—or if you want immediate single-day 56°C egg kill plus a 3-month written warranty—our Heat, Steam & Chemical packages (£650–£1,650) provide maximum triple-action coverage.',
  },
  {
    id: 'inspection-first',
    question: 'Can I book a bed bug inspection before committing to a full treatment?',
    answer:
      'Yes. We offer a thorough standalone Bed Bug Inspection across Oxford for £120 (not subject to VAT). A technician inspects mattress piping, headboard brackets, timber slats, sockets, and upholstered seating to confirm active activity, identify affected rooms accurately, and recommend the most cost-effective plan.',
  },
  {
    id: 'vat-exempt',
    question: 'Are your quoted Oxford prices subject to VAT?',
    answer:
      'No. All our inspection and treatment prices are fixed and not subject to VAT—what you see on our price list (£120 inspection, £220–£760 Steam & Chemical, £650–£1,650 Heat, Steam & Chemical) is the exact total you pay.',
  },
  {
    id: 'warranty-followup',
    question: 'What is included with the follow-up visit and 3-month warranty?',
    answer:
      'Our 1-bed (£750), 2-bed (£1,050), 3-bed (£1,350), and 4-bed (£1,650) Heat, Steam & Chemical packages all include a scheduled follow-up visit plus a 3-month written warranty. If any bed bug activity recurs in the treated property during that 3-month window, we return to re-inspect and carry out remedial treatment at no extra cost.',
  },
  {
    id: 'safe-mattresses',
    question: 'Will I have to throw away my mattresses or bedroom furniture?',
    answer:
      'Almost never. Both our Steam & Chemical and Heat, Steam & Chemical treatments are engineered to treat pocket-sprung mattresses, divan bases, oak frames, and sofas in place—saving households the heavy cost of replacing bedroom furniture.',
  },
  {
    id: 'discreet-vans',
    question: 'Do you attend Oxford addresses in unmarked vehicles?',
    answer:
      'Yes. Every Oxfordshire Bed Bugs Control vehicle is completely plain and unmarked with no pest-control branding, protecting your privacy across residential terraces, student HMOs, and Oxford guesthouses.',
  },
  {
    id: 'areas-covered',
    question: 'Which Oxford postcodes and areas do you cover?',
    answer:
      'We dispatch daily across all Oxford city micro-areas (OX1, OX2, OX3, OX4)—including Jericho, Summertown, Headington, Cowley, Botley, Marston, Iffley, and Wolvercote—as well as surrounding Oxfordshire towns. Call 01865 575 112 for same-day availability.',
  },
];
