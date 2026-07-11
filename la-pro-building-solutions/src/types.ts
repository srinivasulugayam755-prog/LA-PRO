/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string; // 'windows' | 'doors' | 'ventilators'
  subCategory: string; // 'Casement', 'Sliding', etc.
  description: string;
  images: string[];
  features: string[];
  specifications: {
    material: string;
    thickness: string;
    glazing?: string;
    windLoad?: string;
    waterTightness?: string;
    soundInsulation?: string;
  };
  glassOptions: string[];
  frameColors: { name: string; hex: string }[];
  hardwareDetails: string;
  warranty: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string; // 'factory' | 'production' | 'sliding_windows' | 'casement_windows' | 'ventilators' | 'completed' | 'installation'
  imageUrl: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  clientName: string;
  projectType: string; // 'Villa' | 'Apartment' | 'Office' | 'Commercial'
  completionDate: string;
  beforeImageUrl?: string;
  afterImageUrl: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatarUrl: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  status: 'pending' | 'responded' | 'archived';
}

export interface QuoteRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  product: string;
  width: string;
  height: string;
  quantity: number;
  address: string;
  drawingUrl?: string; // or base64 representation
  message?: string;
  createdAt: string;
  status: 'pending' | 'reviewed' | 'contacted' | 'completed';
}

export interface SystemSettings {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  googleMapEmbedUrl: string;
  googleMapUrl?: string;
  whatsappNumber: string;
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  logoUrl?: string;
}
