/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn } from 'lucide-react';
import { GalleryItem } from '../types';
import Lightbox from '../components/Lightbox';

interface GalleryProps {
  galleryItems: GalleryItem[];
}

const GALLERY_CATEGORIES = [
  { id: 'all', name: 'All Photos' },
  { id: 'completed-villas', name: 'Completed Villas' },
  { id: 'windows', name: 'Premium Windows' },
  { id: 'casement-windows', name: 'Casement Windows' },
  { id: 'doors', name: 'Premium Doors' },
  { id: 'casement-doors', name: 'Casement Doors' },
  { id: 'ventilators', name: 'Ventilators' }
];

export default function Gallery({ galleryItems }: GalleryProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Filter items with backwards compatibility for old 'products' category
  const filteredItems = galleryItems.filter((item) => {
    if (activeTab === 'all') return true;
    if (item.category === activeTab) return true;

    // Map legacy 'products' category dynamically to appropriate tab
    if (item.category === 'products') {
      const titleLower = item.title.toLowerCase();
      if (activeTab === 'windows' && titleLower.includes('window')) return true;
      if (activeTab === 'doors' && titleLower.includes('door')) return true;
      if (activeTab === 'ventilators' && (titleLower.includes('ventilator') || titleLower.includes('vent'))) return true;
    }
    return false;
  });

  // Convert filtered items to Lightbox format
  const lightboxImages = filteredItems.map((item) => ({
    url: item.imageUrl,
    title: item.title,
    description: item.description
  }));

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12 animate-fade-in" id="gallery-page">
      {/* 1. Header description */}
      <div className="flex flex-col gap-2 max-w-xl" id="gallery-header">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">Media Showcase</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
          Our Facilities & Projects Gallery
        </h1>
        <p className="font-sans text-xs text-slate-500 leading-relaxed">
          Explore our advanced uPVC manufacturing facility, heavy extrusion warehouses, high-temperature fusion welders, and premium residential and commercial projects completed across Hyderabad.
        </p>
      </div>

      {/* 2. Controls & Tabs Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6" id="gallery-controls-panel">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5" id="gallery-tabs">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-sans transition-all flex items-center gap-1.5 cursor-pointer border ${
                activeTab === cat.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200/80 hover:text-slate-900'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Media Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <ImageIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="font-sans text-slate-400 text-sm">No photos available under this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="gallery-grid">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(index)}
              onMouseEnter={() => setHoveredIdx(index)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer relative flex flex-col h-full"
              id={`gallery-item-${item.id}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Hover glassmorphic action panel */}
                <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white hover:scale-110 transition-transform">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-1 flex-1 bg-white">
                <span className="font-sans text-[9px] font-bold text-blue-600 uppercase tracking-widest leading-none">
                  {item.category === 'facilities' ? 'Factory Facility' 
                   : item.category === 'completed' ? 'Completed Project' 
                   : item.category === 'completed-villas' ? 'Completed Villa' 
                   : item.category === 'windows' ? 'Premium Window'
                   : item.category === 'casement-windows' ? 'Casement Window'
                   : item.category === 'doors' ? 'Premium Door'
                   : item.category === 'casement-doors' ? 'Casement Door'
                   : item.category === 'ventilators' ? 'Ventilator'
                   : item.category.replace('-', ' ').replace('_', ' ')}
                </span>
                <h3 className="font-display font-bold text-slate-900 text-xs truncate mt-1">
                  {item.title}
                </h3>
                <p className="font-sans text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. Mount Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={handleCloseLightbox}
        />
      )}
    </div>
  );
}
