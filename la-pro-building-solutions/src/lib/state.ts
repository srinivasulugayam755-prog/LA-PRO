/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, GalleryItem, Project, Testimonial, SystemSettings, Enquiry, QuoteRequest } from '../types';
import { INITIAL_PRODUCTS, INITIAL_GALLERY, INITIAL_PROJECTS, INITIAL_TESTIMONIALS, DEFAULT_SETTINGS } from '../data/initialData';

// DB Keys in Local Storage
const KEYS = {
  PRODUCTS: 'lapro_db_products',
  GALLERY: 'lapro_db_gallery',
  PROJECTS: 'lapro_db_projects',
  TESTIMONIALS: 'lapro_db_testimonials',
  SETTINGS: 'lapro_db_settings',
  ENQUIRIES: 'lapro_db_enquiries',
  QUOTE_REQUESTS: 'lapro_db_quote_requests',
  USERS: 'lapro_db_users',
  LOGGED_USER: 'lapro_db_logged_user',
  WISHLIST: 'lapro_db_wishlist',
  COMPARISON: 'lapro_db_comparison',
  DARK_MODE: 'lapro_db_dark_mode'
};

// Seed administrative users if missing
const DEFAULT_ADMIN = {
  id: 'user-admin',
  username: 'lapro_3232',
  name: 'Srinivas Gayam',
  role: 'Administrator',
  password: 'lapro2121'
};

export function initializeDatabase() {
  // 1. PRODUCTS
  if (!localStorage.getItem(KEYS.PRODUCTS)) {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
  } else {
    try {
      const currentProducts = JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]');
      const hasNewProducts = currentProducts.some((p: any) => p.id === 'prod-15');
      const hasAiImages = currentProducts.some((p: any) => p.images && p.images.some((img: string) => img.includes('ventilators_stack') || img.includes('double_ventilator') || img.includes('profile_stacks')));
      if (currentProducts.length === 0 || !hasNewProducts || hasAiImages) {
        localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
      }
    } catch (e) {
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    }
  }

  // 2. GALLERY
  if (!localStorage.getItem(KEYS.GALLERY)) {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
  } else {
    try {
      const currentGallery = JSON.parse(localStorage.getItem(KEYS.GALLERY) || '[]');
      const hasNewGallery = currentGallery.some((g: any) => g.id === 'lapro-gal-new-v1');
      const hasAiImagesGallery = currentGallery.some((g: any) => g.imageUrl && (g.imageUrl.includes('ventilators_stack') || g.imageUrl.includes('double_ventilator') || g.imageUrl.includes('profile_stacks')));
      const hasClearGallery = currentGallery.some((g: any) => g.id === 'lapro-gal-villa-1' && g.imageUrl && g.imageUrl.includes('unsplash.com'));
      if (currentGallery.length === 0 || !hasNewGallery || hasAiImagesGallery || !hasClearGallery) {
        localStorage.setItem(KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
      }
    } catch (e) {
      localStorage.setItem(KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
    }
  }

  // 3. PROJECTS
  if (!localStorage.getItem(KEYS.PROJECTS)) {
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(INITIAL_PROJECTS));
  } else {
    try {
      const currentProjects = JSON.parse(localStorage.getItem(KEYS.PROJECTS) || '[]');
      if (currentProjects.length === 0) {
        localStorage.setItem(KEYS.PROJECTS, JSON.stringify(INITIAL_PROJECTS));
      } else {
        const hasApr = currentProjects.some((p: any) => p.title?.toLowerCase().includes('apr') || p.id === 'proj-5');
        if (!hasApr) {
          const aprProj = INITIAL_PROJECTS.find(p => p.id === 'proj-5');
          if (aprProj) {
            currentProjects.push(aprProj);
            localStorage.setItem(KEYS.PROJECTS, JSON.stringify(currentProjects));
          }
        }
      }
    } catch (e) {
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(INITIAL_PROJECTS));
    }
  }

  // 4. TESTIMONIALS
  if (!localStorage.getItem(KEYS.TESTIMONIALS)) {
    localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(INITIAL_TESTIMONIALS));
  }

  // 5. SETTINGS
  if (!localStorage.getItem(KEYS.SETTINGS)) {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
  }

  // 6. ENQUIRIES
  if (!localStorage.getItem(KEYS.ENQUIRIES)) {
    // Seed standard initial enquiries to make dashboard look alive
    const seedEnquiries: Enquiry[] = [
      {
        id: 'enq-1',
        name: 'Amit Patel',
        phone: '+91 98480 12345',
        email: 'amit.patel@gmail.com',
        message: 'Looking for 12 sliding windows for my new villa in Patancheru. Need a site visit and quote.',
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        status: 'pending'
      },
      {
        id: 'enq-2',
        name: 'Vidhya Sagar',
        phone: '+91 91234 56789',
        email: 'vsagar@outlook.com',
        message: 'Do you provide French doors in Golden Oak wood finish? Please send across catalog.',
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        status: 'responded'
      }
    ];
    localStorage.setItem(KEYS.ENQUIRIES, JSON.stringify(seedEnquiries));
  }
  if (!localStorage.getItem(KEYS.QUOTE_REQUESTS)) {
    // Seed initial quote requests
    const seedQuotes: QuoteRequest[] = [
      {
        id: 'quote-1',
        name: 'Rajesh Kumar',
        phone: '+91 88899 22334',
        email: 'rajesh.k@yahoo.com',
        product: 'Sliding Patio Door',
        width: '2400',
        height: '2100',
        quantity: 2,
        address: 'Plot 45, Gachibowli NRI Colony, Hyderabad',
        message: 'Need standard double-glazed safety glass for security on ground floor.',
        createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
        status: 'pending'
      }
    ];
    localStorage.setItem(KEYS.QUOTE_REQUESTS, JSON.stringify(seedQuotes));
  }
  try {
    const storedUsers = localStorage.getItem(KEYS.USERS);
    if (!storedUsers) {
      localStorage.setItem(KEYS.USERS, JSON.stringify([DEFAULT_ADMIN]));
    } else {
      const usersList = JSON.parse(storedUsers);
      const updatedList = usersList.map((u: any) => {
        if (u.id === 'user-admin' || u.email === 'admin@lapro.com') {
          return DEFAULT_ADMIN;
        }
        return u;
      });
      if (!updatedList.some((u: any) => u.id === 'user-admin')) {
        updatedList.push(DEFAULT_ADMIN);
      }
      localStorage.setItem(KEYS.USERS, JSON.stringify(updatedList));
    }
  } catch (e) {
    localStorage.setItem(KEYS.USERS, JSON.stringify([DEFAULT_ADMIN]));
  }
  if (!localStorage.getItem(KEYS.WISHLIST)) {
    localStorage.setItem(KEYS.WISHLIST, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.COMPARISON)) {
    localStorage.setItem(KEYS.COMPARISON, JSON.stringify([]));
  }
}

