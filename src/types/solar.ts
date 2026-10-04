export interface UtilityProvider {
  id: string;
  name: string;
  region: string;
  avgRatePerKwh: number; // e.g. 0.16 $/kWh
  buybackAvailable: boolean;
}

export interface SolarProject {
  id: string;
  title: string;
  location: string;
  systemSizeKw: number;
  panelCount: number;
  batteryInfo?: string;
  annualSavings: number;
  category: 'residential' | 'commercial' | 'battery';
  image: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  system: string;
  quote: string;
  date: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'financial' | 'roofing' | 'technical';
}

export interface QuoteFormData {
  propertyType: 'residential' | 'commercial';
  streetAddress: string;
  zipCode: string;
  monthlyBill: number;
  utilityProvider: string;
  roofAge: 'under-5' | '5-15' | 'over-15' | 'unsure';
  needsRoofAssessment: boolean;
  batteryBackup: 'yes-whole-home' | 'yes-essentials' | 'solar-only' | 'considering';
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}
