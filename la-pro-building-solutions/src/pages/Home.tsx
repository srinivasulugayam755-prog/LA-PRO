/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Droplets, Wind, Thermometer, Sun, Timer, Award, CheckCircle, ArrowRight, Phone, MessageSquare, Star, Users, Briefcase, ThumbsUp, Image } from 'lucide-react';
import { Product, SystemSettings } from '../types';
import BrandLogo from '../components/BrandLogo';
import upvcFactoryFloor from '../assets/images/upvc_modern_factory_facility_1783239049347.jpg';
import luxuryVillaUpvc from '../assets/images/luxury_villa_upvc_installation_1783178525604.jpg';

interface HomeProps {
  products: Product[];
  settings: SystemSettings;
  onNavigate: (page: string, extra?: any) => void;
}

const HERO_BG_IMAGES = [
  luxuryVillaUpvc, // Premium Villa with Large UPVC Windows
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80', // Sliding Balcony
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80'  // Clean Modern Window Framing
];

export default function Home({ products, settings, onNavigate }: HomeProps) {
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);

  // Auto scroll background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev + 1) % HERO_BG_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const featuredProducts = products.slice(0, 3);

  const stats = [
    { value: '10+', label: 'Years Experience', icon: Timer },
    { value: '500+', label: 'Happy Customers', icon: Users },
    { value: '1000+', label: 'Projects Completed', icon: Briefcase },
    { value: '100%', label: 'Satisfaction Rate', icon: ThumbsUp }
  ];

  const highlights = [
    { title: 'Premium Quality', desc: 'Sourced from international lead-free lead formulations.', icon: Award, color: 'text-amber-500 bg-amber-500/10' },
    { title: 'Water Resistant', desc: 'Fitted with advanced triple-seal EPDM rubber gaskets.', icon: Droplets, color: 'text-blue-500 bg-blue-500/10' },
    { title: 'Dust Resistant', desc: 'Blocks high suspended particulates in industrial zones.', icon: Wind, color: 'text-cyan-500 bg-cyan-500/10' },
    { title: 'Noise Reduction', desc: 'Acoustic glass insulation dampens outdoor sound by up to 40dB.', icon: Shield, color: 'text-indigo-500 bg-indigo-500/10' },
    { title: 'Energy Efficient', desc: 'Multi-chamber build keeps interiors cool and saves power.', icon: Thermometer, color: 'text-emerald-500 bg-emerald-500/10' },
    { title: 'UV Resistant', desc: 'No fading, peeling, or cracking under harsh sunlight.', icon: Sun, color: 'text-orange-500 bg-orange-500/10' },
    { title: 'Long Life', desc: 'Weather-hardened profiles that last for decades.', icon: Sparkles, color: 'text-purple-500 bg-purple-500/10' }
  ];

  const brands = [
    { name: 'VEKA', role: 'German uPVC Profiles' },
    { name: 'REHAU', role: 'Premium Profile Systems' },
    { name: 'Saint-Gobain', role: 'Toughened / Low-E Glass' },
    { name: 'Yale', role: 'High-Security Locks' },
    { name: 'Roto', role: 'European Friction Stays' },
    { name: 'Deceuninck', stroke: 'Structural Integrity' }
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden" id="homepage-container">
      {/* 1. Full-screen Hero Section */}
      <section className="relative h-[92vh] w-full flex items-center justify-center text-white" id="hero-section">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHeroIdx}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${HERO_BG_IMAGES[currentHeroIdx]}')` }}
            id="hero-bg-div"
          />
        </AnimatePresence>
        {/* Deep, premium gradient overlay for high typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/50" />
        
        {/* Glowing atmospheric orb background for Sophisticated Dark style */}
        <div className="absolute -left-20 top-1/4 w-64 h-64 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col max-w-2xl gap-4"
          >
            {/* Hero Brand Logo Integration */}
            <BrandLogo light={true} showTagline={true} className="scale-110 origin-left mb-2" />

            {/* Small glass-pill tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-blue-300 font-sans text-xs font-bold tracking-widest uppercase w-fit">
              <Sparkles className="w-3.5 h-3.5" /> High-Performance Architectural Glazing
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
              Premium uPVC <br />
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Windows & Doors</span>
            </h1>

            <p className="font-sans text-lg sm:text-xl text-gray-300 font-medium tracking-wide">
              Strong • Stylish • Durable • Energy Efficient
            </p>

            <p className="font-sans text-sm sm:text-base text-gray-400 leading-relaxed max-w-lg">
              Precision-fabricated solutions designed to insulate your living space from water, dust, and external sound. Built for luxury villas, modern apartments, and green commercial offices in Hyderabad.
            </p>
          </motion.div>

          {/* Call to Actions buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 mt-4 w-full"
            id="hero-cta-buttons"
          >
            <button
              onClick={() => onNavigate('quote')}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans font-bold text-sm tracking-wider uppercase rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 cursor-pointer"
            >
              Get Free Quote <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/30 backdrop-blur-md font-sans font-bold text-sm tracking-wider uppercase rounded-xl transition-all cursor-pointer"
            >
              Contact Us
            </button>
            <a
              href={`tel:${settings.phone}`}
              className="p-4 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-xl active:scale-95 transition-all flex items-center justify-center shadow-lg"
              title="Call Us Now"
            >
              <Phone className="w-5 h-5 fill-current" />
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber}?text=Hi,%20I%20am%20interested%20in%20uPVC%20windows%20and%20doors%20for%20my%20property.`}
              target="_blank"
              rel="noreferrer"
              className="p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl active:scale-95 transition-all flex items-center justify-center shadow-lg"
              title="WhatsApp Chat"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. Brand Statistics Bar */}
      <section className="relative z-20 -mt-12 max-w-5xl mx-auto px-6 w-full" id="stats-section">
        <div className="glass-panel grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl shadow-xl shadow-slate-900/5">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center gap-1 border-r border-slate-200/50 last:border-0" id={`stat-${i}`}>
                <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600 mb-1">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{stat.value}</span>
                <span className="font-sans text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 w-full flex flex-col gap-12" id="why-choose-us">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-slate-100 pb-8">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">The LA PRO Standard</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Customers Choose Our Premium uPVC Solutions
            </h2>
          </div>
          <p className="font-sans text-sm text-slate-500 max-w-sm leading-relaxed">
            Our products combine state-of-the-art European structural technology with customized, weather-hardened profiles that thrive under tropical climates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="why-choose-us-grid">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="group p-6 bg-white hover:bg-slate-50 border border-slate-100 hover:border-slate-200/80 rounded-2xl shadow-sm transition-all duration-300 flex flex-col gap-4 hover:-translate-y-1"
              id={`highlight-card-${idx}`}
            >
              <div className={`p-3 rounded-xl w-fit ${item.color} transition-colors group-hover:scale-110 duration-300`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                <p className="font-sans text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Products Slider */}
      <section className="py-20 bg-slate-50 border-y border-slate-100 w-full" id="featured-products">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 font-display">Featured Sashes</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">Manufactured to Perfection</h2>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 font-sans font-bold text-sm text-blue-600 hover:text-blue-800 transition-colors group cursor-pointer"
            >
              View Full Product Range <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="featured-products-grid">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-md shadow-slate-200/50 hover:shadow-lg border border-slate-100 transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate('products', { selectedProductId: p.id })}
                id={`featured-card-${p.id}`}
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-blue-600 text-white font-sans text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {p.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {p.name}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {p.features.slice(0, 2).map((feat, fi) => (
                      <span key={fi} className="inline-flex items-center gap-1 text-[10px] font-sans text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        <CheckCircle className="w-2.5 h-2.5 text-emerald-500" /> {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 Interactive Cost Estimator Section Callout */}
      <section className="py-12 max-w-7xl mx-auto px-6 w-full" id="pricing-calculator-callout">
        <div className="bg-[#151F32] border border-white/10 rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-xl">
          <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-blue-600/10 blur-[90px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 uppercase tracking-wider w-fit">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping" /> Transparent Costing
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Calculate Your Custom uPVC Estimate Instantly
            </h2>
            <p className="font-sans text-sm text-slate-400 leading-relaxed">
              No guesswork or manual calculations. Select your window profiles, enter custom height and width parameters, choose acoustic glazed security glass, customize lamination finishes, and generate a transparent, itemized factory cost estimate.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2 font-sans text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> SFT-based calculations
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Frame woodgrain surcharges
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Acoustic double glazing add-ons
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => onNavigate('pricing')}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-sans text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-600/15"
            >
              Launch Price Calculator <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('quote')}
              className="px-8 py-4 bg-slate-900 hover:bg-slate-800 active:scale-95 text-slate-300 border border-white/5 font-sans text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all cursor-pointer text-center"
            >
              Submit Custom Drawing
            </button>
          </div>
        </div>
      </section>

      {/* 5. Production Facility Preview */}
      <section className="py-24 max-w-7xl mx-auto px-6 w-full" id="factory-preview">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
            <img
              src={upvcFactoryFloor}
              alt="LA PRO Advanced uPVC Profile Manufacturing Facility"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Ambient detail overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-6 glass-panel-dark rounded-2xl text-white">
              <span className="font-sans text-[10px] font-black text-blue-300 uppercase tracking-widest">PATANCHERU INDUSTRIAL UNIT</span>
              <h4 className="font-display font-extrabold text-lg mt-1">Advanced uPVC Profile Manufacturing Facility</h4>
            </div>
          </div>

          <div className="flex flex-col gap-6 justify-center">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">PATANCHERU INDUSTRIAL UNIT</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Advanced uPVC Profile Manufacturing Facility
            </h2>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              State-of-the-art manufacturing unit equipped with advanced CNC machines, precision welding technology, automated profile processing, and strict quality control for producing premium uPVC windows and doors.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm">German Profile Technologies</h4>
                  <p className="font-sans text-xs text-slate-500">Fabricating high density multichambered profiles from market leaders.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm">100% Lead-Free & Eco-Friendly</h4>
                  <p className="font-sans text-xs text-slate-500">Formulated with premium environmental compounds, fully recyclable.</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <button
                onClick={() => onNavigate('about')}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-sans text-xs font-bold tracking-wider uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Learn Our Process <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onNavigate('gallery')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-sans text-xs font-bold tracking-wider uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-blue-600/15"
              >
                <Image className="w-3.5 h-3.5" /> Factory Tour Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Partner Brands Ticker */}
      <section className="py-12 bg-slate-50 border-t border-slate-100" id="brand-ticker">
        <div className="max-w-7xl mx-auto px-6 text-center flex flex-col gap-6">
          <span className="font-sans text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            Engineered with Globally Certified Partners
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-75">
            {brands.map((b, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="font-display font-extrabold text-xl text-slate-700 tracking-tight">
                  {b.name}
                </span>
                <span className="font-mono text-[9px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                  {b.role || b.stroke}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
