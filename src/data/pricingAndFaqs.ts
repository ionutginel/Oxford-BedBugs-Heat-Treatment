export interface PricingTier {
  id: string;
  title: string;
  subtitle: string;
  priceGbp: number;
  priceDisplay: string;
  duration: string;
  recommended?: boolean;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ComparisonRow {
  criterion: string;
  heat: string;
  chemical: string;
  heatAdvantage: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: '1-bed',
    title: 'Single Room / Studio',
    subtitle: 'Starting price for contained single-room Oxford treatments',
    priceGbp: 220,
    priceDisplay: 'From £220',
    duration: '3–4 hours',
    features: [
      'Full 56°C convective heat treatment in 1 bedroom or studio',
      'Wireless probe thermal logging across mattresses & skirting',
      '100% egg, nymph & adult elimination in 1 visit',
      'Unmarked Oxford vehicle & 12-week written clearance warranty',
    ],
  },
  {
    id: '2-bed',
    title: '2 Bedroom Home or Flat',
    subtitle: 'Most popular for Jericho, Cowley & Botley terraces',
    priceGbp: 450,
    priceDisplay: '£450',
    duration: '5–6 hours',
    recommended: true,
    features: [
      'Simultaneous thermal coverage across 2 bedrooms & hallway perimeter',
      'Deep penetration into bed frames, wardrobes & party-wall voids',
      'Post-treatment infrared verification & clearance certificate',
      'Zero toxic residue — safe for same-night sleeping',
    ],
  },
  {
    id: '3-bed',
    title: '3 Bedroom Family House',
    subtitle: 'Complete protection for Summertown, Headington & Marston homes',
    priceGbp: 650,
    priceDisplay: '£650',
    duration: '6–7 hours',
    features: [
      'High-output multi-heater convective circuit across 3 bedrooms',
      'Sofa & soft-furnishing thermal sanitisation included',
      '10 wireless thermal sensors monitored continuously',
      '12-week guarantee with free follow-up inspection if needed',
    ],
  },
  {
    id: 'hmo-commercial',
    title: '4+ Bed / Student HMO & Hotel',
    subtitle: 'Tailored SLA & certified logs for Oxford landlords & guesthouses',
    priceGbp: 895,
    priceDisplay: 'From £895',
    duration: 'Same-day / Multi-zone',
    features: [
      'Rapid room-by-room turnaround minimising lost bookings or rent',
      'Official thermal compliance certificate for HMO licensing',
      'Discreet early-morning or off-peak scheduling in unmarked vans',
      'Volume multi-room pricing available across OX1–OX4',
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Visits Required',
    heat: '1 single visit (4–6 hours)',
    chemical: '3 to 4 separate visits over 4–6 weeks',
    heatAdvantage: 'Saves weeks of disruption',
  },
  {
    criterion: 'Bed Bug Eggs',
    heat: '100% destroyed in one cycle (52°C+ denatures egg proteins)',
    chemical: 'Sprays rarely kill eggs; must wait for hatch cycles',
    heatAdvantage: 'Stops re-infestation immediately',
  },
  {
    criterion: 'Chemical Resistance',
    heat: 'Immune-proof — no insect survives sustained 56°C heat',
    chemical: 'Up to 80% of UK strains resist pyrethroid sprays',
    heatAdvantage: 'Guaranteed biological lethality',
  },
  {
    criterion: 'Toxic Residues & Odours',
    heat: 'Zero chemicals, zero fumes, zero staining',
    chemical: 'Persistent insecticide film & chemical odour',
    heatAdvantage: 'Safe for children, asthma & pets',
  },
  {
    criterion: 'Room Re-Entry Time',
    heat: 'Same evening once cooled (within 1 hour of finish)',
    chemical: 'Multiple evacuation windows across weeks',
    heatAdvantage: 'Sleep in your own bed tonight',
  },
  {
    criterion: 'Furniture & Mattresses',
    heat: 'Penetrates deep seams & joints — keep your mattress',
    chemical: 'Often requires discarding infested beds & sofas',
    heatAdvantage: 'Avoids £1,000+ replacement costs',
  },
  {
    criterion: 'Clearance Warranty',
    heat: '12-week written guarantee from day one',
    chemical: 'Typically excludes eggs until final visit',
    heatAdvantage: 'Immediate peace of mind',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-hot',
    question: 'What temperature is needed to kill bed bugs and their eggs?',
    answer:
      'Bed bugs at every life stage—adults, nymphs, and unhatched eggs—die rapidly once exposed to temperatures above 48°C–50°C. Our Oxford thermal units raise core temperatures across mattresses, skirting boards, and wall crevices to 52°C–60°C and maintain that lethal threshold for at least 90 minutes, verified with wireless probes.',
  },
  {
    id: 'one-visit',
    question: 'Does heat treatment really work in just one visit?',
    answer:
      'Yes. Unlike chemical sprays that cannot penetrate sealed bed bug eggs and require 3 to 4 follow-up visits as eggs hatch, thermal energy conducts uniformly through fabric, timber, and masonry crevices, neutralising 100% of adults and eggs in a single 4–6 hour appointment.',
  },
  {
    id: 'safe-furniture-electronics',
    question: 'Will 56°C heat damage my furniture, TV, or wooden floors?',
    answer:
      'No. We use controlled, gradual convective heating and high-airflow circulation monitored by digital sensors so temperatures never exceed safe thresholds for solid timber, upholstery, or drywall. Before heating starts, our technicians give you a simple 10-minute checklist for heat-sensitive items like aerosols, candles, vinyl records, and medicines.',
  },
  {
    id: 'pets-children',
    question: 'Is bed bug heat treatment safe for babies, pets, and allergy sufferers?',
    answer:
      'Completely safe. Because our thermal process uses zero pesticides, biocides, or chemical aerosols, there is no toxic residue left on carpets, sheets, or cots. As soon as the room cools back to ambient temperature—usually within an hour of completion—your family and pets can return immediately.',
  },
  {
    id: 'discreet-vans',
    question: 'Do you arrive in unmarked vehicles in Oxford?',
    answer:
      'Yes. Every Oxfordshire Bed Bugs Control service van is completely plain and unmarked with no pest-control branding. Whether you manage a boutique hotel near Beaumont Street, a student HMO on Cowley Road, or a family terrace in Jericho, your privacy is fully protected.',
  },
  {
    id: 'preparation',
    question: 'What preparation do I need to do before your team arrives?',
    answer:
      'Preparation is minimal compared to chemical treatments. Simply remove clutter from floor edges, strip loose bedding for hot washing at 60°C, and place heat-sensitive personal items (aerosols, cosmetics, chocolate, houseplants) in a cool room or vehicle. You do not need to empty wardrobes or throw away your mattress.',
  },
  {
    id: 'areas-covered',
    question: 'Which areas of Oxford and Oxfordshire do you cover?',
    answer:
      'We operate dedicated local dispatch teams across all Oxford postcodes (OX1, OX2, OX3, OX4), including Jericho, Summertown, Headington, Cowley, Botley, Marston, Iffley, and Wolvercote, as well as surrounding towns like Abingdon, Kidlington, Wheatley, and Witney.',
  },
  {
    id: 'guarantee',
    question: 'What does your 12-week clearance guarantee include?',
    answer:
      'Every full-room or whole-property heat treatment comes with a 12-week written guarantee. If any signs of bed bug activity recur within the treated zone during the warranty period, our Oxford technicians return and perform a follow-up inspection and remedial thermal check at zero extra charge.',
  },
];
