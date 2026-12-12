import type { OxfordArea } from './areaTypes.ts';
import { OXFORDSHIRE_TOWNS_PART_1 } from './oxfordshireTowns.ts';
import { OXFORDSHIRE_TOWNS_PART_2 } from './oxfordshireTownsPart2.ts';

export type { AreaFaqItem, OxfordArea } from './areaTypes.ts';

export const OXFORDSHIRE_AREAS: OxfordArea[] = [
  ...OXFORDSHIRE_TOWNS_PART_1,
  ...OXFORDSHIRE_TOWNS_PART_2,
];

export const OXFORD_CITY_DISTRICTS: OxfordArea[] = [
  {
    slug: 'jericho',
    name: 'Jericho',
    postcode: 'OX2',
    zoneLabel: 'Central-North Oxford · OX2',
    responseTime: '25 mins',
    metaTitle: 'Bed Bug Control Jericho | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Bed bug steam, chemical & heat treatment in Jericho, Oxford (OX2). Inspection £120, Steam & Chemical from £220, or Heat plans with a 3-month warranty.',
    keywords: [
      'bed bug control Jericho',
      'bed bug treatment Jericho OX2',
      'bed bug heat treatment Jericho Oxford',
      'Walton Street bed bug pest control',
      'Oxford OX2 bed bugs',
    ],
    h1: 'Bed Bug Heat Treatment in Jericho, Oxford',
    heroSummary:
      'Discreet, unmarked-van steam, chemical, and 56°C thermal bed bug treatments across Walton Street, Canal Street, and Cardigan Street.',
    propertyProfile: 'Victorian Terraces, Canal Cottages & College Guest Suites',
    localChallenge:
      'Jericho’s dense rows of 19th-century brick terraces and narrow party-wall joists allow bed bugs to migrate easily between adjoining bedrooms, floorboards, and timber sash frames. Traditional chemical sprays struggle to reach deep behind original skirting boards or inside antique wooden bed frames without multiple disruptive visits.',
    howWeTreat:
      'Our Jericho thermal teams deploy compact electric convective heaters and remote wireless temperature probes tailored for narrow Victorian rooms and limited street parking. By gradually raising core room and cavity temperatures to 56°C for a sustained 90-minute dwell window, we eradicate adults, nymphs, and eggs inside plaster cracks and timber voids in a single day.',
    landmarks: ['Walton Street', 'Oxford Canal', 'Port Meadow Edge', 'Worcester College'],
    postcodesCovered: ['OX2 6AA', 'OX2 6BA', 'OX2 6DA', 'OX2 6HA', 'OX2 6JN'],
    coordinates: { lat: 51.7586, lng: -1.2673 },
    mapPoint: { x: 280, y: 205 },
    localStreets: ['Walton Street', 'Kingston Road', 'Observatory Street', 'Great Clarendon Street'],
    nearbySlugs: ['summertown', 'botley', 'wolvercote'],
  },
  {
    slug: 'summertown',
    name: 'Summertown',
    postcode: 'OX2',
    zoneLabel: 'North Oxford · OX2',
    responseTime: '30 mins',
    metaTitle: 'Bed Bug Control Summertown | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Specialist bed bug heat treatment in Summertown, North Oxford (OX2). Safe 56°C single-day elimination for family townhouses, apartments & guesthouses.',
    keywords: [
      'bed bug control Summertown',
      'bed bug treatment Summertown OX2',
      'bed bug heat treatment North Oxford',
      'Banbury Road bed bug control',
      'Summertown pest control bed bugs',
    ],
    h1: 'Bed Bug Heat Treatment in Summertown, Oxford',
    heroSummary:
      'Family-safe, single-visit thermal remediation along Banbury Road, Woodstock Road, and North Oxford residential avenues.',
    propertyProfile: 'Edwardian Townhouses, Family Homes & Boutique Guesthouses',
    localChallenge:
      'Summertown’s spacious multi-storey Edwardian townhouses, loft conversions, and busy Banbury Road guesthouses frequently experience bed bug introductions from international travel and school visitors. Large upholstered headboards, fitted wardrobes, and deep-pile carpets provide dozens of sheltered harbourage sites where liquid insecticides leave lingering odours.',
    howWeTreat:
      'Using high-airflow convective blowers and wireless thermocouples embedded deep inside mattress tufts, carpet edges, and eaves cupboards, we create uniform lethal heat circulation across every floor. Rooms cool safely by early evening so families and guests can sleep in their own beds the very same night with zero chemical exposure.',
    landmarks: ['Banbury Road', 'Woodstock Road', 'South Parade', 'St Edward’s School'],
    postcodesCovered: ['OX2 7AE', 'OX2 7DE', 'OX2 7ES', 'OX2 7HN', 'OX2 7PL'],
    coordinates: { lat: 51.7764, lng: -1.2647 },
    mapPoint: { x: 315, y: 120 },
    localStreets: ['Banbury Road', 'South Parade', 'Beech Croft Road', 'Lathbury Road'],
    nearbySlugs: ['jericho', 'wolvercote', 'marston'],
  },
  {
    slug: 'headington',
    name: 'Headington',
    postcode: 'OX3',
    zoneLabel: 'East Oxford · OX3',
    responseTime: '30 mins',
    metaTitle: 'Bed Bug Control Headington | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Fast bed bug steam, chemical & heat treatment in Headington, Oxford (OX3). Ideal for medical staff housing, student lets & family homes. 3-month Heat warranty.',
    keywords: [
      'bed bug control Headington',
      'bed bug treatment Headington OX3',
      'bed bug heat treatment Headington',
      'Oxford OX3 bed bug pest control',
      'Headington student HMO bed bugs',
    ],
    h1: 'Bed Bug Heat Treatment in Headington, Oxford',
    heroSummary:
      'Rapid single-day thermal eradication near London Road, John Radcliffe Hospital, and Oxford Brookes campuses.',
    propertyProfile: '1930s Semis, Hospital Staff Accommodation & Student HMOs',
    localChallenge:
      'With high residential turnover around the John Radcliffe Hospital, Churchill Hospital, and Oxford Brookes University, Headington sees frequent bed bug transfers via luggage and second-hand furniture. Shift workers and landlords cannot afford three or four weeks of repeated chemical spraying cycles and evacuated bedrooms.',
    howWeTreat:
      'We deliver complete thermal clearance in a single scheduled 5-hour window, eliminating every life stage including pyrethroid-resistant eggs. Our discreet unmarked vehicles park seamlessly on residential streets off London Road and Old Road, and every landlord receives a timestamped thermal log certificate verifying 56°C treatment compliance.',
    landmarks: ['London Road', 'John Radcliffe Hospital', 'Headington Shark', 'South Park'],
    postcodesCovered: ['OX3 7AA', 'OX3 8BE', 'OX3 9DU', 'OX3 9JH', 'OX3 7LE'],
    coordinates: { lat: 51.7589, lng: -1.2134 },
    mapPoint: { x: 485, y: 215 },
    localStreets: ['London Road', 'Windmill Road', 'Old High Street', 'Headley Way'],
    nearbySlugs: ['marston', 'cowley', 'iffley'],
  },
  {
    slug: 'cowley',
    name: 'Cowley & East Oxford',
    postcode: 'OX4',
    zoneLabel: 'East Oxford · OX4',
    responseTime: '25 mins',
    metaTitle: 'Bed Bug Control Cowley | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Guaranteed bed bug heat treatment in Cowley and East Oxford (OX4). Single-visit thermal clearance for HMOs, flats & shared terraces on Cowley Road.',
    keywords: [
      'bed bug control Cowley',
      'bed bug treatment East Oxford OX4',
      'Cowley Road HMO bed bug control',
      'bed bug heat treatment OX4',
      'student housing bed bugs Oxford',
    ],
    h1: 'Bed Bug Heat Treatment in Cowley & East Oxford',
    heroSummary:
      'High-efficiency thermal remediation for Cowley Road HMOs, shared terraces, and Iffley-corridor apartments.',
    propertyProfile: 'Shared Student HMOs, Victorian Terraces & Modern Flats',
    localChallenge:
      'Cowley Road, Magdalen Road, and Temple Cowley feature densely occupied HMOs and terraced rentals where bed bugs often spread between adjacent bedrooms via electrical trunking and shared staircases. Over-the-counter aerosols typically scatter insects deeper into neighbouring rooms rather than solving the infestation.',
    howWeTreat:
      'Our Cowley response unit isolates and heat-treats affected bedrooms simultaneously while sealing perimeter airflow pathways with high-temperature fans. Digital sensors placed behind sockets, bed slats, and wardrobe backs confirm lethal 52°C–60°C penetration so tenants return to bug-free rooms the same evening.',
    landmarks: ['Cowley Road', 'Magdalen Road', 'Templars Square', 'Florence Park'],
    postcodesCovered: ['OX4 1JA', 'OX4 2EZ', 'OX4 3HT', 'OX4 1UX', 'OX4 2NA'],
    coordinates: { lat: 51.7418, lng: -1.2248 },
    mapPoint: { x: 455, y: 310 },
    localStreets: ['Cowley Road', 'Magdalen Road', 'Between Towns Road', 'Hollow Way'],
    nearbySlugs: ['iffley', 'headington', 'jericho'],
  },
  {
    slug: 'botley',
    name: 'Botley & West Oxford',
    postcode: 'OX2',
    zoneLabel: 'West Oxford · OX2',
    responseTime: '20 mins',
    metaTitle: 'Bed Bug Control Botley | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Trusted bed bug steam, chemical & heat treatment in Botley, Osney Island & West Oxford (OX2). Inspection £120, treatments from £220 with 3-month Heat warranty.',
    keywords: [
      'bed bug control Botley',
      'bed bug treatment West Oxford OX2',
      'Osney Island bed bug control',
      'Botley bed bug heat treatment',
      'pest control Botley Oxford',
    ],
    h1: 'Bed Bug Heat Treatment in Botley & West Oxford',
    heroSummary:
      'Fast local dispatch across Botley Road, Osney Island, North Hinksey, and West Way apartments.',
    propertyProfile: 'Riverside Terraces, Modern Flats & Commuter Homes',
    localChallenge:
      'Proximity to Oxford Rail Station and the A34 commuter corridor makes Botley and Osney Island particularly vulnerable to luggage-borne bed bugs. Older riverside cottages along Osney often retain subtle dampness inside wall cavities, which slows standard contact sprays and requires deep convective drying heat.',
    howWeTreat:
      'Positioned just minutes from West Way, our technicians set up sealed multi-zone thermal circuits that gently dehumidify and heat rooms to 56°C without warping timber floors. Every mattress, sofa, and bedside drawer is treated in situ, saving homeowners the cost of replacing expensive bedroom furniture.',
    landmarks: ['Botley Road', 'Osney Island', 'West Way Square', 'Oxford Rail Station'],
    postcodesCovered: ['OX2 0HA', 'OX2 9AN', 'OX2 9LP', 'OX2 0HD', 'OX2 9EU'],
    coordinates: { lat: 51.7511, lng: -1.2896 },
    mapPoint: { x: 185, y: 255 },
    localStreets: ['Botley Road', 'West Way', 'East Street (Osney)', 'Eynsham Road'],
    nearbySlugs: ['jericho', 'wolvercote', 'iffley'],
  },
  {
    slug: 'marston',
    name: 'Marston & New Marston',
    postcode: 'OX3',
    zoneLabel: 'North-East Oxford · OX3',
    responseTime: '30 mins',
    metaTitle: 'Bed Bug Control Marston | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Professional bed bug steam, chemical & 56°C heat treatment in Marston & New Marston, Oxford (OX3). Non-VAT prices from £220 and 3-month warranty on Heat plans.',
    keywords: [
      'bed bug control Marston',
      'bed bug treatment New Marston OX3',
      'bed bug heat treatment Marston Oxford',
      'Old Marston pest control',
      'Oxford OX3 bed bugs',
    ],
    h1: 'Bed Bug Heat Treatment in Marston & New Marston',
    heroSummary:
      'Odourless, non-toxic thermal pest elimination along Marston Road, Cherwell Drive, and Old Marston village.',
    propertyProfile: 'Postgraduate Lets, Semi-Detached Homes & Village Cottages',
    localChallenge:
      'Marston’s family homes and postgraduate shared lets along Marston Road and Ferry Road frequently contain timber-framed extensions and built-in cupboards where eggs survive amateur steaming. Families with young children and pets rightly want to avoid lingering neurotoxic pesticide residues in sleeping areas.',
    howWeTreat:
      'We apply pure dry convective heat monitored by 8 wireless probes per room, leaving zero chemical film on bedding, toys, or carpets. A thorough post-treatment thermal verification scan ensures every bed frame joint and skirting crevice has reached certified lethal temperature.',
    landmarks: ['Marston Road', 'Cherwell Drive', 'Old Marston Village', 'University Parks East'],
    postcodesCovered: ['OX3 0EF', 'OX3 0JA', 'OX3 0PG', 'OX3 0QR', 'OX3 0TS'],
    coordinates: { lat: 51.7689, lng: -1.2361 },
    mapPoint: { x: 410, y: 155 },
    localStreets: ['Marston Road', 'Cherwell Drive', 'Ferry Road', 'Elsfield Road'],
    nearbySlugs: ['headington', 'summertown', 'cowley'],
  },
  {
    slug: 'iffley',
    name: 'Iffley & Rose Hill',
    postcode: 'OX4',
    zoneLabel: 'South Oxford · OX4',
    responseTime: '30 mins',
    metaTitle: 'Bed Bug Control Iffley | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Professional bed bug heat treatment in Iffley Village, Iffley Road & Rose Hill, Oxford (OX4). Single-visit heritage-safe thermal control with warranty.',
    keywords: [
      'bed bug control Iffley',
      'bed bug treatment Rose Hill OX4',
      'Iffley Road bed bug heat treatment',
      'heritage cottage bed bugs Oxford',
      'Oxford OX4 pest control',
    ],
    h1: 'Bed Bug Heat Treatment in Iffley & Rose Hill',
    heroSummary:
      'Heritage-conscious thermal bed bug clearance for Iffley Village cottages, Iffley Road townhouses, and Rose Hill residences.',
    propertyProfile: 'Limestone Village Cottages, Victorian Terraces & Family Homes',
    localChallenge:
      'Period cottages in Iffley Village and tall three-storey houses along Iffley Road feature uneven stone walls, exposed beams, and panelled alcoves where bed bugs tuck deep out of sight. Chemical dusts wash away or stain historic lime plaster and cannot penetrate deep timber splits.',
    howWeTreat:
      'Our technicians carefully manage heat ramp-up curves to protect historic woodwork and lime plaster while driving lethal 54°C–58°C air into deep masonry joints and headboard crevices. Within a single afternoon, the entire infestation—including hidden eggs—is neutralised cleanly.',
    landmarks: ['Iffley Village', 'Iffley Lock', 'Iffley Road', 'Rose Hill Oval'],
    postcodesCovered: ['OX4 4EF', 'OX4 4HN', 'OX4 4SJ', 'OX4 1EA', 'OX4 4HT'],
    coordinates: { lat: 51.7294, lng: -1.2389 },
    mapPoint: { x: 380, y: 375 },
    localStreets: ['Iffley Road', 'Church Way', 'Henley Avenue', 'The Oval'],
    nearbySlugs: ['cowley', 'botley', 'headington'],
  },
  {
    slug: 'wolvercote',
    name: 'Wolvercote & Cutteslowe',
    postcode: 'OX2',
    zoneLabel: 'North Oxford · OX2',
    responseTime: '30 mins',
    metaTitle: 'Bed Bug Control Wolvercote | Oxfordshire Bed Bugs Control',
    metaDescription:
      'Reliable bed bug steam, chemical & heat treatment in Wolvercote and Cutteslowe, Oxford (OX2). Unmarked vehicles, non-VAT prices & 3-month Heat warranty.',
    keywords: [
      'bed bug control Wolvercote',
      'bed bug treatment Cutteslowe OX2',
      'bed bug heat treatment North Oxford',
      'Godstow Road bed bugs',
      'Oxford OX2 pest control',
    ],
    h1: 'Bed Bug Heat Treatment in Wolvercote & Cutteslowe',
    heroSummary:
      'Complete same-day thermal eradication across Upper Wolvercote, Lower Wolvercote, and the Cutteslowe Park corridor.',
    propertyProfile: 'Detached Family Residences, Modern Estates & Character Cottages',
    localChallenge:
      'Homes across Wolvercote, Godstow Road, and Cutteslowe often feature multi-room layouts, spare guest bedrooms, and upholstered cinema/living seating where early infestations go unnoticed until bites multiply. Long chemical quarantines disrupt busy family schedules.',
    howWeTreat:
      'We inspect adjoining bedrooms and living-room sofas using high-sensitivity thermal diagnostics before running a balanced whole-zone convective heat cycle. Everything stays in the room—bookshelves, wardrobes, and mattresses are sanitised simultaneously with zero toxic residue.',
    landmarks: ['Wolvercote Green', 'Port Meadow North', 'Cutteslowe Park', 'Godstow Road'],
    postcodesCovered: ['OX2 8AA', 'OX2 8BA', 'OX2 8PP', 'OX2 8TH', 'OX2 8NS'],
    coordinates: { lat: 51.7875, lng: -1.2812 },
    mapPoint: { x: 225, y: 80 },
    localStreets: ['Godstow Road', 'Mere Road', 'Woodstock Road North', 'Kendal Crescent'],
    nearbySlugs: ['summertown', 'jericho', 'botley'],
  },
];

export const OXFORD_AREAS: OxfordArea[] = [...OXFORDSHIRE_AREAS, ...OXFORD_CITY_DISTRICTS];

export function getAreaBySlug(slug: string): OxfordArea | undefined {
  return OXFORD_AREAS.find((area) => area.slug === slug);
}
