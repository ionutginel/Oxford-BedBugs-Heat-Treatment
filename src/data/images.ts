export interface ImageAssetMeta {
  src: string;
  width: number;
  height: number;
  alt: string;
  description: string;
}

export const BRAND_LOGO_META: ImageAssetMeta = {
  src: '/assets/aistudio/logo_14b8adfc.png',
  width: 300,
  height: 113,
  alt: 'Oxfordshire Bed Bugs Control logo',
  description:
    'Oxfordshire Bed Bugs Control emblem featuring the company name for Oxford bed bug dry steam, chemical, and 56°C heat treatment specialists.',
};

export const OG_SHARE_IMAGE_META: ImageAssetMeta = {
  src: '/og-share.jpg',
  width: 1200,
  height: 630,
  alt: 'Oxfordshire Bed Bugs Control technician setting up bed bug treatment equipment in an Oxford bedroom',
  description:
    'Social preview card showing an Oxfordshire Bed Bugs Control specialist configuring convective heating equipment for same-day bed bug eradication in Oxford.',
};

export const SITE_IMAGES = {
  heroHeatMachine: {
    src: '/images/hero_heat_machine_1796819964669.webp',
    width: 1200,
    height: 896,
    alt: 'Technician wearing black gloves adjusting a commercial convective bed bug heater and air duct in an Oxford bedroom',
    description:
      'Oxfordshire Bed Bugs Control technician setting digital temperature controls on an electric convective heater with insulated ducting inside a residential bedroom in Oxford.',
  },
  processThermalMonitoring: {
    src: '/images/process_thermal_monitoring_1796816456313.webp',
    width: 1200,
    height: 896,
    alt: 'Pest control technician inspecting a bedroom skirting board using a handheld thermal imaging camera and tablet',
    description:
      'Live thermal imaging inspection along bedroom skirting boards and bed perimeters to locate hidden bed bug harbourages and verify uniform heat distribution.',
  },
  oxfordArchitecturalAreas: {
    src: '/images/oxford_architectural_areas_1796816455190.webp',
    width: 1080,
    height: 603,
    alt: 'Tree-lined Summertown residential street with honey-limestone Victorian terraces in Oxford',
    description:
      'Residential Victorian and Edwardian terraced homes in Summertown, Oxford, covered daily by discreet unmarked Oxfordshire Bed Bugs Control vehicles across OX1–OX4.',
  },
  blogHeatVsChemical: {
    src: '/images/blog_heat_vs_chemical_1796816456035.webp',
    width: 1200,
    height: 896,
    alt: 'Bright Oxford bedroom with oak bed frame and crisp white bedding after professional bed bug treatment',
    description:
      'Clear, ready-to-sleep Oxford bedroom with solid timber bed frame and laundered cotton linen after combined dry steam, residual chemical, and heat treatment.',
  },
  blogHotelHospitality: {
    src: '/images/blog_hotel_hospitality_1796816456057.webp',
    width: 1200,
    height: 896,
    alt: 'Boutique Oxford hotel guest room with stone mullion windows overlooking historic university spires',
    description:
      'Central Oxford hotel suite with period sash and mullion windows returned to paying guests the same evening following discreet single-day thermal bed bug clearance.',
  },
  blogMattressInspection: {
    src: '/images/blog_mattress_inspection_1796816456051.webp',
    width: 1200,
    height: 896,
    alt: 'Close-up of a technician shining a metallic LED torch along white mattress piping and wooden bed slats',
    description:
      'Detailed torch inspection of stitched mattress seams and timber bed slats to identify early bed bug faecal spots, shed skins, and hidden eggs.',
  },
  heroThermalTreatment: {
    src: '/images/hero_thermal_treatment_1796816454336.webp',
    width: 1376,
    height: 768,
    alt: 'Sunlit Oxford period bedroom fitted with a convective room heater and twin digital temperature monitors by the bed',
    description:
      'Convective heating unit and dual wireless temperature gauges monitoring bedroom heat levels alongside an oak bed frame in an Oxford property.',
  },
} as const satisfies Record<string, ImageAssetMeta>;

export type BlogIllustrationVariant = 'hmo' | 'prep' | 'resistance' | 'steam';

export const BLOG_ILLUSTRATION_META: Record<
  BlogIllustrationVariant,
  { alt: string; description: string }
> = {
  hmo: {
    alt: 'Diagram showing multi-room 56°C convective heat isolation between Room A, central Room B, and Room C in an Oxford HMO',
    description:
      'Multi-room convective isolation prevents bed bug migration through shared walls and pipework between adjoining HMO bedrooms.',
  },
  prep: {
    alt: 'Three-step homeowner preparation checklist diagram for Oxford bed bug heat treatment',
    description:
      'Pre-treatment airflow preparation allows uniform 56°C saturation in under 20 minutes: remove aerosols, launder sheets at 60°C, and leave furniture in place.',
  },
  resistance: {
    alt: 'Comparison graph showing 100% bed bug eradication with 56°C heat versus 25% knockdown from pyrethroid spray',
    description:
      'Thermodynamic protein denaturation at 56°C achieves full lethality where bed bugs have developed genetic resistance to chemical sprays.',
  },
  steam: {
    alt: 'Thermal cross-section diagram showing 56°C heat waves reaching deep inside a pocket-sprung mattress core',
    description:
      'Whole-room thermal equilibrium eliminates cool pockets inside deep mattress seams and hardwood bed joints where handheld spot steamers fail.',
  },
};

const IMAGE_BY_SRC = new Map<string, ImageAssetMeta>([
  [BRAND_LOGO_META.src, BRAND_LOGO_META],
  [OG_SHARE_IMAGE_META.src, OG_SHARE_IMAGE_META],
  ...Object.values(SITE_IMAGES).map((item) => [item.src, item] as const),
]);

export function getImageAssetMeta(src: string): ImageAssetMeta | undefined {
  return IMAGE_BY_SRC.get(src);
}
