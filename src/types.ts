export type PageRoute = 
  | 'home' 
  | 'solutions' 
  | 'bundle-detail'
  | 'why-solarkit' 
  | 'how-it-works' 
  | 'knowledge' 
  | 'faq' 
  | 'contact';

export type SolutionTier = 
  | 'all'
  | 'personal' 
  | 'home' 
  | 'battery' 
  | 'business' 
  | 'custom';

export interface ConfigOption {
  id: string;
  name: string;
  priceDelta?: number; // In Naira or label
  description?: string;
}

export interface ConfigGroup {
  id: string;
  label: string;
  options: ConfigOption[];
  defaultOptionId: string;
}

export interface SolarBundle {
  id: string;
  name: string;
  badge: string;
  tier: SolutionTier;
  capacity: string;
  targetUser: string;
  idealFor: string[];
  startingPrice: number; // in NGN
  maxPrice: number; // in NGN
  whatsIncluded: string[];
  whatsNotIncluded: string[];
  configGroups?: ConfigGroup[];
  imageUrl?: string;
  images?: string[];
  verifiedDispatchVideoUrl?: string;
  dispatchCount: number;
  popular?: boolean;
}

export interface ProblemEntryPoint {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  recommendedBundleId: string;
  typicalLoad: string[];
  estimatedCostRange: string;
}

export interface DispatchLog {
  id: string;
  destinationState: string;
  destinationPark: string;
  bundleName: string;
  dispatchDate: string;
  status: 'Dispatched' | 'Arrived at Park' | 'Verified & Paid' | 'Testing on Bench';
  videoThumbnail: string;
  customerNote?: string;
}

export interface FAQItem {
  id: string;
  category: 'delivery' | 'testing' | 'payment' | 'warranty' | 'technical';
  question: string;
  answer: string;
}

export interface ParkLocation {
  state: string;
  city: string;
  parkName: string;
  transitHours: string;
  deliveryFeeEstimate: string;
}
