import type {
  GalleryItem,
  InquiryItem,
  PortfolioItem,
  SiteSettings,
  TestimonialItem,
} from "../types/cms";

export const DEFAULT_PORTFOLIOS: PortfolioItem[] = [
  {
    id: "portfolio-1",
    rank: 1,
    title: "Grand Telugu Wedding Mandap & Stage",
    description:
      "Bespoke floral arches, suspended brass lamps, and warm scenographic lighting crafted for a coastal Andhra wedding celebration.",
    img: "/assets/hero_telugu_wedding.png",
    category: "Bespoke Weddings",
    tags: ["Bespoke Weddings", "Stage Decor", "Lighting"],
    featured: true,
    location: "Bhimavaram, AP",
  },
  {
    id: "portfolio-2",
    rank: 2,
    title: "Enterprise Summit & LED Stage Production",
    description:
      "Wide-span LED backdrop, acoustic coordination, and architectural stage framing for a 350+ attendee corporate annual convention.",
    img: "/image/swiper2.jpg",
    category: "Corporate Events",
    tags: ["Corporate Events", "Stage Production", "AV"],
    featured: true,
    location: "Vijayawada, AP",
  },
  {
    id: "portfolio-3",
    rank: 3,
    title: "Contemporary Family Living Sanctuary",
    description:
      "Dark oak wall paneling, brushed brass trims, and concealed cove lighting designed for effortless everyday living.",
    img: "/assets/hero_andhra_interior.png",
    category: "Residential Interiors",
    tags: ["Residential Interiors", "Living Room", "Lighting"],
    featured: true,
    location: "Bhimavaram, AP",
  },
  {
    id: "portfolio-4",
    rank: 4,
    title: "Executive Showroom & Reception Lounge",
    description:
      "Commercial gallery terrace and reception space using natural stone tiling, frameless glass, and weatherproof timber finishes.",
    img: "/image/drowing.jpg",
    category: "Commercial Interiors",
    tags: ["Commercial Interiors", "Showroom", "Reception"],
    featured: true,
    location: "Rajahmundry, AP",
  },
  {
    id: "portfolio-5",
    rank: 5,
    title: "Architectural Studio & Meeting Suite",
    description:
      "Textured concrete surfaces, oak slat partitions, and acoustic glass enclosures tailored for collaborative executive teams.",
    img: "/image/project3.jpg",
    category: "Commercial Interiors",
    tags: ["Commercial Interiors", "Workspace"],
    featured: false,
    location: "Eluru, AP",
  },
  {
    id: "portfolio-6",
    rank: 6,
    title: "Luxury Master Suite & Wardrobe Joinery",
    description:
      "Custom floor-to-ceiling wardrobe joinery, acoustic fabric wall panels, and warm ambient accent profiles.",
    img: "/image/project4.png",
    category: "Residential Interiors",
    tags: ["Residential Interiors", "Bedroom"],
    featured: false,
    location: "Bhimavaram, AP",
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonial-1",
    rank: 1,
    name: "S. Srinivasa Rao",
    description:
      "Haanav Eviors transformed our entire living and dining floor with warm timber paneling and concealed lighting. Every millimeter of joinery was delivered on schedule.",
    workingtitle: "Homeowner • Bhimavaram",
    tags: ["rating-5", "Residential Interiors"],
    portfolioId: "portfolio-3",
    rating: 5,
    isPublished: true,
  },
  {
    id: "testimonial-2",
    rank: 2,
    name: "P. Rajesh Varma",
    description:
      "Our annual dealers convention in Vijayawada needed a commanding LED stage and flawless acoustics. Their event production team executed everything without a single hiccup.",
    workingtitle: "Managing Director • Coastal Agro Corp",
    tags: ["rating-5", "Corporate Events"],
    portfolioId: "portfolio-2",
    rating: 5,
    isPublished: true,
  },
  {
    id: "testimonial-3",
    rank: 3,
    name: "K. Ananya & Karthik",
    description:
      "From the entrance floral tunnel to the mandap lighting, our wedding stage felt timeless and deeply personal. Guests are still talking about the ambiance.",
    workingtitle: "Wedding Clients • Rajahmundry",
    tags: ["rating-5", "Bespoke Weddings"],
    portfolioId: "portfolio-1",
    rating: 5,
    isPublished: true,
  },
];

export const DEFAULT_INQUIRIES: InquiryItem[] = [
  {
    id: "inq_1",
    name: "S. Murthy",
    email: "murthy.sample@gmail.com",
    phone: "+91 98480 12345",
    service: "Residential Interiors",
    message:
      "Looking for complete living room and master suite interior redesign in Bhimavaram. Interested in modern wood paneling and concealed warm lighting.",
    timestamp: new Date(Date.now() - 3600000 * 3).toISOString(),
    status: "New",
  },
  {
    id: "inq_2",
    name: "P. Rajesh Varma",
    email: "rajesh.varma@business.com",
    phone: "+91 98490 23456",
    service: "Corporate Events",
    message:
      "Planning an annual dealers convention in Vijayawada with 350 attendees. Require wide-span LED stage backdrop, podium, and acoustic coordination.",
    timestamp: new Date(Date.now() - 3600000 * 20).toISOString(),
    status: "Contacted",
  },
  {
    id: "inq_3",
    name: "K. Ananya",
    email: "ananya.k@family.org",
    phone: "+91 98481 34567",
    service: "Bespoke Weddings",
    message:
      "Wedding reception stage and mandap decor in Rajahmundry. Requesting suspended white orchid styling, entrance pathway tunnels, and brass lamps.",
    timestamp: new Date(Date.now() - 3600000 * 48).toISOString(),
    status: "Completed",
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  { id: "gal-1", title: "Wedding Mandap Scenography", category: "Event Production", img: "/assets/portfolio_wedding.png", rank: 1 },
  { id: "gal-2", title: "Corporate LED Keynote Stage", category: "Event Production", img: "/assets/portfolio_corporate.png", rank: 2 },
  { id: "gal-3", title: "Warm Timber Living Space", category: "Interior Architecture", img: "/assets/portfolio_interior_living.png", rank: 3 },
  { id: "gal-4", title: "Telugu Wedding Reception", category: "Event Production", img: "/assets/hero_telugu_wedding.png", rank: 4 },
  { id: "gal-5", title: "Contemporary Andhra Residence", category: "Interior Architecture", img: "/assets/hero_andhra_interior.png", rank: 5 },
  { id: "gal-6", title: "Executive Lounge & Terrace", category: "Interior Architecture", img: "/assets/hero_bg.png", rank: 6 },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  phone: "+91 81791 14167",
  email: "info@haanaveviors.com",
  address: "Bhimavaram, Andhra Pradesh, India",
  whatsappNumber: "918179114167",
  heroEyebrow: "EVENT PRODUCTION & INTERIOR ARCHITECTURE",
  heroTitle: "Where Grand Events Meet Timeless Interiors",
  heroSubtitle:
    "Haanav Eviors unites full-scale event production—bespoke weddings, corporate summits, and stagecraft—with structural residential and commercial interior architecture across Andhra Pradesh.",
};
