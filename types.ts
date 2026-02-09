
export interface CarModel {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
  threeSixtyImages?: string[]; // Array of image URLs for rotation
}

export interface EnquiryFormData {
  name: string;
  email: string;
  mobile: string;
  model: string;
  location: string;
  finance_required: string;
  exchange_required: string;
  buying_timeline: string;
  agreed: boolean;
}

export enum PurchaseTimeline {
  WITHIN_1_MONTH = 'Within 1 month',
  NEXT_MONTH = 'Next month',
  WITHIN_3_MONTHS = 'Within 3 months',
}
