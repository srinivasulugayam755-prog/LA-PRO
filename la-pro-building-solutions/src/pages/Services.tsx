/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Settings, Truck, Wrench, Shield, RefreshCw, Compass, Ruler, HelpCircle, PhoneCall, Calendar, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const primaryServices = [
    {
      title: 'Precision Manufacturing',
      desc: 'Our state-of-the-art Patancheru facility uses fully computerized thermal welding, corner cleaning, and double-mitre profile cutting. We guarantee millimetre-level precision on every single window and door frame, using world-class lead-free uPVC compounds.',
      icon: Settings,
      color: 'bg-blue-600/10 text-blue-600',
      specs: ['CNC profile cutting saw rigs', '250°C heavy-duty corner fusion', 'Reinforced internal steel profiles']
    },
    {
      title: 'Reliable Profile Supply',
      desc: 'We operate heavy-capacity transit fleets to securely distribute, pack, and transport uPVC profiles, hardware, and completed sashes directly to construction hubs, builders, gated society builders, and residential societies.',
      icon: Truck,
      color: 'bg-emerald-600/10 text-emerald-600',
      specs: ['Secured anti-shatter packaging', 'Punctual logistics dispatch', 'High-capacity commercial orders']
    },
    {
      title: 'Professional On-Site Installation',
      desc: 'Our certified engineering crews handle alignment, heavy anchor bolting, and dual-layer weather silicone sealing. We ensure absolute sound-damping and rain-blocking. Every sash undergoes dynamic level checks before final sign-off.',
      icon: Wrench,
      color: 'bg-amber-600/10 text-amber-600',
      specs: ['Perfect vertical laser leveling', 'Industrial masonry anchor bolts', 'Dow-Corning weatherproof silicone seal']
    }
  ];

  const maintenanceServices = [
    {
      title: 'Acoustic & Thermal Audits',
      desc: 'Using high-frequency sound meters to measure decibel leakage and identify weak window frames that require acoustic glass retrofitting.',
      icon: Shield,
      color: 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20'
    },
    {
      title: 'Gaskets & Sealant Retrofitting',
      desc: 'Replacing worn-out EPDM rubber seals or applying fresh anti-fungal heavy silicone to block monsoon rain seepages completely.',
      icon: RefreshCw,
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
    },
    {
      title: 'Bespoke Architectural CAD Design',
      desc: 'Developing specialized windload layout drawings, bay-angle calculations, and combination designs optimized for luxury homes.',
      icon: Compass,
      color: 'bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20'
    },
    {
      title: 'Free On-Site Laser Measurements',
      desc: 'Our field engineers visit your property in Hyderabad, take absolute dimensions, and analyze structure thickness completely free.',
      icon: Ruler,
      color: 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-24 animate-fade-in" id="services-page">
      {/* 1. Header Hero */}
      <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 font-display">Turnkey Fenestration</span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          End-to-End uPVC Services & Support
        </h1>
        <p className="font-sans text-base text-slate-500 leading-relaxed">
          From early spatial concept and digital site measurement to factory-level heavy manufacturing and final airtight installations, LA PRO ensures absolute professional craftsmanship at every step.
        </p>
      </div>

      {/* 2. Primary Large Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="primary-services-grid">
        {primaryServices.map((serv, idx) => {
          const Icon = serv.icon;
          return (
            <div
              key={idx}
              className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200/50 transition-all duration-300 flex flex-col justify-between"
              id={`service-primary-${idx}`}
            >
              <div className="flex flex-col gap-6">
                <div className={`p-4 rounded-2xl w-fit ${serv.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-display font-extrabold text-slate-900 text-xl group-hover:text-blue-600 transition-colors">
                    {serv.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 leading-relaxed">
                    {serv.desc}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-6 pt-5 flex flex-col gap-2">
                <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider">Features Include:</span>
                <ul className="flex flex-col gap-1.5 pl-1">
                  {serv.specs.map((spec, si) => (
                    <li key={si} className="font-sans text-[11px] text-slate-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Maintenance & Consulting Grid */}
      <div className="flex flex-col gap-12" id="maintenance-services-section">
        <div className="flex flex-col gap-2 text-center max-w-xl mx-auto">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">Post-Installation Support</span>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">Specialized Consultation & Maintenance</h2>
          <p className="font-sans text-xs text-slate-500 leading-relaxed">
            We don\'t just supply and install. We protect your asset over the long run with diagnostic checks, restoration, and professional design consultants.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="maintenance-services-grid">
          {maintenanceServices.map((serv, idx) => {
            const Icon = serv.icon;
            return (
              <div key={idx} className="p-6 bg-slate-50 hover:bg-white border border-slate-100 hover:border-slate-200/60 rounded-2xl transition-all duration-300 flex flex-col gap-4">
                <div className={`p-2.5 border rounded-xl w-fit transition-all duration-300 ${serv.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-display font-extrabold text-slate-900 text-sm leading-snug">{serv.title}</h4>
                  <p className="font-sans text-[11px] text-slate-500 leading-relaxed">{serv.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Consultation Callout Section */}
      <div className="bg-gradient-to-r from-slate-900 via-brand-blue-900/60 to-slate-950 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-brand-blue-500/20" id="services-callout">
        <div className="flex flex-col gap-3 max-w-xl">
          <span className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-[10px] font-bold text-amber-400 uppercase tracking-wider w-fit">
            <HelpCircle className="w-3.5 h-3.5" /> Fast Site Inspections
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">Need Custom Dimensions or Windload Consultation?</h3>
          <p className="font-sans text-sm text-slate-300 leading-relaxed">
            Schedule a completely free on-site visit. Our structural engineers will measure frame profiles and provide full technical estimates.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => onNavigate('quote')}
            style={{ color: '#0F172A' }}
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 font-sans text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center shadow-lg hover:scale-[1.02] active:scale-95 shadow-amber-500/10"
          >
            <Calendar className="w-4 h-4 text-slate-900" /> Book Free Site Visit
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 bg-brand-blue-600 hover:bg-brand-blue-500 text-white border border-brand-blue-500/50 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center hover:scale-[1.02] active:scale-95"
          >
            <PhoneCall className="w-4 h-4 text-white" /> Call Advisor <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