// Global initialization
initializeDatabase();

export const DB = {
  // Products API
  getProducts: (): Product[] => JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || '[]'),
  saveProducts: (products: Product[]) => localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products)),
  addProduct: (product: Product) => {
    const list = DB.getProducts();
    list.unshift(product);
    DB.saveProducts(list);
  },
  updateProduct: (product: Product) => {
    const list = DB.getProducts();
    const idx = list.findIndex(p => p.id === product.id);
    if (idx !== -1) {
      list[idx] = product;
      DB.saveProducts(list);
    }
  },
  deleteProduct: (id: string) => {
    const list = DB.getProducts();
    DB.saveProducts(list.filter(p => p.id !== id));
  },

  // Gallery API
  getGallery: (): GalleryItem[] => JSON.parse(localStorage.getItem(KEYS.GALLERY) || '[]'),
  saveGallery: (gallery: GalleryItem[]) => localStorage.setItem(KEYS.GALLERY, JSON.stringify(gallery)),
  addGalleryItem: (item: GalleryItem) => {
    const list = DB.getGallery();
    list.unshift(item);
    DB.saveGallery(list);
  },
  deleteGalleryItem: (id: string) => {
    const list = DB.getGallery();
    DB.saveGallery(list.filter(item => item.id !== id));
  },

  // Projects API
  getProjects: (): Project[] => JSON.parse(localStorage.getItem(KEYS.PROJECTS) || '[]'),
  saveProjects: (projects: Project[]) => localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects)),
  addProject: (project: Project) => {
    const list = DB.getProjects();
    list.unshift(project);
    DB.saveProjects(list);
  },
  updateProject: (project: Project) => {
    const list = DB.getProjects();
    const idx = list.findIndex(p => p.id === project.id);
    if (idx !== -1) {
      list[idx] = project;
      DB.saveProjects(list);
    }
  },
  deleteProject: (id: string) => {
    const list = DB.getProjects();
    DB.saveProjects(list.filter(p => p.id !== id));
  },

  // Testimonials API
  getTestimonials: (): Testimonial[] => JSON.parse(localStorage.getItem(KEYS.TESTIMONIALS) || '[]'),
  saveTestimonials: (list: Testimonial[]) => localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(list)),
  addTestimonial: (item: Testimonial) => {
    const list = DB.getTestimonials();
    list.unshift(item);
    DB.saveTestimonials(list);
  },
  deleteTestimonial: (id: string) => {
    const list = DB.getTestimonials();
    DB.saveTestimonials(list.filter(t => t.id !== id));
  },

  // Settings API
  getSettings: (): SystemSettings => {
    return JSON.parse(localStorage.getItem(KEYS.SETTINGS) || JSON.stringify(DEFAULT_SETTINGS));
  },
  saveSettings: (settings: SystemSettings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Enquiries API (Contact form)
  getEnquiries: (): Enquiry[] => JSON.parse(localStorage.getItem(KEYS.ENQUIRIES) || '[]'),
  saveEnquiries: (list: Enquiry[]) => localStorage.setItem(KEYS.ENQUIRIES, JSON.stringify(list)),
  addEnquiry: (enquiry: Enquiry) => {
    const list = DB.getEnquiries();
    list.unshift(enquiry);
    DB.saveEnquiries(list);
  },
  updateEnquiryStatus: (id: string, status: Enquiry['status']) => {
    const list = DB.getEnquiries();
    const idx = list.findIndex(e => e.id === id);
    if (idx !== -1) {
      list[idx].status = status;
      DB.saveEnquiries(list);
    }
  },
  deleteEnquiry: (id: string) => {
    const list = DB.getEnquiries();
    DB.saveEnquiries(list.filter(e => e.id !== id));
  },

  // Quote Requests API
  getQuoteRequests: (): QuoteRequest[] => JSON.parse(localStorage.getItem(KEYS.QUOTE_REQUESTS) || '[]'),
  saveQuoteRequests: (list: QuoteRequest[]) => localStorage.setItem(KEYS.QUOTE_REQUESTS, JSON.stringify(list)),
  addQuoteRequest: (req: QuoteRequest) => {
    const list = DB.getQuoteRequests();
    list.unshift(req);
    DB.saveQuoteRequests(list);
  },
  updateQuoteRequestStatus: (id: string, status: QuoteRequest['status']) => {
    const list = DB.getQuoteRequests();
    const idx = list.findIndex(r => r.id === id);
    if (idx !== -1) {
      list[idx].status = status;
      DB.saveQuoteRequests(list);
    }
  },
  deleteQuoteRequest: (id: string) => {
    const list = DB.getQuoteRequests();
    DB.saveQuoteRequests(list.filter(r => r.id !== id));
  },

  // Authentication API
  getUsers: (): any[] => JSON.parse(localStorage.getItem(KEYS.USERS) || '[]'),
  saveUsers: (users: any[]) => localStorage.setItem(KEYS.USERS, JSON.stringify(users)),
  registerUser: (username: string, password: string, name: string) => {
    const users = DB.getUsers();
    if (users.find(u => (u.username || u.email || '').toLowerCase() === username.toLowerCase())) {
      throw new Error('User already exists');
    }
    const newUser = {
      id: 'user-' + Date.now(),
      username,
      name,
      role: 'Manager',
      password
    };
    users.push(newUser);
    DB.saveUsers(users);
    return newUser;
  },
  login: (username: string, password: string) => {
    const users = DB.getUsers();
    const user = users.find(u => (u.username || u.email || '').toLowerCase() === username.toLowerCase() && u.password === password);
    if (!user) {
      throw new Error('Invalid username or password');
    }
    localStorage.setItem(KEYS.LOGGED_USER, JSON.stringify(user));
    return user;
  },
  getLoggedUser: () => {
    const u = localStorage.getItem(KEYS.LOGGED_USER);
    return u ? JSON.parse(u) : null;
  },
  logout: () => {
    localStorage.removeItem(KEYS.LOGGED_USER);
  },
  changePassword: (username: string, oldPass: string, newPass: string) => {
    const users = DB.getUsers();
    const idx = users.findIndex(u => (u.username || u.email || '').toLowerCase() === username.toLowerCase() && u.password === oldPass);
    if (idx === -1) {
      throw new Error('Incorrect current password.');
    }
    users[idx].password = newPass;
    DB.saveUsers(users);
    // Update logged user if it is this one
    const currentLogged = DB.getLoggedUser();
    if (currentLogged && (currentLogged.username || currentLogged.email || '').toLowerCase() === username.toLowerCase()) {
      currentLogged.password = newPass;
      localStorage.setItem(KEYS.LOGGED_USER, JSON.stringify(currentLogged));
    }
  },

  // Wishlist API
  getWishlist: (): string[] => JSON.parse(localStorage.getItem(KEYS.WISHLIST) || '[]'),
  toggleWishlist: (productId: string) => {
    let list = DB.getWishlist();
    if (list.includes(productId)) {
      list = list.filter(id => id !== productId);
    } else {
      list.push(productId);
    }
    localStorage.setItem(KEYS.WISHLIST, JSON.stringify(list));
    return list;
  },

  // Product Comparison API
  getComparison: (): string[] => JSON.parse(localStorage.getItem(KEYS.COMPARISON) || '[]'),
  toggleComparison: (productId: string) => {
    let list = DB.getComparison();
    if (list.includes(productId)) {
      list = list.filter(id => id !== productId);
    } else {
      if (list.length >= 3) {
        throw new Error('You can compare a maximum of 3 products at a time.');
      }
      list.push(productId);
    }
    localStorage.setItem(KEYS.COMPARISON, JSON.stringify(list));
    return list;
  },
  clearComparison: () => {
    localStorage.setItem(KEYS.COMPARISON, JSON.stringify([]));
  },

  // Backup & Restore Database
  backup: () => {
    const backupObj = {
      products: DB.getProducts(),
      gallery: DB.getGallery(),
      projects: DB.getProjects(),
      testimonials: DB.getTestimonials(),
      settings: DB.getSettings(),
      enquiries: DB.getEnquiries(),
      quoteRequests: DB.getQuoteRequests(),
      users: DB.getUsers()
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupObj, null, 2));
    return dataStr;
  },
  restore: (backupJsonStr?: string) => {
    if (backupJsonStr) {
      try {
        const parsed = JSON.parse(backupJsonStr);
        if (parsed.products) localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(parsed.products));
        if (parsed.gallery) localStorage.setItem(KEYS.GALLERY, JSON.stringify(parsed.gallery));
        if (parsed.projects) localStorage.setItem(KEYS.PROJECTS, JSON.stringify(parsed.projects));
        if (parsed.testimonials) localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(parsed.testimonials));
        if (parsed.settings) localStorage.setItem(KEYS.SETTINGS, JSON.stringify(parsed.settings));
        if (parsed.enquiries) localStorage.setItem(KEYS.ENQUIRIES, JSON.stringify(parsed.enquiries));
        if (parsed.quoteRequests) localStorage.setItem(KEYS.QUOTE_REQUESTS, JSON.stringify(parsed.quoteRequests));
        if (parsed.users) localStorage.setItem(KEYS.USERS, JSON.stringify(parsed.users));
        return true;
      } catch (e) {
        throw new Error('Invalid backup file structure.');
      }
    } else {
      // Direct hard reset to initial default values
      localStorage.removeItem(KEYS.PRODUCTS);
      localStorage.removeItem(KEYS.GALLERY);
      localStorage.removeItem(KEYS.PROJECTS);
      localStorage.removeItem(KEYS.TESTIMONIALS);
      localStorage.removeItem(KEYS.SETTINGS);
      localStorage.removeItem(KEYS.ENQUIRIES);
      localStorage.removeItem(KEYS.QUOTE_REQUESTS);
      localStorage.removeItem(KEYS.USERS);
      initializeDatabase();
      return true;
    }
  }
};
