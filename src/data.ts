import { Land, Building, Project, AboutUs, HeroSection } from './types';

export const initialLands: Land[] = [
  {
    id: "land-1",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    price: "₹45 Lakhs",
    size: "2,400 sq.ft (1 Ground)",
    location: "Saravanampatti, Coimbatore, TN"
  },
  {
    id: "land-2",
    image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?q=80&w=800&auto=format&fit=crop",
    price: "₹1.2 Crores",
    size: "4,800 sq.ft (2 Grounds)",
    location: "ECR Road, Sholinganallur, Chennai"
  },
  {
    id: "land-3",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop",
    price: "₹18 Lakhs",
    size: "1,200 sq.ft",
    location: "Vadavalli Hills View, Coimbatore"
  }
];

export const initialBuildings: Building[] = [
  {
    id: "bld-1",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    price: "₹1.65 Crores",
    size: "3,200 sq.ft (4 BHK Villa)",
    location: "Kovaipudur Luxury Enclave, Coimbatore"
  },
  {
    id: "bld-2",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
    price: "₹75 Lakhs",
    size: "1,450 sq.ft (3 BHK Apartment)",
    location: "Avinashi Road Greens, Coimbatore"
  },
  {
    id: "bld-3",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
    price: "₹2.2 Crores",
    size: "4,100 sq.ft (5 BHK Premium Mansion)",
    location: "Adyar Premium Residential Area, Chennai"
  }
];

export const initialProjects: Project[] = [
  {
    id: "proj-1",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    name: "Amman Heights Commercial Plaza",
    specifications: "• Structure: RCC Framed earthquake-resistant design\n• Floors: G + 7 Premium Commercial Floors\n• Area: 45,000 sq.ft Commercial Space\n• Materials: SAIL Premium Steel, UltraTech High-Grade Concrete, Saint-Gobain energy-saving exterior glass facade."
  },
  {
    id: "proj-2",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
    name: "Amman Royal Meadows Villa Gated Community",
    specifications: "• Project: 42 Individual Luxury Villas gated community\n• Area: 1,80,000 sq.ft Land development\n• Specs: Teak wood primary doors, Jaguar premium bath fittings, individual solar panels for clean energy."
  },
  {
    id: "proj-3",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
    name: "Amman Aura Signature Homes",
    specifications: "• Project: Premium residential apartments\n• Area: 2,600 sq.ft units (3 BHK ultra luxury)\n• Specs: Double glazed noise isolation windows, premium Kajaria vitrified floor tiling, smart-home automated lock systems."
  }
];

export const initialAboutUs: AboutUs = {
  companyName: "Sri Amman Builders",
  introText: "Sri Amman Builders is a premier, luxury-oriented construction and land development firm in South India. Known for our rigid structural engineering, high-tensile materials, and crystal-clear transaction standards, we turn raw land into premium residential landmarks and majestic commercial structures.",
  mission: "To deliver elite architectural landmarks that pair sustainable premium materials with structural durability, ensuring every homeowner gains outstanding asset equity and safety.",
  vision: "To set the supreme gold-standard for civil development in Tamil Nadu, merging smart construction technologies with deep-rooted customer trust and environmental responsibility.",
  experience: "18+ Years of Structural Excellence, 350+ Majestic Projects Completed, 1.2M+ sq.ft Built Area.",
  phone: "+91 98427 12567, +91 422 257788",
  email: "contact@sriammanbuilders.com",
  address: "No. 45, Amman Towers, Dr. Radhakrishnan Road, Tatabad, Coimbatore - 641012, Tamil Nadu"
};

export const initialHero: HeroSection = {
  backgroundImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop",
  title: "Crafting Timeless Structures, Engineering Trusted Lifestyles",
  subtitle: "Welcome to Sri Amman Builders, South India's premier development firm. We build standard individual villas, elegant residential complexes, strategic commercial spaces, and premium layout lands with uncompromising quality."
};

export const defaultInquiries = [
  {
    id: "inq-1",
    timestamp: "2026-05-28T10:15:00Z",
    name: "Ramesh Kumar",
    phone: "+91 94432 10101",
    email: "ramesh.k@gmail.com",
    interestType: "Land" as const,
    interestItemName: "Saravanampatti, Coimbatore, TN (2,400 sq.ft)",
    message: "Interested in visiting the plot this weekend. Is the price slightly negotiable? Kindly contact me.",
    status: "Contacted" as const
  },
  {
    id: "inq-2",
    timestamp: "2026-05-28T15:20:00Z",
    name: "Anjali Menon",
    phone: "+91 98944 55667",
    email: "anjali.m@yahoo.co.in",
    interestType: "Building" as const,
    interestItemName: "Kovaipudur Luxury Enclave (4 BHK Villa)",
    message: "Could you please send the detailed building plan and breakdown of civil materials used for Amman Kovaipudur Villa? Thank you.",
    status: "Pending" as const
  }
];
