/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, Star, Heart, CheckCircle, Scale, X, ArrowRight, BookOpen, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { DB } from '../lib/state';

interface ProductsProps {
  products: Product[];
  wishlist: string[];
  comparison: string[];
  onToggleWishlist: (id: string) => void;
  onToggleComparison: (id: string) => void;
  onClearComparison: () => void;
  onNavigate: (page: string, extra?: any) => void;
  selectedProductIdFromHome?: string | null;
  onClearSelectedProductId?: () => void;
}

const CATEGORIES = [
  'All Products',
  'Sliding Windows',
  'Casement Windows',
  'Sliding Doors',
  'French Doors',
  'Bathroom Ventilators',
  'Villa Windows'
];

export default function Products({
  products,
  wishlist,
  comparison,
  onToggleWishlist,
  onToggleComparison,
  onClearComparison,
  onNavigate,
  selectedProductIdFromHome,
  onClearSelectedProductId
}: ProductsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    selectedProductIdFromHome ? products.find(p => p.id === selectedProductIdFromHome) || null : null
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All Products' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenDetail = (p: Product) => {
    setSelectedProduct(p);
    setActiveImageIdx(0);
    if (onClearSelectedProductId) onClearSelectedProductId();
  };

  const handleCloseDetail = () => {
    setSelectedProduct(null);
    setActiveImageIdx(0);
  };

  const comparisonProducts = products.filter(p => comparison.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12 animate-fade-in" id="products-page">
      {/* 1. Header and Search controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" id="products-header">
        <div className="flex flex-col gap-2 max-w-lg">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">Product Catalog</span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Architectural uPVC Fenestration
          </h1>
          <p className="font-sans text-xs text-slate-500 leading-relaxed">
            Browse our heavy-duty sliding windows, robust casement doors, acoustic villa sashes, and high-performance glazed solutions.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative w-full md:w-80" id="search-bar-container">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search windows, doors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl font-sans text-xs text-slate-700 outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      {/* 2. Side-By-Side Product Comparison Panel (Visible if there are items chosen for comparison) */}
      {comparison.length > 0 && (
        <div className="bg-blue-50/50 border border-blue-100 p-6 rounded-3xl flex flex-col gap-6" id="comparison-panel">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-extrabold text-slate-900 text-lg">Product Comparison ({comparison.length}/3)</h3>
            </div>
            <button
              onClick={onClearComparison}
              className="text-xs font-semibold text-red-600 hover:text-red-800 flex items-center gap-1 transition-colors"
            >
              <X className="w-4 h-4" /> Clear All Comparison
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {comparisonProducts.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col gap-4 relative">
                <button
                  onClick={() => onToggleComparison(p.id)}
                  className="absolute top-2 right-2 p-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-400 rounded-full transition-all"
                  title="Remove from comparison"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-3">
                  <img src={p.images[0]} alt={p.name} className="w-12 h-12 object-cover rounded-lg" />
                  <div>
                    <h4 className="font-display font-extrabold text-slate-900 text-sm leading-snug">{p.name}</h4>
                    <span className="text-[10px] text-blue-600 font-bold uppercase">{p.category}</span>
                  </div>
                </div>
                {/* Specs List */}
                <div className="border-t border-slate-100 pt-3 flex flex-col gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Thickness</span>
                    <span className="text-slate-700 font-semibold">{p.specifications.thickness}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Glazing System</span>
                    <span className="text-slate-700 font-semibold">{p.specifications.glazing || 'Single/Double'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Sound Insulation</span>
                    <span className="text-slate-700 font-semibold">{p.specifications.soundInsulation || 'Upto 35 dB'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Frame Finish Colors</span>
                    <span className="text-slate-700 font-semibold">{p.frameColors.map(c => c.name).join(', ')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4" id="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4. Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200" id="empty-products">
          <p className="font-sans text-slate-400 text-sm">No products found matching your selection.</p>
          <button onClick={() => { setSearchTerm(''); setActiveCategory('All Products'); }} className="mt-4 text-xs text-blue-600 font-bold hover:underline">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="products-grid">
          {filteredProducts.map((p) => {
            const isWished = wishlist.includes(p.id);
            const isInCompare = comparison.includes(p.id);
            return (
              <div
                key={p.id}
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200/60 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                id={`product-card-${p.id}`}
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category overlay label */}
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white font-sans text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {p.category}
                  </span>

                  {/* Actions buttons overlay */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    <button
                      onClick={(e) => { e.stopPropagation(); onToggleWishlist(p.id); }}
                      className={`p-2 rounded-full backdrop-blur-md transition-all border ${
                        isWished
                          ? 'bg-rose-500 text-white border-rose-400'
                          : 'bg-white/80 hover:bg-white text-slate-600 border-white/20'
                      }`}
                      title={isWished ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWished ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        try {
                          onToggleComparison(p.id);
                        } catch (err: any) {
                          alert(err.message);
                        }
                      }}
                      className={`p-2 rounded-full backdrop-blur-md transition-all border ${
                        isInCompare
                          ? 'bg-blue-600 text-white border-blue-500'
                          : 'bg-white/80 hover:bg-white text-slate-600 border-white/20'
                      }`}
                      title={isInCompare ? 'Remove Comparison' : 'Add to Compare'}
                    >
                      <Scale className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-extrabold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                      {p.name}
                    </h3>
                    <p className="font-sans text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  {/* Quick specs pill row */}
                  <div className="grid grid-cols-2 gap-2 border-t border-b border-slate-100 py-3 text-[10px] font-sans">
                    <div className="flex flex-col">
                      <span className="text-slate-400 uppercase font-medium">Glazing</span>
                      <span className="text-slate-700 font-bold truncate">{p.specifications.glazing || 'Single/DGU'}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-slate-400 uppercase font-medium">Wall Thick</span>
                      <span className="text-slate-700 font-bold">{p.specifications.thickness}</span>
                    </div>
                  </div>

                  {/* Trigger buttons */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      onClick={() => handleOpenDetail(p)}
                      className="inline-flex items-center gap-1 font-sans font-bold text-xs text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> View Specs
                    </button>
                    <button
                      onClick={() => onNavigate('quote', { selectedProduct: p.name })}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans font-bold text-[10px] tracking-wider uppercase rounded-lg shadow-md shadow-blue-500/15 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      Enquiry <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 5. Detailed Product Sheet Overlay Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" id="product-modal">
          <div className="bg-white w-full max-w-4xl max-h-[85vh] rounded-3xl overflow-y-auto shadow-2xl border border-slate-200 animate-fade-in relative flex flex-col md:flex-row">
            {/* Close button */}
            <button
              onClick={handleCloseDetail}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-900/85 hover:bg-red-600 hover:text-white text-white rounded-full transition-all cursor-pointer"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Media panel */}
            <div className="md:w-1/2 bg-slate-100 flex flex-col">
              <div className="aspect-[4/3] md:h-[350px] w-full overflow-hidden relative group">
                <img
                  src={selectedProduct.images[activeImageIdx]}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Arrow navigation overlay */}
                {selectedProduct.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIdx((prev) => (prev === 0 ? selectedProduct.images.length - 1 : prev - 1));
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-slate-900/75 hover:bg-slate-900 active:scale-95 text-white rounded-full transition-all cursor-pointer opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md"
                      title="Previous Image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIdx((prev) => (prev === selectedProduct.images.length - 1 ? 0 : prev + 1));
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-slate-900/75 hover:bg-slate-900 active:scale-95 text-white rounded-full transition-all cursor-pointer opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md"
                      title="Next Image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip selection */}
              {selectedProduct.images.length > 1 && (
                <div className="flex flex-wrap gap-2 p-3 bg-slate-200/50 justify-center border-b border-slate-200/60">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIdx === idx ? 'border-blue-600 scale-105 shadow-sm' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${selectedProduct.name} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="p-6 bg-slate-50 flex-1 flex flex-col gap-4">
                <h4 className="font-display font-extrabold text-slate-900 text-sm tracking-tight flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Quality & Safety Guarantee
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs font-sans">
                  <div className="flex flex-col bg-white p-2.5 rounded-xl border border-slate-200/50">
                    <span className="text-slate-400 text-[9px] uppercase">Warranty</span>
                    <span className="text-slate-700 font-bold">{selectedProduct.warranty}</span>
                  </div>
                  <div className="flex flex-col bg-white p-2.5 rounded-xl border border-slate-200/50">
                    <span className="text-slate-400 text-[9px] uppercase">Windload Limit</span>
                    <span className="text-slate-700 font-bold">{selectedProduct.specifications.windLoad || 'Class 5 (3.0 kPa)'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Detailed info panel */}
            <div className="md:w-1/2 p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div>
                  <span className="bg-blue-50 text-blue-700 border border-blue-100 font-sans text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {selectedProduct.category}
                  </span>
                  <h2 className="font-display text-2xl font-black text-slate-900 tracking-tight mt-2">{selectedProduct.name}</h2>
                </div>

                <p className="font-sans text-xs text-slate-500 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Features list */}
                <div className="flex flex-col gap-2">
                  <h4 className="font-display font-bold text-slate-900 text-xs flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-blue-600" /> Highlight Features:
                  </h4>
                  <ul className="flex flex-col gap-1.5 pl-1">
                    {selectedProduct.features.map((feat, idx) => (
                      <li key={idx} className="font-sans text-xs text-slate-600 flex items-start gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" /> {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Available Colors */}
                <div className="flex flex-col gap-2">
                  <span className="font-display font-bold text-slate-900 text-xs">Standard Frame Colorways:</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.frameColors.map((col, ci) => (
                      <div key={ci} className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200/60 rounded-lg text-[10px] font-semibold text-slate-700">
                        <span className="w-3 h-3 rounded-full border border-slate-300" style={{ backgroundColor: col.hex }} />
                        {col.name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specs breakdown table */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/50 flex flex-col gap-1.5 text-xs font-sans">
                  <div className="flex justify-between py-1 border-b border-slate-200/40">
                    <span className="text-slate-400">Profile Wall Thickness</span>
                    <span className="text-slate-700 font-bold">{selectedProduct.specifications.thickness}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200/40">
                    <span className="text-slate-400">Water Tightness Limit</span>
                    <span className="text-slate-700 font-bold">{selectedProduct.specifications.waterTightness || 'Class 9A (600 Pa)'}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400">Acoustic Isolation Index</span>
                    <span className="text-slate-700 font-bold">{selectedProduct.specifications.soundInsulation || 'Upto 40 dB'}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={handleCloseDetail}
                  className="flex-1 py-3 border border-slate-200 hover:bg-slate-50 text-slate-600 font-sans text-xs font-bold uppercase rounded-xl transition-all cursor-pointer"
                >
                  Close Data Sheet
                </button>
                <button
                  onClick={() => {
                    handleCloseDetail();
                    onNavigate('quote', { selectedProduct: selectedProduct.name });
                  }}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans text-xs font-bold uppercase rounded-xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  Request Quote <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
