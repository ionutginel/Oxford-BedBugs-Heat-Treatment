export interface AreaFaqItem {
  question: string;
  answer: string;
}

export interface OxfordArea {
  slug: string;
  name: string;
  postcode: string;
  zoneLabel: string;
  responseTime: string;
  isPrimaryTown?: boolean;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  heroSummary: string;
  propertyProfile: string;
  housingParagraph: string;
  hospitalityParagraph: string;
  villagesDispatchParagraph: string;
  localChallenge: string;
  localChallengeExtra?: string;
  howWeTreat: string;
  howWeTreatExtra?: string;
  landmarks: string[];
  postcodesCovered: string[];
  coordinates: { lat: number; lng: number };
  mapPoint: { x: number; y: number };
  localStreets: string[];
  nearbySlugs: string[];
  localFaqs?: AreaFaqItem[];
}
