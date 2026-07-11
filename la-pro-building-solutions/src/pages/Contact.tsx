/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, PhoneCall, CheckCircle2, ExternalLink } from 'lucide-react';
import { SystemSettings, Enquiry } from '../types';
import BrandLogo from '../components/BrandLogo';

interface ContactProps {
  settings: SystemSettings;
  onAddEnquiry: (item: Enquiry) => void;
}

export default function Contact({ settings, onAddEnquiry }: ContactProps) {
  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !message) {
      alert('Please fill out all required fields.');
      return;
    }

    const newEnquiry: Enquiry = {
      id: 'enq-' + Date.now(),
      name,
      phone,
      email,
      message,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    onAddEnquiry(newEnquiry);
    setSubmitted(true);

    // Reset fields after some seconds
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-16 animate-fade-in" id="contact-page">
      {/* 1. Header description */}
      <div className="flex flex-col gap-2 text-center max-w-2xl mx-auto" id="contact-header">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-400">Connect with Us</span>
        <h1 className="font-display text-4xl font-extrabold text-white tracking-tight leading-none">
          Contact LA PRO Building Solutions
        </h1>
        <p className="font-sans text-sm text-slate-300 leading-relaxed mt-2">
          Get in touch with our fabrication plant or sales consultants. Visit our office in Patancheru or request a fast phone call.
        </p>
      </div>

      {/* 2. Visual Split: Contact info vs Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-split-grid">
        {/* Left segment: Contact Details (Spans 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-8 justify-between" id="contact-info-panel">
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-2xl font-bold text-white">Official Office & Factory</h2>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-2xl shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-bold text-white text-sm">Our Location</span>
                <p className="font-sans text-xs text-slate-300 leading-relaxed max-w-sm">
                  {settings.address}
                </p>
                {settings.googleMapUrl && (
                  <a
                    href={settings.googleMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[11px] text-blue-400 hover:text-blue-300 hover:underline font-bold flex items-center gap-1 mt-1"
                  >
                    Open in Google Maps <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-2xl shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-bold text-white text-sm">Direct Phone Call</span>
                <a href={`tel:${settings.phone}`} className="font-sans text-xs text-blue-400 hover:text-blue-300 hover:underline font-bold">
                  {settings.phone}
                </a>
                <span className="text-[10px] font-sans text-slate-300 font-medium">Available only Business hours</span>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-2xl shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-bold text-white text-sm">Official Email Address</span>
                <a href={`mailto:${settings.email}`} className="font-sans text-xs text-blue-400 hover:text-blue-300 hover:underline font-bold">
                  {settings.email}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-2xl shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-bold text-white text-sm">Business Operations Hours</span>
                <p className="font-sans text-xs text-slate-300 leading-relaxed">
                  {settings.hours}
                </p>
              </div>
            </div>

            {/* Interactive Business Card Replica */}
            <div className="mt-2 border-t border-slate-800 pt-6">
              <span className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-3 block">Official Business Card</span>
              <div className="relative overflow-hidden w-full max-w-sm aspect-[1.75/1] bg-[#fdfdfd] border border-slate-200/80 rounded-2xl shadow-lg p-5 flex flex-col justify-between hover:shadow-xl hover:border-[#29A6E1]/50 transition-all duration-300 transform hover:-translate-y-1 hover:rotate-[0.5deg] group select-none">
                {/* Authentic Linen Card Background Texture */}
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-50/50 via-white to-sky-50/30 pointer-events-none" />
                
                {/* Header Row */}
                <div className="flex justify-between items-start gap-2 z-10">
                  <div className="flex flex-col">
                    <span className="font-display font-black text-[#1B4F93] text-xs tracking-tight">Jadi Sunitha</span>
                    <span className="font-sans text-[7.5px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">Proprietor</span>
                  </div>
                  
                  {/* Phone number with blue icon, matching the physical card */}
                  <div className="flex flex-col gap-0.5 font-sans text-[8px] font-extrabold text-[#1B4F93] items-end justify-center">
                    <div className="flex items-center gap-1">
                      <a href="tel:+919912999570" className="hover:text-[#29A6E1] transition-all tracking-wide">+91 9912 999 570</a>
                      <div className="w-2.5 h-2.5 bg-[#29A6E1] rounded-[1px] flex items-center justify-center text-[5px] text-white">
                        <Phone className="w-1.5 h-1.5 fill-current stroke-none text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Brand Identity with Horizontally Aligned Logo & Styled Text */}
                <div className="flex items-center gap-2.5 justify-center my-auto py-1 z-10">
                  <svg
                    className="w-10 h-10 shrink-0 transition-transform duration-300 hover:scale-105"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Blue Roof & Wall Line */}
                    <path
                      d="M 19 56 L 19 44 L 13 46 L 50 15 L 72 35"
                      stroke="#29A6E1"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* 4-Pane Window Grid in Muted Grey */}
                    <rect x="39" y="41" width="8" height="8" rx="1.5" fill="#5D6770" />
                    <rect x="51" y="41" width="8" height="8" rx="1.5" fill="#5D6770" />
                    <rect x="39" y="53" width="8" height="8" rx="1.5" fill="#5D6770" />
                    <rect x="51" y="53" width="8" height="8" rx="1.5" fill="#5D6770" />

                    {/* Dark Blue Swoosh Crescent */}
                    <path
                      d="M 10,56 C 20,74 40,78 52,78 C 68,78 82,68 86,48 C 78,64 62,68 50,68 C 34,68 18,62 10,56 Z"
                      fill="#1B4F93"
                    />
                  </svg>
                  <div className="flex flex-col text-left">
                    <span className="font-display font-black text-[13px] tracking-wide text-[#1B4F93] leading-none whitespace-nowrap">
                      <span className="text-[#29A6E1]">LA PRO</span> BUILDING SOLUTIONS
                    </span>
                    <div className="h-[1px] bg-[#29A6E1] w-full my-0.5" />
                    <span className="font-sans text-[8px] font-bold text-[#29A6E1] tracking-[0.08em] uppercase leading-none">
                      uPVC Doors & Windows
                    </span>
                  </div>
                </div>

                {/* Footer Row (Address and Email exactly matching the physical card) */}
                <div className="flex flex-col gap-0.5 z-10 text-center w-full mt-auto border-t border-slate-100/70 pt-2">
                  <p className="font-sans text-[7px] text-slate-500 font-semibold leading-tight">
                    74/1 & 75/A, Industrial Development Area, Opp. Old ESI Hospital,
                  </p>
                  <p className="font-sans text-[7px] text-slate-500 font-semibold leading-tight">
                    Patancheru, Sangareddy, Telangana - 502319.
                  </p>
                  <div className="flex justify-center items-center text-[7px] font-sans text-slate-500 gap-1 mt-0.5">
                    <span className="font-bold text-slate-600">Email :</span>
                    <a href="mailto:laprobuildingsolutions@gmail.com" className="hover:text-blue-600 transition-colors font-semibold">laprobuildingsolutions@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Socials & Floating CTAs shortcut */}
          <div className="flex flex-col gap-4 border-t border-slate-800 pt-6">
            <span className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Fast Mobile Actions</span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${settings.whatsappNumber}?text=Hello%20LA%20PRO%20team,%20I%20am%20interested%20in%20obtaining%20a%20quote.`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-sans text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp
              </a>
              <a
                href={`tel:${settings.phone}`}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md transition-all"
              >
                <PhoneCall className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Right segment: Contact Form (Spans 7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 p-8 sm:p-10 rounded-3xl shadow-xl" id="contact-form-panel">
          <div className="flex flex-col gap-1.5 mb-6">
            <h3 className="font-display text-xl font-extrabold text-slate-900 tracking-tight">Drop Us a Message</h3>
            <p className="font-sans text-[11px] text-slate-600">
              Our support team generally responds to all business inquiries within 2 hours.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-2xl text-center flex flex-col items-center gap-3 animate-fade-in" id="contact-success">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
              <div className="flex flex-col gap-1">
                <h4 className="font-display font-extrabold text-slate-900 text-sm">Message Sent Successfully!</h4>
                <p className="font-sans text-xs text-slate-600 leading-relaxed max-w-sm">
                  Thank you for contacting LA PRO Building Solutions. Our support executive will call you shortly on your provided number.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 font-sans text-xs" id="contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-slate-700 font-bold">Your Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    placeholder="e.g. Satish Gayam"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700 font-medium"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-slate-700 font-bold">Phone Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    placeholder="e.g. +91 99899 77555"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700 font-medium"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-700 font-bold">Email Address <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  placeholder="e.g. laprobuildingsolutions@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700 font-medium"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-700 font-bold">How Can We Help You? <span className="text-red-500">*</span></label>
                <textarea
                  placeholder="Explain your doors or windows requirement (e.g., sliding double glazing window dimensions)..."
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="p-3 bg-white border border-slate-200 rounded-xl outline-none resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700 font-medium leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="py-3 bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg active:scale-95 mt-2"
              >
                <Send className="w-4 h-4 text-white" /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 3. Responsive Google Map Embed frame */}
      <div className="flex flex-col gap-4 border-t border-slate-800 pt-12" id="contact-map-section">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-display font-extrabold text-white text-lg">Interactive Map Directions</h3>
            <p className="font-sans text-xs text-slate-300">Click anywhere on the map to open direct navigation on your device.</p>
          </div>
          {settings.googleMapUrl && (
            <a
              href={settings.googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              Get Directions in Google Maps <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
        
        {settings.googleMapUrl ? (
          <a
            href={settings.googleMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block w-full h-[350px] rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-white/10 bg-slate-900 transition-all duration-300"
            title="Click to open directions in Google Maps directly"
          >
            {/* Embedded map iframe with increased brightness */}
            <div className="absolute inset-0 pointer-events-none">
              <iframe
                src={settings.googleMapEmbedUrl}
                className="w-full h-full border-0 filter brightness-100 group-hover:brightness-105 transition-all duration-300"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="LA PRO Patancheru Office Location Map"
              />
            </div>
            
            {/* Clickable Hover Overlay */}
            <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/40 transition-all duration-300 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <div className="p-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl text-slate-900 font-sans font-bold text-xs flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 border border-slate-100">
                <span className="text-blue-600">Open Directly in Google Maps</span>
                <ExternalLink className="w-4 h-4 text-blue-600" />
              </div>
            </div>

            {/* Direct-click hint banner for mobile users */}
            <div className="absolute bottom-4 left-4 right-4 md:hidden p-3 bg-slate-900/90 backdrop-blur-sm text-white font-sans text-[11px] font-medium text-center rounded-xl shadow-lg flex items-center justify-center gap-1.5">
              <span>Touch map to open directly in Google Maps app</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            </div>
          </a>
        ) : (
          <div className="relative w-full h-[350px] rounded-3xl overflow-hidden shadow-inner border border-white/10 bg-slate-900">
            <iframe
              src={settings.googleMapEmbedUrl}
              className="w-full h-full border-0 filter brightness-100"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="LA PRO Patancheru Office Location Map"
            />
          </div>
        )}
      </div>
    </div>
  );
}
