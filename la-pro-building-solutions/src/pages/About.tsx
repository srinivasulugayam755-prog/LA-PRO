/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Target, Eye, Award, Factory, Check, ChevronRight, ChevronLeft, ZoomIn } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import Lightbox from '../components/Lightbox';

// Factory local assets
import laproFactoryEntrance from '../assets/images/lapro_factory_entrance_1783175355772.jpg';
import laproWindowStacks from '../assets/images/lapro_window_stacks_1783175375443.jpg';
import laproLouveredVentilators from '../assets/images/lapro_louvered_ventilators_1783175394094.jpg';
import laproSlidingFrames from '../assets/images/lapro_sliding_frames_1783175407434.jpg';
import laproGlassWarehouse from '../assets/images/lapro_glass_warehouse_1783175422120.jpg';
import laproAssemblyFloor from '../assets/images/lapro_assembly_floor_1783175437889.jpg';
import laproManufacturingProcess from '../assets/images/upvc_manufacturing_process_1783176559103.jpg';
import laproQualityInspection from '../assets/images/upvc_quality_inspection_1783177264986.jpg';

import laproModernUpvcFactory from '../assets/images/modern_upvc_factory_1783176309643.jpg';
import laproUpvcFactoryFloor from '../assets/images/upvc_factory_floor_1783178099978.jpg';
import laproUpvcModernFactoryFacility from '../assets/images/upvc_modern_factory_facility_1783239049347.jpg';
import laproInstallationTechnicians from '../assets/images/upvc_installation_technicians_1783177183298.jpg';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const steps = [
    { num: '01', title: 'uPVC Profile Extrusion & Check', desc: 'Sourcing high-thickness, lead-free uPVC profiles tested against heavy UV radiation.' },
    { num: '02', title: 'Precision Profile Cutting', desc: 'Profiles are cut at exact 45-degree angles using specialized double-mitre saw rigs.' },
    { num: '03', title: 'Galvanized Steel Reinforcement', desc: 'Corrosion-proof zinc coated steel channels are slid into internal chambers for solid windload rigidity.' },
    { num: '04', title: 'Thermal Fusion Welding', desc: 'Sash corners are fused together at 250°C, forming a completely solid, structural unified corner joint.' },
    { num: '05', title: 'Hardware Integration & Glazing', desc: 'High-security multi-point locks, double-EPDM rubber gaskets, and Saint-Gobain Low-E glass sashes are fitted.' }
  ];

  const coreValues = [
    { title: 'Absolute Transparency', desc: 'Honest pricing, direct manufacturer warranty, and clear material grades.' },
    { title: 'German Engineering Precision', desc: 'Using certified machinery and top-tier global hardware standards.' },
    { title: 'Customer First Philosophy', desc: 'Comprehensive support from free site measurements up to prompt post-sale repairs.' }
  ];

  const factoryPhotos = [
    {
      url: laproFactoryEntrance,
      title: 'State-of-the-Art uPVC Manufacturing Plant',
      description: 'Our central uPVC fabrication facility in Patancheru, Hyderabad, fully integrated with German heavy extrusion machinery.'
    },
    {
      url: laproAssemblyFloor,
      title: 'Precision Assembly & Production Floor',
      description: 'Our advanced assembly layout featuring double-mitre cutting stations and automatic steel reinforcement insertion.'
    },
    {
      url: laproManufacturingProcess,
      title: 'High-Temperature Fusion Corner Welding',
      description: 'Automated seamless corner fusion welding joining uPVC profiles securely at 250°C for exceptional water and air-tightness.'
    },
    {
      url: laproGlassWarehouse,
      title: 'Saint-Gobain Glass Processing Center',
      description: 'In-house glass cutting, cleaning, and hermetic sealing lines for producing single pane, double-glazed, or low-E glass options.'
    },
    {
      url: laproWindowStacks,
      title: 'Multi-Chamber uPVC Profile Warehouse',
      description: 'Storage stacks of our premium, lead-free uPVC profiles pre-treated for high UV resistance under extreme Indian weather.'
    },
    {
      url: laproSlidingFrames,
      title: 'Reinforced Multi-Track Sliding Frames',
      description: 'Welded sliding frame profiles ready for hardware integration, equipped with internal galvanized steel cores.'
    },
    {
      url: laproQualityInspection,
      title: 'Dimensional Quality Control Checks',
      description: 'Rigorous multi-point testing for dimensional accuracy, corner weld strength, and water-resistance before leaving the plant.'
    },
    {
      url: laproLouveredVentilators,
      title: 'Specialized Bathroom Ventilator Production Line',
      description: 'Precision alignment and louver assembly for heavy-duty bathroom ventilators featuring standard mesh liners.'
    },
    {
      url: laproUpvcFactoryFloor,
      title: 'Automated High-Capacity Extrusion Floor',
      description: 'Our heavy-duty primary extrusion floor in Patancheru running multi-chamber profile fabrication.'
    },
    {
      url: laproModernUpvcFactory,
      title: 'Advanced CNC Double-Mitre Saw Station',
      description: 'Modern double-mitre saw cutting stations executing precise 45-degree corner joints to the millimeter.'
    },
    {
      url: laproUpvcModernFactoryFacility,
      title: 'Patancheru Plant Modern Assembly Bay',
      description: 'Spacious, highly structured assembly bay optimized for heavy wind-resistant architectural glass loading and hardware integration.'
    },
    {
      url: laproInstallationTechnicians,
      title: 'Professional On-Site Installation Team',
      description: 'Our certified field engineers performing precise alignments, anchoring, and EPDM weather-proofing at luxury villa sites.'
    }
  ];

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePhotoIdx((prev) => (prev === 0 ? factoryPhotos.length - 1 : prev - 1));
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePhotoIdx((prev) => (prev === factoryPhotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-20 animate-fade-in" id="about-page">
      {/* 1. Header Banner */}
      <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto items-center">
        <BrandLogo showTagline={true} light={false} className="scale-110 mb-2" />
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">Our Story</span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Pioneering Premium uPVC Solutions in Hyderabad
        </h1>
        <p className="font-sans text-base text-slate-500 leading-relaxed">
          For over a decade, LA PRO Building Solutions has worked diligently to fabricate high-insulation doors and windows. Based in the active industrial zone of Patancheru, we cater to architectural luxury villas, commercial tech complexes, and residential townships.
        </p>
      </div>

      {/* 2. Visual Split Grid - Mission / Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="about-mv-grid">
        <div className="p-8 bg-blue-50/50 border border-blue-100 rounded-3xl flex flex-col gap-4">
          <div className="p-3 bg-blue-600 text-white rounded-xl w-fit">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Our Mission</h2>
          <p className="font-sans text-sm text-slate-600 leading-relaxed">
            To manufacture and install the most energy-efficient, robust, and acoustically isolating uPVC products in India. We aim to help modern households and corporations save carbon emissions and energy bills through state-of-the-art building insulation.
          </p>
        </div>

        <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl flex flex-col gap-4">
          <div className="p-3 bg-slate-900 text-white rounded-xl w-fit">
            <Eye className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Our Vision</h2>
          <p className="font-sans text-sm text-slate-600 leading-relaxed">
            To become the premier trusted manufacturer of luxury fenestration systems in South India, celebrated for absolute precision, zero-waste manufacturing, and custom architectural solutions that elevate home aesthetics.
          </p>
        </div>
      </div>

      {/* 3. Factory Showcase & Company History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" id="about-showcase-grid">
        <div className="flex flex-col gap-6">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">The Factory Floor</span>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">
            Our High-Capacity Patancheru Fabrication Plant
          </h2>
          <p className="font-sans text-sm text-slate-500 leading-relaxed">
            Conveniently situated opposite the Old ESI Hospital in the Patancheru Industrial Development Area (IDA), our manufacturing warehouse spans a spacious layout fully optimized for precise, multi-batch extrusion handling and assembly.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
              <Check className="w-5 h-5 text-blue-600 shrink-0" /> Lead-Free Materials
            </div>
            <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
              <Check className="w-5 h-5 text-blue-600 shrink-0" /> Heavy CNC Machinery
            </div>
            <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
              <Check className="w-5 h-5 text-blue-600 shrink-0" /> Skilled Technicians
            </div>
            <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
              <Check className="w-5 h-5 text-blue-600 shrink-0" /> Certified QA Testing
            </div>
          </div>
          
          {/* Thumbnails list for fast navigation */}
          <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 mt-2">
            <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Factory Stage to View:</span>
            <div className="flex flex-wrap gap-2">
              {factoryPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`px-2.5 py-1 text-[10px] font-bold font-sans rounded-lg transition-all cursor-pointer border ${
                    activePhotoIdx === idx
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-100'
                  }`}
                >
                  Stage {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Slideshow Panel */}
        <div className="flex flex-col gap-3">
          <div 
            onClick={() => setLightboxIndex(activePhotoIdx)}
            className="group relative aspect-video rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 cursor-pointer"
            title="Click to view photo in extreme high-clarity fullscreen"
          >
            <img
              src={factoryPhotos[activePhotoIdx].url}
              alt={factoryPhotos[activePhotoIdx].title}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-95"
              referrerPolicy="no-referrer"
            />
            
            {/* Top right badges */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-md text-white font-mono text-[10px] font-bold rounded-full border border-white/10">
                {activePhotoIdx + 1} / {factoryPhotos.length}
              </span>
              <div className="p-2 bg-white/95 text-blue-600 rounded-xl shadow-md group-hover:scale-110 transition-transform">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={handlePrevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-slate-900/70 hover:bg-slate-900/95 text-white rounded-full backdrop-blur-sm transition-all border border-white/10 hover:scale-110 cursor-pointer"
              title="Previous Photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-slate-900/70 hover:bg-slate-900/95 text-white rounded-full backdrop-blur-sm transition-all border border-white/10 hover:scale-110 cursor-pointer"
              title="Next Photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Text caption overlay */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-6 pt-16 flex flex-col gap-1">
              <h3 className="font-display font-bold text-white text-base leading-tight">
                {factoryPhotos[activePhotoIdx].title}
              </h3>
              <p className="font-sans text-gray-300 text-xs leading-relaxed max-w-lg">
                {factoryPhotos[activePhotoIdx].description}
              </p>
            </div>
          </div>
          <p className="font-sans text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
            <span>💡 Pro-tip: Click on the image to view with absolute clarity in full screen zoom mode.</span>
          </p>
        </div>
      </div>

      {/* 4. Manufacturing Process Steps */}
      <div className="flex flex-col gap-12" id="about-process-section">
        <div className="flex flex-col gap-2 text-center max-w-xl mx-auto">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">The Engineering</span>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">How We Fabricate</h2>
          <p className="font-sans text-xs text-slate-500 leading-relaxed">
            Step-by-step breakdown of how a raw uPVC profile is transformed into a highly insulated, wind-resistant door or window.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6" id="about-process-grid">
          {steps.map((s, idx) => (
            <div key={idx} className="relative flex flex-col gap-3 p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="font-display text-3xl font-black text-blue-100 group-hover:text-blue-500 transition-colors leading-none">
                {s.num}
              </div>
              <h4 className="font-display font-bold text-slate-900 text-sm leading-snug">{s.title}</h4>
              <p className="font-sans text-[11px] text-slate-500 leading-relaxed">{s.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 p-1 bg-blue-50 text-blue-400 rounded-full border border-blue-100">
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 5. Trust and Certifications */}
      <div className="py-12 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center gap-12" id="about-trust-certifications">
        <div className="flex flex-col gap-4 lg:w-1/2">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-400">Guaranteed Resilience</span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">ISO & Wind Load Certified</h3>
          <p className="font-sans text-sm text-gray-400 leading-relaxed">
            Our products undergo rigorous testing to survive wind loads of up to 3000 Pascals (suited for 30+ floor high-rises), are certified completely weatherproof, water-tight, and feature fire-retardant properties to give you complete peace of mind.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <span className="bg-white/10 px-3 py-1.5 rounded-lg font-mono text-xs text-blue-300 font-bold border border-white/10">ISO 9001:2015</span>
            <span className="bg-white/10 px-3 py-1.5 rounded-lg font-mono text-xs text-blue-300 font-bold border border-white/10">RoHS Lead-Free Certified</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:w-1/2">
          {coreValues.map((v, i) => (
            <div key={i} className="flex flex-col gap-2 p-5 bg-white/5 border border-white/10 rounded-2xl">
              <h4 className="font-display font-bold text-sm text-blue-200">{v.title}</h4>
              <p className="font-sans text-xs text-gray-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 6. High-Clarity Lightbox View */}
      {lightboxIndex !== null && (
        <Lightbox
          images={factoryPhotos}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}

    </div>
  );
}
