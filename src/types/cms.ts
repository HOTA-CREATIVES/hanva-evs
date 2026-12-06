export type ServiceCategory =
  | "Bespoke Weddings"
  | "Corporate Events"
  | "Residential Interiors"
  | "Commercial Interiors"
  | "Stage Production";

export interface PortfolioItem {
  id: string;
  rank: number;
  title: string;
  description: string;
  img: string;
  category: string;
  tags: string[];
  featured?: boolean;
  location?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialItem {
  id: string;
  rank: number;
  name: string;
  description: string;
  workingtitle: string;
  tags: string[];
  portfolioId?: string;
  rating: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type InquiryStatus = "New" | "Contacted" | "Completed";

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  timestamp: string;
  status: InquiryStatus;
  notes?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  img: string;
  rank: number;
  createdAt?: string;
}

export interface SiteSettings {
  phone: string;
  email: string;
  address: string;
  whatsappNumber: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
}
