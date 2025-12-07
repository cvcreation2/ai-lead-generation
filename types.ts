export enum OutputType {
  EMAIL_LIST = "Email List & Personas",
  OUTREACH_SCRIPTS = "Outreach Scripts",
  BUSINESS_LEADS = "Business Lead Profiles",
  OFFER_IDEAS = "Offer & Strategy"
}

export interface LeadProfile {
  businessName: string;
  businessType: string;
  painPoints: string;
  needs: string;
}

export interface GeneratedContent {
  leads: LeadProfile[];
  emailScript: string;
  coldCallScript: string;
  offerRecommendation: string;
  headlines: string[];
}

export interface FormData {
  industry: string;
  location: string;
  outputType: OutputType;
}

export interface ApiResponse {
  success: boolean;
  data?: GeneratedContent;
  error?: string;
}