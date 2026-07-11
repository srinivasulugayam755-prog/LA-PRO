/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu, X, Phone, MessageSquare, ChevronUp, Moon, Sun, Lock, ShieldCheck, Heart, Scale, Trash, Calendar
} from 'lucide-react';

import { DB } from './lib/state';
import { Product, GalleryItem, Project, Testimonial, Enquiry, QuoteRequest, SystemSettings } from './types';

// Page imports
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Gallery from './pages/Gallery';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import Admin from './pages/Admin';
import Pricing from './pages/Pricing';

import BrandLogo from './components/BrandLogo';

export default function App() {
  // Navigation
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [initialProductForQuote, setInitialProductForQuote] = useState<string>('');
  const [initialWidthForQuote, setInitialWidthForQuote] = useState<string>('');
  const [initialHeightForQuote, setInitialHeightForQuote] = useState<string>('');
  const [initialQuantityForQuote, setInitialQuantityForQuote] = useState<number>(1);
  const [initialMessageForQuote, setInitialMessageForQuote] = useState<string>('');
  const [selectedProductIdFromHome, setSelectedProductIdFromHome] = useState<string | null>(null);

  // Database States
  const [products, setProducts] = useState<Product[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [settings, setSettings] = useState<SystemSettings>(DB.getSettings());

  // Wishlist & Comparison
  const [wishlist, setWishlist] = useState<string[]>(DB.getWishlist());
  const [comparison, setComparison] = useState<string[]>(DB.getComparison());

  // Dark Mode
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // UI States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showWishlistDrawer, setShowWishlistDrawer] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Sync databases on boot
  useEffect(() => {
    refreshAllData();
  }, []);

  // initial splash loader timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const refreshAllData = () => {
    setProducts(DB.getProducts());
    setGallery(DB.getGallery());
    setProjects(DB.getProjects());
    setTestimonials(DB.getTestimonials());
    setEnquiries(DB.getEnquiries());
    setQuotes(DB.getQuoteRequests());
    setSettings(DB.getSettings());
    setWishlist(DB.getWishlist());
    setComparison(DB.getComparison());
  };

  // Scroll to top display handler
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle dark mode effect
  useEffect(() => {
    document.documentElement.classList.add('dark');
    localStorage.setItem('lapro_db_dark_mode', 'true');
  }, []);

  // Navigate utility with parameters
  const handleNavigate = (page: string, extra?: any) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);

    if (extra) {
      setInitialProductForQuote(extra.selectedProduct || '');
      setInitialWidthForQuote(extra.initialWidth || '');
      setInitialHeightForQuote(extra.initialHeight || '');
      setInitialQuantityForQuote(extra.initialQuantity || 1);
      setInitialMessageForQuote(extra.estimateSummary || '');
      
      if (extra.selectedProductId) {
        setSelectedProductIdFromHome(extra.selectedProductId);
      }
    } else {
      // Clear values on raw navigation
      setInitialProductForQuote('');
      setInitialWidthForQuote('');
      setInitialHeightForQuote('');
      setInitialQuantityForQuote(1);
      setInitialMessageForQuote('');
    }
  };

  // Wishlist handler
  const handleToggleWishlist = (id: string) => {
    const updated = DB.toggleWishlist(id);
    setWishlist(updated);
  };

  // Comparison handler
  const handleToggleComparison = (id: string) => {
    const updated = DB.toggleComparison(id);
    setComparison(updated);
  };

  const handleClearComparison = () => {
    DB.clearComparison();
    setComparison([]);
  };

  // Submission DB hooks
  const handleAddEnquiry = (enq: Enquiry) => {
    DB.addEnquiry(enq);
    refreshAllData();
  };

  const handleAddQuoteRequest = (req: QuoteRequest) => {
    DB.addQuoteRequest(req);
    refreshAllData();
  };

  const handleAddTestimonial = (test: Testimonial) => {
    DB.addTestimonial(test);
    refreshAllData();
  };

  if (initialLoading) {
    return (
      <div className="fixed inset-0 bg-[#0F172A] flex flex-col items-center justify-center z-50 text-white gap-4 animate-fade-in" id="loading-screen-container">
        <div className="flex flex-col items-center justify-center scale-110">
          <BrandLogo light={true} showTagline={true} />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-blue-300 rounded-full animate-bounce"></div>
        </div>
        <span className="font-sans text-[9px] font-bold tracking-widest text-slate-400 uppercase">
          German Engineering • Precision Fenestration
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A] text-slate-100" id="app-wrapper">

      {/* 1. Global Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0F172A]/85 backdrop-blur-md border-b border-white/10 text-white print:hidden" id="sticky-navbar">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="cursor-pointer shrink-0 mr-6 lg:mr-10" onClick={() => handleNavigate('home')} id="navbar-brand-logo">
            <BrandLogo light={true} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 font-sans text-xs font-bold tracking-wider uppercase" id="desktop-nav">
            <button onClick={() => handleNavigate('home')} className={`transition-colors hover:text-blue-400 ${currentPage === 'home' ? 'text-blue-400' : 'text-slate-300'}`}>Home</button>
            <button onClick={() => handleNavigate('about')} className={`transition-colors hover:text-blue-400 ${currentPage === 'about' ? 'text-blue-400' : 'text-slate-300'}`}>About Us</button>
            <button onClick={() => handleNavigate('products')} className={`transition-colors hover:text-blue-400 ${currentPage === 'products' ? 'text-blue-400' : 'text-slate-300'}`}>Products</button>
            <button onClick={() => handleNavigate('pricing')} className={`transition-colors hover:text-blue-400 ${currentPage === 'pricing' ? 'text-blue-400' : 'text-slate-300'}`}>Pricing</button>
            <button onClick={() => handleNavigate('gallery')} className={`transition-colors hover:text-blue-400 ${currentPage === 'gallery' ? 'text-blue-400' : 'text-slate-300'}`}>Gallery</button>
            <button onClick={() => handleNavigate('services')} className={`transition-colors hover:text-blue-400 ${currentPage === 'services' ? 'text-blue-400' : 'text-slate-300'}`}>Services</button>
            <button onClick={() => handleNavigate('projects')} className={`transition-colors hover:text-blue-400 ${currentPage === 'projects' ? 'text-blue-400' : 'text-slate-300'}`}>Projects</button>
            <button onClick={() => handleNavigate('testimonials')} className={`transition-colors hover:text-blue-400 ${currentPage === 'testimonials' ? 'text-blue-400' : 'text-slate-300'}`}>Testimonials</button>
            <button onClick={() => handleNavigate('contact')} className={`transition-colors hover:text-blue-400 ${currentPage === 'contact' ? 'text-blue-400' : 'text-slate-300'}`}>Contact</button>
          </nav>

          {/* Action icons & CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4" id="desktop-right-actions">
            {/* Wishlist Icon */}
            <button
              onClick={() => setShowWishlistDrawer(true)}
              className="p-2 hover:bg-white/5 hover:text-blue-400 rounded-full transition-all relative text-slate-300"
              title="View Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white font-sans text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Admin control panel gate */}
            <button
              onClick={() => handleNavigate('admin')}
              className={`p-2.5 rounded-xl border border-dashed transition-all hover:border-blue-400 hover:text-blue-400 ${
                currentPage === 'admin'
                  ? 'border-blue-500 text-blue-400 bg-blue-500/10'
                  : 'border-white/10 text-slate-400'
              }`}
              title="Admin Portal login"
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Main Get Quote CTA Button */}
            <button
              onClick={() => handleNavigate('quote')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md shadow-blue-500/15 cursor-pointer"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile controllers (Hamburger) */}
          <div className="flex lg:hidden items-center gap-2" id="mobile-right-actions">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-white/5 rounded-full transition-all text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t bg-[#0F172A] border-white/10 overflow-hidden"
              id="mobile-dropdown-menu"
            >
              <div className="px-6 py-4 flex flex-col gap-3 font-sans text-sm font-bold uppercase tracking-wider text-slate-300 pb-6">
                <button onClick={() => handleNavigate('home')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'home' ? 'text-blue-400' : ''}`}>Home</button>
                <button onClick={() => handleNavigate('about')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'about' ? 'text-blue-400' : ''}`}>About Us</button>
                <button onClick={() => handleNavigate('products')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'products' ? 'text-blue-400' : ''}`}>Products</button>
                <button onClick={() => handleNavigate('pricing')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'pricing' ? 'text-blue-400' : ''}`}>Pricing</button>
                <button onClick={() => handleNavigate('gallery')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'gallery' ? 'text-blue-400' : ''}`}>Gallery</button>
                <button onClick={() => handleNavigate('services')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'services' ? 'text-blue-400' : ''}`}>Services</button>
                <button onClick={() => handleNavigate('projects')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'projects' ? 'text-blue-400' : ''}`}>Projects</button>
                <button onClick={() => handleNavigate('testimonials')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'testimonials' ? 'text-blue-400' : ''}`}>Testimonials</button>
                <button onClick={() => handleNavigate('contact')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'contact' ? 'text-blue-400' : ''}`}>Contact</button>
                <button onClick={() => handleNavigate('admin')} className={`text-left py-2 hover:text-blue-400 ${currentPage === 'admin' ? 'text-blue-400' : ''}`}>Admin Portal</button>

                <button
                  onClick={() => handleNavigate('quote')}
                  className="mt-2 py-3 bg-blue-600 text-white rounded-xl text-center font-bold tracking-widest text-xs uppercase cursor-pointer"
                >
                  Get Free Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Main Page Content (Injected dynamically) */}
      <main className="flex-1" id="main-content-section">
        {currentPage === 'home' && (
          <Home
            products={products}
            settings={settings}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'about' && (
          <About
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'products' && (
          <Products
            products={products}
            wishlist={wishlist}
            comparison={comparison}
            onToggleWishlist={handleToggleWishlist}
            onToggleComparison={handleToggleComparison}
            onClearComparison={handleClearComparison}
            onNavigate={handleNavigate}
            selectedProductIdFromHome={selectedProductIdFromHome}
            onClearSelectedProductId={() => setSelectedProductIdFromHome(null)}
          />
        )}
        {currentPage === 'pricing' && (
          <Pricing
            products={products}
            onNavigate={handleNavigate}
            onAddQuoteRequest={handleAddQuoteRequest}
          />
        )}
        {currentPage === 'gallery' && (
          <Gallery
            galleryItems={gallery}
          />
        )}
        {currentPage === 'services' && (
          <Services
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'projects' && (
          <Projects
            projects={projects}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'testimonials' && (
          <Testimonials
            testimonials={testimonials}
            onAddTestimonial={handleAddTestimonial}
          />
        )}
        {currentPage === 'contact' && (
          <Contact
            settings={settings}
            onAddEnquiry={handleAddEnquiry}
          />
        )}
        {currentPage === 'quote' && (
          <Quote
            initialProduct={initialProductForQuote}
            initialWidth={initialWidthForQuote}
            initialHeight={initialHeightForQuote}
            initialQuantity={initialQuantityForQuote}
            initialMessage={initialMessageForQuote}
            onAddQuoteRequest={handleAddQuoteRequest}
            onClearInitialProduct={() => {
              setInitialProductForQuote('');
              setInitialWidthForQuote('');
              setInitialHeightForQuote('');
              setInitialQuantityForQuote(1);
              setInitialMessageForQuote('');
            }}
          />
        )}
        {currentPage === 'admin' && (
          <Admin
            products={products}
            gallery={gallery}
            projects={projects}
            testimonials={testimonials}
            enquiries={enquiries}
            quotes={quotes}
            settings={settings}
            onUpdateProducts={refreshAllData}
            onUpdateGallery={refreshAllData}
            onUpdateProjects={refreshAllData}
            onUpdateTestimonials={refreshAllData}
            onUpdateEnquiries={refreshAllData}
            onUpdateQuotes={refreshAllData}
            onUpdateSettings={() => setSettings(DB.getSettings())}
          />
        )}
      </main>

      {/* 3. Universal Premium Multi-Column Footer */}
      <footer className="border-t font-sans text-xs bg-slate-950 border-white/5 text-slate-400 print:hidden" id="website-footer">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo, tagline & description */}
          <div className="flex flex-col gap-4">
            <BrandLogo light iconOnly={false} />
            <p className="leading-relaxed max-w-xs mt-2 text-gray-300">
              State-of-the-art lead-free uPVC Doors, Sliding Windows, Casement Windows, French Doors, and ventilators optimized for Indian environmental conditions.
            </p>
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-1">
              Registered Manufacturer
            </span>
          </div>

          {/* Quick navigators links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-extrabold text-sm text-white tracking-tight uppercase">Quick Links</h4>
            <div className="flex flex-col gap-2.5 font-bold">
              <button onClick={() => handleNavigate('home')} className="text-left hover:text-white transition-colors">Home Dashboard</button>
              <button onClick={() => handleNavigate('products')} className="text-left hover:text-white transition-colors">Products Catalog</button>
              <button onClick={() => handleNavigate('pricing')} className="text-left hover:text-white transition-colors">Pricing & Estimates</button>
              <button onClick={() => handleNavigate('gallery')} className="text-left hover:text-white transition-colors">Factory Gallery</button>
              <button onClick={() => handleNavigate('projects')} className="text-left hover:text-white transition-colors">Completed Projects</button>
              <button onClick={() => handleNavigate('contact')} className="text-left hover:text-white transition-colors">Office Contacts</button>
              <button onClick={() => handleNavigate('admin')} className="text-left text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">Admin Panel <Lock className="w-3 h-3 inline" /></button>
            </div>
          </div>

          {/* Product shortcuts */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-extrabold text-sm text-white tracking-tight uppercase">Product Categories</h4>
            <div className="flex flex-col gap-2.5">
              <span className="text-gray-300 hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('products')}>Sliding Windows & Doors</span>
              <span className="text-gray-300 hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('products')}>Casement Sashes</span>
              <span className="text-gray-300 hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('products')}>French Balcony Doors</span>
              <span className="text-gray-300 hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('products')}>Louvered Ventilators</span>
            </div>
          </div>

          {/* Business card address */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-extrabold text-sm text-white tracking-tight uppercase">Headquarters</h4>
            <div className="flex flex-col gap-3">
              <p className="leading-relaxed text-gray-300">
                {settings.address}
              </p>
              {settings.googleMapUrl && (
                <a
                  href={settings.googleMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 font-bold transition-colors inline-flex items-center gap-1 hover:underline"
                >
                  Get Directions in Google Maps
                </a>
              )}
              <span className="text-blue-400 font-bold tracking-wide block">
                Email: {settings.email}
              </span>
              <span className="text-blue-400 font-bold tracking-wide block">
                Tel: {settings.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copy row */}
        <div className="border-t py-6 text-center text-[10px] border-white/5">
          <p>© 2026 {settings.companyName}. All Rights Reserved. Crafted with German engineering standards in India.</p>
        </div>
      </footer>

      {/* 4. Global Floating Sticky Actions */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3" id="floating-bubble-actions">
        {/* Scroll To Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-3 bg-slate-900/85 hover:bg-slate-900 text-white rounded-full border border-slate-700/50 backdrop-blur shadow-lg cursor-pointer transition-transform active:scale-95"
              title="Scroll back to top"
            >
              <ChevronUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Hotkey */}
        <a
          href={`https://wa.me/${settings.whatsappNumber}?text=Hi%20LA%20PRO%20team,%20I%20am%20interested%20in%20an%20estimate%20for%20uPVC%20sliding%20windows.`}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-xl flex items-center justify-center transition-all active:scale-95 hover:scale-105"
          title="WhatsApp Support"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
        </a>

        {/* Call Hotkey */}
        <a
          href={`tel:${settings.phone}`}
          className="p-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-xl flex items-center justify-center transition-all active:scale-95 hover:scale-105"
          title="Call LA PRO Support"
        >
          <Phone className="w-5 h-5 fill-current" />
        </a>
      </div>

      {/* 5. Wishlist Sidebar Drawer (Slide-In) */}
      <AnimatePresence>
        {showWishlistDrawer && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs" id="wishlist-drawer-backdrop" onClick={() => setShowWishlistDrawer(false)}>
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="w-full max-w-sm h-full flex flex-col p-6 shadow-2xl relative bg-slate-900 text-white border-l border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowWishlistDrawer(false)}
                className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-display font-extrabold text-lg tracking-tight mb-6 flex items-center gap-1.5">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" /> Your Saved Sashes
              </h3>

              <div className="flex-1 overflow-y-auto flex flex-col gap-4 font-sans text-xs">
                {wishlist.length === 0 ? (
                  <p className="text-slate-400 text-center py-16">No products saved to wishlist.</p>
                ) : (
                  products.filter(p => wishlist.includes(p.id)).map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200/50">
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg" />
                        <div>
                          <h4 className="font-display font-bold text-slate-900 dark:text-white leading-tight">{p.name}</h4>
                          <span className="text-[9px] text-blue-600 font-bold uppercase">{p.category}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => { setShowWishlistDrawer(false); handleNavigate('products', { selectedProductId: p.id }); }}
                          className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-[9px] uppercase tracking-wider"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleToggleWishlist(p.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg transition-colors"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
