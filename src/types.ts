/**
 * Types for Sri Amman Builders Web Portal
 */

export interface Land {
  id: string;
  image: string;
  price: string;
  size: string;
  location: string;
}

export interface Building {
  id: string;
  image: string;
  price: string;
  size: string;
  location: string;
}

export interface Project {
  id: string;
  image: string;
  name: string;
  specifications: string;
}

export interface AboutUs {
  companyName: string;
  introText: string;
  mission: string;
  vision: string;
  experience: string;
  phone: string;
  email: string;
  address: string;
}

export interface HeroSection {
  backgroundImage: string;
  title: string;
  subtitle: string;
}

export interface Inquiry {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  email: string;
  interestType: 'General' | 'Land' | 'Building' | 'Project' | 'Cost Estimation';
  interestItemName?: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Archived';
}
