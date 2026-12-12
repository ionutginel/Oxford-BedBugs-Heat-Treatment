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
    responseTime: '10 mins',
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
      'Rapid 10-minute dispatch from Botley Road for Victorian terraces, canal cottages, and college rooms along Walton Street, Canal Street, and Observatory Street.',
    propertyProfile: 'Victorian Artisan Terraces, Canal Cottages & College Accommodation',
    housingParagraph:
      'Jericho’s tightly packed streets between Walton Street and the Oxford Canal—including Cardigan Street, Cranham Street, Albert Street, and Great Clarendon Street—are dominated by mid-19th-century brick artisan terraces with narrow steep staircases, suspended pine floorboards, and lime-plastered party walls. Basement flats, attic study-bedrooms, and shared postgraduate houses near Worcester College and Somerville College share close party-wall timber joists that let hungry nymphs crawl between adjacent bedrooms.',
    hospitalityParagraph:
      'Along Walton Street, Little Clarendon Street, and neighbouring St Giles, Jericho supports boutique Oxford hotels, period town guesthouses, visiting-fellow flats, and weekend city-break short lets catering to university families and overseas academics. Protecting guest privacy with plain unmarked vans and rapid single-day thermal turnarounds keeps heritage bedrooms open without lingering chemical odours.',
    villagesDispatchParagraph:
      'We reach Jericho in 6 to 10 minutes directly east along Botley Road, Hythe Bridge Street, and Worcester Street from our Unit 2 Botley Road Enterprise Park base (OX2 0AB). We also cover neighbouring central and north-west pockets at the same zero-VAT rates, including Walton Manor (OX2 6), St Giles (OX1 3), Osney Town (OX2 0), Binsey (OX2 0), and the Port Meadow fringe (OX2 6).',
    localChallenge:
      'Original Victorian skirting boards, sash window boxes, and antique brass or timber bedsteads in Jericho retain dozens of hairline crevices within centimetres of sleeping pillows. Because houses sit shoulder-to-shoulder without cavity insulation, pyrethroid aerosols only scatter insects sideways into neighbouring rafters or the room next door.',
    localChallengeExtra:
      'Restricted residents-only parking and narrow front doors mean bulky exterior diesel rigs cannot park outside. Compact electric heaters carried in unmarked cases fit discreetly up two-up two-down Victorian stairs without drawing street attention.',
    howWeTreat:
      'When an infestation is caught early in a single Jericho bedroom, commercial 160°C+ dry steam sanitises upholstered headboards and mattress seams immediately, followed by two-visit residual perimeter protection spaced 14 days apart (£220 for 1 room).',
    howWeTreatExtra:
      'For deep floorboards, adjoining bedrooms, or historic plaster voids, calibrated 56°C electric convective heat verified by wireless probes eradicates adults, nymphs, and concealed eggs in one afternoon, backed by a follow-up inspection and 3-month warranty on 1–4 bed packages.',
    landmarks: ['Walton Street', 'Oxford Canal', 'Port Meadow Edge', 'Worcester College'],
    postcodesCovered: ['OX2 6AA', 'OX2 6BA', 'OX2 6DA', 'OX2 6HA', 'OX2 6JN'],
    coordinates: { lat: 51.7586, lng: -1.2673 },
    mapPoint: { x: 280, y: 205 },
    localStreets: ['Walton Street', 'Kingston Road', 'Observatory Street', 'Great Clarendon Street'],
    nearbySlugs: ['summertown', 'botley', 'wolvercote'],
    localFaqs: [
      {
        question: 'Can technicians park and carry equipment up narrow Jericho terrace stairs?',
        answer:
          'Yes. From Botley Road we reach Jericho in under 10 minutes in unmarked cars or compact vans, bringing portable electric heaters cleanly up narrow Victorian staircases.',
      },
      {
        question: 'Do you cover Walton Manor and St Giles alongside Jericho?',
        answer:
          'Yes. Walton Manor (OX2 6), St Giles (OX1 3), and Binsey (OX2 0) receive identical non-VAT pricing and same-day inspection slots.',
      },
    ],
  },
  {
    slug: 'summertown',
    name: 'Summertown',
    postcode: 'OX2',
    zoneLabel: 'North Oxford · OX2',
    responseTime: '12 mins',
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
      'Family-safe thermal and two-visit steam-chemical remediation along Banbury Road, Woodstock Road, South Parade, and North Oxford residential avenues.',
    propertyProfile: 'Edwardian Townhouses, Family Homes & North Oxford Guesthouses',
    housingParagraph:
      'Summertown’s avenues off Banbury Road and Woodstock Road—including Beech Croft Road, Lathbury Road, Staverton Road, and Oakthorpe Road—are lined with tall three-storey Victorian and Edwardian townhouses, converted luxury top-floor apartments, and modern retirement and professional developments around South Parade. Loft bedrooms, bespoke built-in wardrobes, and wool carpets create multi-level harbourage networks when bed bugs arrive back from overseas trips.',
    hospitalityParagraph:
      'As North Oxford’s main visitor corridor, Banbury Road and Woodstock Road host established family-run guest houses, Oxford conference-centre accommodation, and term-time parent lets serving St Edward’s School and Dragon School. Discreet unmarked attendance and same-day room recovery keep boutique guest suites open without alerting guests or neighbours.',
    villagesDispatchParagraph:
      'Travelling north from Unit 2 Botley Road Enterprise Park (OX2 0AB) via the A34 Peartree link or Woodstock Road puts our specialists in Summertown in 10 to 14 minutes. We serve Sunnymead (OX2 7), Walton Manor (OX2 6), Cutteslowe (OX2 8), Wolvercote (OX2 8), Gosford (OX5 2), and Elsfield (OX3 9) on the exact same fixed rate.',
    localChallenge:
      'Multi-storey Edwardian townhouses often feature high ceilings, ornate timber picture rails, and upholstered sleigh beds where insects migrate vertically into eaves storage if household members carry laundry baskets down to basement utility rooms.',
    localChallengeExtra:
      'Parents with young children and pets frequently ask for methods that sanitise plush cushions, children’s bunks, and reading rugs without soaking delicate fabrics or leaving strong spray smells.',
    howWeTreat:
      'Where signs remain confined to a single guest bed, dry 160°C+ steam combined with our two-visit residual barrier plan (spaced 14 days apart, £220 for 1 room) clears surface bugs and newly hatched nymphs thoroughly.',
    howWeTreatExtra:
      'Across multi-storey Summertown homes and North Oxford guesthouses, high-airflow 56°C thermal circulation paired with 8 wireless probes per room treats mattresses, fitted joinery, and carpet edges simultaneously so families sleep in their beds the same night.',
    landmarks: ['Banbury Road', 'Woodstock Road', 'South Parade', 'St Edward’s School'],
    postcodesCovered: ['OX2 7AE', 'OX2 7DE', 'OX2 7ES', 'OX2 7HN', 'OX2 7PL'],
    coordinates: { lat: 51.7764, lng: -1.2647 },
    mapPoint: { x: 315, y: 120 },
    localStreets: ['Banbury Road', 'South Parade', 'Beech Croft Road', 'Lathbury Road'],
    nearbySlugs: ['jericho', 'wolvercote', 'marston'],
    localFaqs: [
      {
        question: 'Can Summertown guest houses along Banbury Road book discreet single-day clearance?',
        answer:
          'Yes. Our unmarked vans reach OX2 7 in roughly 12 minutes from Botley Road, completing a 56°C Heat cycle between checkout and evening check-in.',
      },
      {
        question: 'Do you also cover Sunnymead, Cutteslowe, and Elsfield from Summertown?',
        answer:
          'Yes—Sunnymead (OX2 7), Cutteslowe (OX2 8), and Elsfield (OX3 9) are all covered with zero callout fee and no VAT.',
      },
    ],
  },
  {
    slug: 'headington',
    name: 'Headington',
    postcode: 'OX3',
    zoneLabel: 'East Oxford · OX3',
    responseTime: '18 mins',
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
      'Rapid 15–20 minute dispatch across London Road, Windmill Road, Old Headington, John Radcliffe Hospital housing, and Headington Quarry.',
    propertyProfile: '1930s Semis, Medical Staff Flats, Quarry Cottages & Student HMOs',
    housingParagraph:
      'Headington spans distinct residential pockets: 1930s bay-fronted semis along Windmill Road and Sandfield Road (`OX3 7`), purpose-built NHS staff accommodation around the John Radcliffe, Churchill, and Nuffield hospitals (`OX3 9` / `OX3 7`), historic coral-rag stone cottages tucked in Headington Quarry (`OX3 8`), and Oxford Brookes student sharers near Gipsy Lane and Warneford Lane (`OX3 0` / `OX3 7`).',
    hospitalityParagraph:
      'Along London Road—the direct coach and bus artery connecting Oxford to Heathrow and Gatwick—guesthouses, B&Bs, and short-stay family apartments accommodate visiting relatives of hospital patients, international Brookes delegates, and locum clinicians. Luggage arriving off airport coaches makes OX3 one of East Oxford’s busiest points for early hitchhiker introductions.',
    villagesDispatchParagraph:
      'Our technicians drive 15 to 20 minutes from Unit 2 Botley Road Enterprise Park (OX2 0AB) via the A40 Northern Bypass or Headington Hill straight into OX3. Surrounding villages and neighbourhoods covered on identical fixed rates include Barton (`OX3 9`), Risinghurst (`OX3 8`), Beckley (`OX3 9`), Woodeaton (`OX3 9`), Stanton St John (`OX33 1`), Forest Hill (`OX33 1`), and Horspath (`OX33 1`).',
    localChallenge:
      'Shift-working nurses, doctors, and busy Brookes tenants cannot wait weeks between repeated chemical appointments while sharing rooms or returning after night shifts.',
    localChallengeExtra:
      'In Quarry cottages and older OX3 semis, uneven internal masonry and built-in alcoves hide small clusters of eggs away from hand-held domestic steamers.',
    howWeTreat:
      'Isolated student bedrooms or single staff flats respond reliably to 160°C+ dry steam paired with two residual chemical visits spaced 14 days apart (£220 for 1 room) to knock out emerging nymphs.',
    howWeTreatExtra:
      'For fast same-day medical-staff or HMO turnaround, our 56°C Heat, Steam & Chemical programme clears walls, bed slats, and mattresses in one 4–6 hour window with timestamped compliance logs and a 3-month written warranty on 1–4 bed homes.',
    landmarks: ['London Road', 'John Radcliffe Hospital', 'Headington Quarry', 'South Park'],
    postcodesCovered: ['OX3 7AA', 'OX3 8BE', 'OX3 9DU', 'OX3 9JH', 'OX3 7LE'],
    coordinates: { lat: 51.7589, lng: -1.2134 },
    mapPoint: { x: 485, y: 215 },
    localStreets: ['London Road', 'Windmill Road', 'Old High Street', 'Headley Way'],
    nearbySlugs: ['marston', 'cowley', 'iffley'],
    localFaqs: [
      {
        question: 'How quickly can you attend hospital housing and London Road B&Bs in OX3?',
        answer:
          'We arrive from Botley Road in around 15 to 20 minutes in plain unmarked vehicles, offering £120 inspections 7 days a week from 07:00 to 21:00.',
      },
      {
        question: 'Do you cover Headington Quarry, Barton, Beckley, and Horspath?',
        answer:
          'Yes—Quarry (OX3 8), Barton (OX3 9), Beckley (OX3 9), Horspath (OX33 1), and Forest Hill (OX33 1) all qualify for fixed VAT-free pricing.',
      },
    ],
  },
  {
    slug: 'cowley',
    name: 'Cowley & East Oxford',
    postcode: 'OX4',
    zoneLabel: 'East Oxford · OX4',
    responseTime: '15 mins',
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
      'Discreet 15-minute Botley Road dispatch for Cowley Road student HMOs, Divinity Road terraces, Temple Cowley flats, and East Oxford B&Bs.',
    propertyProfile: 'Student HMOs, Victorian Red-Brick Terraces & Business-Park Flats',
    housingParagraph:
      'East Oxford and Cowley feature Oxford’s highest concentration of shared student HMOs and multi-let Victorian brick terraces along Cowley Road, Divinity Road, Magdalen Road, and Southfield Road (`OX4 1` / `OX4 2`), alongside 1930s semis in Florence Park and modern apartment blocks around Temple Cowley and Hollow Way (`OX4 2` / `OX4 3`). Shared hallways, flat-pack divans, and second-hand study desks let bed bugs spread rapidly between housemates.',
    hospitalityParagraph:
      'Between Cowley Road and Iffley Road, vibrant independent guest houses, budget hotels, and contractor stays near Oxford Business Park (`OX4 2`) welcome international visitors, festivalgoers, and corporate staff weekly. Plain unmarked vans ensure landlords and accommodation managers resolve sightings quietly without harming online guest ratings.',
    villagesDispatchParagraph:
      'From Unit 2 Botley Road Enterprise Park (OX2 0AB), technicians reach Cowley Road and Temple Cowley in roughly 14 to 18 minutes via Oxpens, The Plain, or the A4142 Southern Bypass. Surrounding OX4 and south-east villages served on identical rates include Littlemore (`OX4 4`), Sandford-on-Thames (`OX4 4`), Blackbird Leys (`OX4 6`), Horspath (`OX33 1`), and Garsington (`OX44 9`).',
    localChallenge:
      'When tenants in a five-bedroom Cowley Road HMO spot bites and move mattresses or laundry between floors, a localised room problem spreads through pipe chases and electrical trunking into adjoining bedrooms within weeks.',
    localChallengeExtra:
      'Managing access across multiple student rooms requires clear coordination with landlords and letting agents—backed by fixed VAT-free pricing from day one.',
    howWeTreat:
      'For single-room outbreaks caught before spreading across a landing, our 160°C+ dry steam and two-visit residual chemical barrier (£220 for 1 room, spaced 14 days apart) treats bed seams and skirting zones affordably.',
    howWeTreatExtra:
      'When multiple bedrooms in an OX4 HMO require single-day eradication with zero callbacks, our Heat, Steam & Chemical packages (£750–£1,650 for 1–4 beds) heat walls, sockets, and divan bases to 56°C, complete with follow-up inspection and a 3-month written warranty.',
    landmarks: ['Cowley Road', 'Magdalen Road', 'Templars Square', 'Florence Park'],
    postcodesCovered: ['OX4 1JA', 'OX4 2EZ', 'OX4 3HT', 'OX4 1UX', 'OX4 2NA'],
    coordinates: { lat: 51.7418, lng: -1.2248 },
    mapPoint: { x: 455, y: 310 },
    localStreets: ['Cowley Road', 'Magdalen Road', 'Between Towns Road', 'Hollow Way'],
    nearbySlugs: ['iffley', 'headington', 'jericho'],
    localFaqs: [
      {
        question: 'Do you treat multi-bedroom student HMOs on Cowley Road and Divinity Road?',
        answer:
          'Yes. We inspect every shared bedroom (£120 fixed survey) and offer both two-visit Steam & Chemical plans and warranted 56°C whole-house Heat programmes.',
      },
      {
        question: 'Which nearby OX4 and OX44 areas do you cover from Cowley?',
        answer:
          'We reach Cowley in 15 minutes from Botley Road and also cover Littlemore (OX4 4), Blackbird Leys (OX4 6), Sandford-on-Thames (OX4 4), and Garsington (OX44 9).',
      },
    ],
  },
  {
    slug: 'botley',
    name: 'Botley & West Oxford',
    postcode: 'OX2',
    zoneLabel: 'West Oxford · OX2',
    responseTime: '5 mins',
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
      'Immediate 5-minute response straight from our Unit 2 Botley Road Enterprise Park base covering Botley, Osney Island, North Hinksey, and West Way.',
    propertyProfile: 'Riverside Cottages, West Way Apartments & Commuter Family Homes',
    housingParagraph:
      'West Oxford and Botley span distinctive housing along Botley Road and Eynsham Road: narrow 19th-century Victorian workers’ terraces tucked onto Osney Island (`OX2 0`), contemporary student and commuter apartments around West Way Square (`OX2 9`), and established 1950s–1970s family semis across North Hinksey and Dean Court (`OX2 9`).',
    hospitalityParagraph:
      'Because Botley Road sits beside Oxford Railway Station and major Westgate coach links, small guesthouses, commuter Airbnbs off Mill Street and Lamarsh Road, and business-traveller hotels near the A34 interchange handle steady weekly luggage arrivals from London, Reading, and international airports.',
    villagesDispatchParagraph:
      'Operating directly from Unit 2, Botley Road Enterprise Park (`OX2 0AB`), our unmarked vehicles arrive anywhere in Botley, Osney Island, or Dean Court within 5 minutes. Nearby West Oxford and Vale villages on the same door-step route include North Hinksey (`OX2 0` / `OX2 9`), South Hinksey (`OX1 5`), Cumnor (`OX2 9`), Farmoor (`OX2 9`), Wytham (`OX2 8`), and Kennington (`OX1 5`).',
    localChallenge:
      'Older Thames-side cottages on Osney Island frequently combine lime-mortared brick walls, exposed beams, and slight seasonal damp near ground-floor joists, where standard aqueous sprays dry slowly without penetrating deep floor voids.',
    localChallengeExtra:
      'In modern West Way apartment blocks, quiet unmarked arrival and battery-safe or electric heating methods prevent disruption to neighbouring flats across shared corridors.',
    howWeTreat:
      'Being just minutes away allows immediate £120 diagnostic checks or prompt single-room Steam & Chemical treatment (£220 across 2 visits spaced 14 days apart) using low-moisture 160°C+ dry steam and targeted perimeter barriers.',
    howWeTreatExtra:
      'When deeper thermal remediation is chosen, calibrated 56°C electric airflow dehumidifies subtle wall pockets safely without warping oak flooring or antique joinery, carrying a follow-up visit and 3-month warranty on 1–4 bed plans.',
    landmarks: ['Botley Road', 'Osney Island', 'West Way Square', 'Oxford Rail Station'],
    postcodesCovered: ['OX2 0HA', 'OX2 9AN', 'OX2 9LP', 'OX2 0HD', 'OX2 9EU'],
    coordinates: { lat: 51.7511, lng: -1.2896 },
    mapPoint: { x: 185, y: 255 },
    localStreets: ['Botley Road', 'West Way', 'East Street (Osney)', 'Eynsham Road'],
    nearbySlugs: ['jericho', 'wolvercote', 'iffley'],
    localFaqs: [
      {
        question: 'How fast can you inspect Osney Island, Botley, or Cumnor addresses?',
        answer:
          'Because our unit sits right on Botley Road Enterprise Park (OX2 0AB), we reach Osney Island, West Way, North Hinksey, and Cumnor (OX2 9) within 5 to 10 minutes.',
      },
      {
        question: 'Is dry steam or 56°C heat safe in riverside Osney cottages?',
        answer:
          'Yes. Controlled dry vapour and gradual convective heating leave zero standing water behind on riverside timber floors.',
      },
    ],
  },
  {
    slug: 'marston',
    name: 'Marston & New Marston',
    postcode: 'OX3',
    zoneLabel: 'North-East Oxford · OX3',
    responseTime: '15 mins',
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
      'Fast 15-minute Botley Road dispatch offering low-odour steam, two-visit chemical, and non-toxic 56°C thermal treatments along Marston Road and Old Marston.',
    propertyProfile: 'Post-War Family Semis, Postgraduate Lets & Old Marston Stone Cottages',
    housingParagraph:
      'Marston divides cleanly between New Marston’s 1930s–1950s semi-detached homes and postgraduate sharers along Marston Road, Cherwell Drive, and Ferry Road (`OX3 0`), and the historic rural village core of Old Marston (`OX3 0`) with 17th-century stone cottages and converted barns beside Elsfield Road. Many family homes feature ground-floor rear extensions and loft conversions with hollow timber boxing.',
    hospitalityParagraph:
      'Situated beside University Parks and within easy walking distance of the John Radcliffe Hospital, Marston houses quiet family-run guesthouses, visiting-researcher self-catering studios, and rural wedding-guest stays near Old Marston pubs. Householders with young families and clinic visitors alike prioritise clean, odourless rooms ready for sleep that evening.',
    villagesDispatchParagraph:
      'Our vehicles reach Marston and Old Marston in 14 to 18 minutes from Unit 2 Botley Road Enterprise Park (OX2 0AB) via the A34/A40 Northern Bypass and Elsfield Way. Nearby Cherwell-valley and north-east Oxfordshire villages served at identical fixed prices include Elsfield (`OX3 9`), Woodeaton (`OX3 9`), Beckley (`OX3 9`), Noke (`OX3 9`), Islip (`OX5 2`), and Barton (`OX3 9`).',
    localChallenge:
      'Families living along Cherwell Drive and Edgeway Road naturally hesitate before spraying wet insecticides across children’s pine bunks, fabric nurseries, or pets’ favourite sofa corners.',
    localChallengeExtra:
      'Meanwhile, older stone walls in Old Marston create deep thermal pockets behind built-in bookshelves and headboard panelling that cold steam wands miss.',
    howWeTreat:
      'Early contained bedroom issues can be treated cleanly via 160°C+ dry steam paired with precision perimeter chemical applications across two visits spaced 14 days apart (£220 for 1 room) to target post-visit egg hatch.',
    howWeTreatExtra:
      'When families prefer pure thermal clearance or multi-room security, our Heat, Steam & Chemical programme monitors 8 wireless thermocouples per room to eliminate every egg and adult bug across bed slats and loft timbers cleanly with a 3-month warranty.',
    landmarks: ['Marston Road', 'Cherwell Drive', 'Old Marston Village', 'University Parks East'],
    postcodesCovered: ['OX3 0EF', 'OX3 0JA', 'OX3 0PG', 'OX3 0QR', 'OX3 0TS'],
    coordinates: { lat: 51.7689, lng: -1.2361 },
    mapPoint: { x: 410, y: 155 },
    localStreets: ['Marston Road', 'Cherwell Drive', 'Ferry Road', 'Elsfield Road'],
    nearbySlugs: ['headington', 'summertown', 'cowley'],
    localFaqs: [
      {
        question: 'Can you treat family bedrooms in Marston without lingering chemical smells?',
        answer:
          'Yes. Dry steam works purely with superheated water vapour, and our 56°C whole-room Heat plans allow families and pets to re-enter rooms the very same evening.',
      },
      {
        question: 'Do you cover Old Marston, Elsfield, Woodeaton, and Beckley?',
        answer:
          'Yes—Old Marston (OX3 0), Elsfield (OX3 9), Woodeaton (OX3 9), Beckley (OX3 9), and Islip (OX5 2) are all within 15–20 minutes of our Botley Road base.',
      },
    ],
  },
  {
    slug: 'iffley',
    name: 'Iffley & Rose Hill',
    postcode: 'OX4',
    zoneLabel: 'South Oxford · OX4',
    responseTime: '14 mins',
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
      'Heritage-conscious 14-minute dispatch from Botley Road serving Iffley Village limestone cottages, Iffley Road townhouses, and Rose Hill family homes.',
    propertyProfile: 'Listed Limestone Cottages, Iffley Road Townhouses & Rose Hill Homes',
    housingParagraph:
      'Iffley combines conservation-area 17th- and 18th-century limestone cottages tucked along Church Way, Mill Lane, and Tree Lane (`OX4 4`) with tall three-storey bay-fronted Victorian townhouses lining Iffley Road (`OX4 1` / `OX4 4`) and brick-built post-war family homes across Rose Hill (`OX4 4`). Historic oak beams, recessed window shutters, and lath-and-plaster walls demand gentle, non-staining treatment methods.',
    hospitalityParagraph:
      'Near Iffley Lock and Henley Avenue, riverside boutique hotels, coaching inns, and Thames Path walkers’ B&Bs experience seasonal spikes during rowing regattas and summer city breaks. Protecting period guest rooms and antique four-poster frames requires discreet unbranded arrival and furniture-safe thermal accuracy.',
    villagesDispatchParagraph:
      'From Unit 2 Botley Road Enterprise Park (OX2 0AB), technicians reach Iffley and Rose Hill in 12 to 16 minutes via Donnington Bridge Road or the A34 Kennington interchange. Surrounding South Oxford villages on our direct route include Littlemore (`OX4 4`), Sandford-on-Thames (`OX4 4`), Kennington (`OX1 5`), Radley (`OX14 3`), Nuneham Courtenay (`OX44 9`), and Toot Baldon (`OX44 9`).',
    localChallenge:
      'Wet chemical foggers or chalky dusts cannot penetrate deep stone mortar fissures in Iffley Village cottages and risk staining limewash or historic oak joinery around sleeping alcoves.',
    localChallengeExtra:
      'Meanwhile, tall four-room shared townhouses along Iffley Road often host visiting students or short-let guests whose luggage introduces resilient strains requiring more than a single aerosol spray.',
    howWeTreat:
      'For single bedrooms or early signs in Rose Hill and Iffley Road flats, 160°C+ dry steam paired with targeted two-visit residual perimeter protection (14 days apart, £220 for 1 room) sanitises mattresses without soaking historic floors.',
    howWeTreatExtra:
      'Where heritage beams, panelled alcoves, or whole properties need verified clearance, we raise temperatures gradually along safe ramp-up curves to 54°C–58°C using multi-zone probes—eliminating hidden eggs in one afternoon with a 3-month warranty on 1–4 bed packages.',
    landmarks: ['Iffley Village', 'Iffley Lock', 'Iffley Road', 'Rose Hill Oval'],
    postcodesCovered: ['OX4 4EF', 'OX4 4HN', 'OX4 4SJ', 'OX4 1EA', 'OX4 4HT'],
    coordinates: { lat: 51.7294, lng: -1.2389 },
    mapPoint: { x: 380, y: 375 },
    localStreets: ['Iffley Road', 'Church Way', 'Henley Avenue', 'The Oval'],
    nearbySlugs: ['cowley', 'botley', 'headington'],
    localFaqs: [
      {
        question: 'Will heat treatment harm lime plaster or antique oak beds in Iffley Village?',
        answer:
          'No. We programme gradual warm-up slopes and place wireless sensors directly on delicate woodwork so temperatures stay safely calibrated for period interiors.',
      },
      {
        question: 'Do you cover Littlemore, Sandford-on-Thames, and Kennington alongside Iffley?',
        answer:
          'Yes. Reaching OX4 4 from Botley Road takes under 15 minutes, and Littlemore, Sandford-on-Thames, and Kennington (OX1 5) carry zero extra travel charges.',
      },
    ],
  },
  {
    slug: 'wolvercote',
    name: 'Wolvercote & Cutteslowe',
    postcode: 'OX2',
    zoneLabel: 'North Oxford · OX2',
    responseTime: '12 mins',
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
      'Direct 12-minute A34 dispatch from Botley Road serving Upper and Lower Wolvercote, Wolvercote Mill, Godstow Road, and Cutteslowe estates.',
    propertyProfile: 'Detached Family Homes, Wolvercote Mill Estates & Village Cottages',
    housingParagraph:
      'Wolvercote and Cutteslowe span leafy detached residences along Mere Road and Woodstock Road North (`OX2 8`), stone cottages bordering Port Meadow and Wolvercote Green (`OX2 8`), modern family homes on the Wolvercote Paper Mill development, and 1930s semi-detached streets beside Cutteslowe Park (`OX2 7` / `OX2 8`). Larger four-bedroom floorplans with spare guest suites and upholstered cinema rooms allow quiet infestations to go unnoticed until bites escalate.',
    hospitalityParagraph:
      'Sitting right next to Port Meadow, the Thames towpath at Godstow Lock, and the A34/A40 Peartree commuter gateway, Lower Wolvercote and Peartree host country coaching pubs with letting bedrooms, canal-side holiday cottages, and busy business-traveller hotels near Oxford Parkway.',
    villagesDispatchParagraph:
      'From Unit 2 Botley Road Enterprise Park (OX2 0AB), technicians head north straight up the A34 in just 10 to 13 minutes to reach Godstow Road and Wolvercote Roundabout. Nearby villages and hamlets served from this north-west corridor include Wytham (`OX2 8`), Yarnton (`OX5 1`), Begbroke (`OX5 1`), Cassington (`OX29 4`), Gosford (`OX5 2`), and Bladon (`OX20 1`).',
    localChallenge:
      'When bed bugs enter a guest suite or sofa bed after family holidays, carrying throws or cushions into downstairs lounges spreads insects across deep-buttoned armchairs as well as bedroom divans.',
    localChallengeExtra:
      'Modern insulated townhouses in Wolvercote Mill feature tight skirting junctions and fitted wardrobes where DIY sprays fail to reach behind fixed drawers.',
    howWeTreat:
      'Contained single bedrooms or spare suites are cleared cleanly via 160°C+ dry vapour and two scheduled residual perimeter visits spaced 14 days apart (£220 for 1 room), keeping beds and fitted furnishings completely intact.',
    howWeTreatExtra:
      'For whole-floor coverage across detached family homes and Cutteslowe guesthouses, our 56°C Heat, Steam & Chemical plan sanitises sofas, bookshelves, wardrobes, and mattresses in one afternoon with a follow-up visit and 3-month written warranty.',
    landmarks: ['Wolvercote Green', 'Port Meadow North', 'Cutteslowe Park', 'Godstow Road'],
    postcodesCovered: ['OX2 8AA', 'OX2 8BA', 'OX2 8PP', 'OX2 8TH', 'OX2 8NS'],
    coordinates: { lat: 51.7875, lng: -1.2812 },
    mapPoint: { x: 225, y: 80 },
    localStreets: ['Godstow Road', 'Mere Road', 'Woodstock Road North', 'Kendal Crescent'],
    nearbySlugs: ['summertown', 'jericho', 'botley'],
    localFaqs: [
      {
        question: 'Can you treat living-room sofas as well as upstairs bedrooms in Wolvercote?',
        answer:
          'Yes. We inspect upholstered lounge suites alongside bedrooms during a £120 survey and treat fabric furniture safely with dry steam or 56°C thermal cycles.',
      },
      {
        question: 'Do you cover Wytham, Yarnton, and Begbroke via Peartree?',
        answer:
          'Yes—Wytham (OX2 8), Yarnton (OX5 1), Begbroke (OX5 1), and Cassington (OX29 4) are all 10–15 minutes from our Botley Road unit with zero callout fee.',
      },
    ],
  },
];

export const OXFORD_AREAS: OxfordArea[] = [...OXFORDSHIRE_AREAS, ...OXFORD_CITY_DISTRICTS];

export function getAreaBySlug(slug: string): OxfordArea | undefined {
  return OXFORD_AREAS.find((area) => area.slug === slug);
}
