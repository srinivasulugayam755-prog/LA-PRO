/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Ruler, Sparkles, Send, CheckCircle2, ShieldAlert, UploadCloud, Info, Printer, Download, RefreshCw, FileText } from 'lucide-react';
import { QuoteRequest } from '../types';
import { DB } from '../lib/state';
import BrandLogo from '../components/BrandLogo';

interface QuoteProps {
  initialProduct?: string;
  initialWidth?: string;
  initialHeight?: string;
  initialQuantity?: number;
  initialMessage?: string;
  onAddQuoteRequest: (req: QuoteRequest) => void;
  onClearInitialProduct?: () => void;
}

export default function Quote({ 
  initialProduct = '', 
  initialWidth = '', 
  initialHeight = '', 
  initialQuantity = 1, 
  initialMessage = '', 
  onAddQuoteRequest, 
  onClearInitialProduct 
}: QuoteProps) {
  // Form states
  const products = DB.getProducts();
  
  // Define most popular / frequently used products to avoid cluttering the Aperture select list
  const mostUsedNames = [
    'Premium Sliding Window',
    'Luxury Casement Window',
    'Sliding Patio Door',
    'French Double Door',
    'Tilt & Turn Intelligent Window',
    'Louvered Bathroom Ventilator'
  ];
  
  const filteredProducts = products.filter(p => mostUsedNames.includes(p.name));
  const showInitialProduct = initialProduct && !mostUsedNames.includes(initialProduct);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(initialProduct || 'Premium Sliding Window');
  const [width, setWidth] = useState(initialWidth || '');
  const [height, setHeight] = useState(initialHeight || '');
  const [quantity, setQuantity] = useState(initialQuantity || 1);
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState(initialMessage || '');
  const [drawingUrl, setDrawingUrl] = useState('');
  const [drawingName, setDrawingName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setProduct(initialProduct);
    }
    if (initialWidth) {
      setWidth(initialWidth);
    }
    if (initialHeight) {
      setHeight(initialHeight);
    }
    if (initialQuantity) {
      setQuantity(initialQuantity);
    }
    if (initialMessage) {
      setMessage(initialMessage);
    }
  }, [initialProduct, initialWidth, initialHeight, initialQuantity, initialMessage]);

  // Handle simulated drawing file conversion to base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDrawingName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setDrawingUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !product || !width || !height || !quantity || !address) {
      setFormError('Please fill out all required fields marked with *.');
      return;
    }
    setFormError('');

    const newRequest: QuoteRequest = {
      id: 'quote-' + Date.now(),
      name,
      phone,
      email,
      product,
      width,
      height,
      quantity,
      address,
      drawingUrl,
      message,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    onAddQuoteRequest(newRequest);
    setSubmitted(true);

    if (onClearInitialProduct) onClearInitialProduct();
  };

  const handleResetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setProduct('Premium Sliding Window');
    setWidth('');
    setHeight('');
    setQuantity(1);
    setAddress('');
    setMessage('');
    setDrawingUrl('');
    setDrawingName('');
    setSubmitted(false);
  };

  // Calculation helper for Immediate Invoice / PDF Estimate
  const calculateInvoice = () => {
    const wFt = Number(width || 1200) / 304.8;
    const hFt = Number(height || 1500) / 304.8;
    const sftValue = Number((wFt * hFt).toFixed(2));
    
    // Base SFT Rates matching official pricing rules
    let baseRate = 600;
    let hardwareRate = 1200;
    
    if (product.includes('Sliding Window')) {
      baseRate = 480;
      hardwareRate = 1200;
    } else if (product.includes('Casement Window')) {
      baseRate = 550;
      hardwareRate = 1200;
    } else if (product.includes('Sliding Patio Door')) {
      baseRate = 750;
      hardwareRate = 3500;
    } else if (product.includes('French Double Door')) {
      baseRate = 850;
      hardwareRate = 3500;
    } else if (product.includes('Tilt & Turn')) {
      baseRate = 980;
      hardwareRate = 4500;
    } else if (product.includes('Bathroom Ventilator')) {
      baseRate = 350;
      hardwareRate = 450;
    }
    
    const materialCost = Number((sftValue * baseRate * quantity).toFixed(2));
    const hardwareCost = Number((hardwareRate * quantity).toFixed(2));
    const installationCost = Number((sftValue * 60 * quantity).toFixed(2));
    
    const subtotal = materialCost + hardwareCost + installationCost;
    const gst = 0;
    const grandTotal = subtotal;

    return {
      sft: sftValue,
      baseRate,
      materialCost,
      hardwareRate,
      hardwareCost,
      installationCost,
      subtotal,
      gst,
      grandTotal,
      quoteNum: `LAPRO-QT-${Math.floor(100000 + Math.random() * 900000)}`
    };
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 animate-fade-in" id="quote-page">
      {/* Left Segment: Information, guidance, and illustrations (Spans 5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-6 justify-between print:hidden" id="quote-info-panel">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">Free Quotations</span>
            <h1 className="font-display text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
              Request a Technical uPVC Estimate
            </h1>
            <p className="font-sans text-xs text-slate-500 leading-relaxed mt-1">
              Provide your required aperture dimensions in millimetres (mm) for an immediate, customized factory price estimate.
            </p>
          </div>

          {/* Quick instructions on measuring */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/50 flex flex-col gap-4">
            <h3 className="font-display font-bold text-slate-950 text-sm flex items-center gap-1.5">
              <Ruler className="w-4 h-4 text-blue-600" /> Measuring Aperture Dimensions
            </h3>
            <ul className="flex flex-col gap-2 font-sans text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 font-bold text-[10px] rounded-full flex items-center justify-center shrink-0 mt-0.5">W</span>
                <span><strong>Measure Width</strong>: Record horizontal masonry-to-masonry gap at top, middle, and bottom. Input the narrowest measurement.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 font-bold text-[10px] rounded-full flex items-center justify-center shrink-0 mt-0.5">H</span>
                <span><strong>Measure Height</strong>: Record vertical gaps at left, center, and right. Input the shortest height.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 font-bold text-[10px] rounded-full flex items-center justify-center shrink-0 mt-0.5">D</span>
                <span><strong>Drawings (Optional)</strong>: Upload any sketch or architectural PDF floorplan layout to expedite fabrication.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Security and assurance badge */}
        <div className="flex items-start gap-3 bg-blue-50/50 border border-blue-100 p-4 rounded-2xl text-xs font-sans text-slate-600">
          <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Every submission is recorded securely in our central admin panel. Our estimating engineers will contact you to finalize the glass, frame colorways, and hardware configurations.
          </p>
        </div>
      </div>

      {/* Right Segment: Quote Request Form (Spans 7 cols or full in print) */}
      <div className="lg:col-span-7 bg-slate-50 border border-slate-100 p-8 sm:p-10 rounded-3xl print:bg-white print:border-0 print:p-0 print:col-span-12" id="quote-form-panel">
        {submitted ? (
          <div className="flex flex-col gap-6 animate-fade-in" id="quote-success-panel">
            {/* Success Banner */}
            <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center flex flex-col items-center gap-2 print:hidden">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
              <div className="flex flex-col gap-1">
                <h4 className="font-display font-black text-slate-900 text-base">Estimating Blueprint Prepared!</h4>
                <p className="font-sans text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                  Your formal quote has been saved in our central database. Our fabrication engineers will call you shortly to arrange a free laser site measurement.
                </p>
              </div>
            </div>

            {/* Actions for Invoice */}
            <div className="flex items-center justify-between gap-3 flex-wrap print:hidden bg-white p-4 border border-slate-200/50 rounded-2xl">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Printer className="w-4 h-4" /> Print Quotation / Save PDF
              </button>
              <button
                onClick={handleResetForm}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-sans font-bold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Calculate New Aperture
              </button>
            </div>

            {/* Formal Quotation / Invoice Template Card */}
            <div 
              className="bg-white border-2 border-slate-200 p-8 rounded-3xl shadow-lg text-slate-900 flex flex-col gap-8 print:p-0 print:border-0 print:shadow-none"
              id="printable-invoice-card"
            >
              {/* Invoice Header */}
              <div className="flex justify-between items-start gap-6 border-b-2 border-slate-100 pb-6 flex-wrap">
                <div className="flex flex-col gap-1">
                  <BrandLogo light={false} showTagline={true} />
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-2">
                    Authorized uPVC Fabrication Unit
                  </p>
                </div>
                <div className="text-right flex flex-col gap-1 font-sans">
                  <span className="font-display font-black text-slate-900 text-sm tracking-tight uppercase bg-blue-50 text-blue-700 px-3 py-1 rounded-lg inline-block w-fit ml-auto">
                    Pro-Forma Quotation
                  </span>
                  <p className="text-[11px] font-bold text-slate-800 mt-2">Reference: {calculateInvoice().quoteNum}</p>
                  <p className="text-[10px] text-slate-500 font-medium">Date: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  <p className="text-[10px] text-red-500 font-bold">Validity: 30 Days</p>
                </div>
              </div>

              {/* Vendor & Client Address Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-slate-100 pb-6 text-xs font-sans">
                {/* Vendor Details */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Manufacturer / Vendor</span>
                  <strong className="text-slate-900 text-xs">LA PRO Building Solutions</strong>
                  <p className="text-slate-500 leading-relaxed text-[11px] mt-1">
                    Plot No. 142/A, Industrial Area Phase-II,<br />
                    Patancheru, Hyderabad,<br />
                    502319
                  </p>
                  <p className="text-slate-500 text-[11px] mt-1 font-bold">Email: estimation@lapro.com</p>
                </div>

                {/* Client Details */}
                <div className="flex flex-col gap-1 sm:text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Client / Consignee Profile</span>
                  <strong className="text-slate-900 text-xs">{name}</strong>
                  <p className="text-slate-500 leading-relaxed text-[11px] mt-1 sm:ml-auto max-w-xs">
                    {address || 'Site Address Pending Measurement'}
                  </p>
                  <p className="text-slate-500 text-[11px] mt-1 font-bold">Phone: {phone}</p>
                  <p className="text-slate-500 text-[11px] font-bold">Email: {email}</p>
                </div>
              </div>

              {/* Aperture Specifications Box */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col gap-1.5 text-xs font-sans text-slate-600">
                <div className="flex justify-between items-center border-b border-slate-200/50 pb-2 flex-wrap gap-2">
                  <span className="font-display font-bold text-slate-800 text-xs flex items-center gap-1">
                    <FileText className="w-4 h-4 text-blue-600" /> Technical Configuration details:
                  </span>
                  <span className="text-[10px] font-bold bg-slate-200/60 text-slate-700 px-2.5 py-0.5 rounded-full uppercase">
                    {product}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold">Aperture Width</span>
                    <strong className="text-slate-800 block text-xs">{width} mm</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold">Aperture Height</span>
                    <strong className="text-slate-800 block text-xs">{height} mm</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold">Total Area (SFT)</span>
                    <strong className="text-slate-800 block text-xs">{calculateInvoice().sft} Sq. Ft.</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold">Quantity</span>
                    <strong className="text-slate-800 block text-xs">{quantity} Units</strong>
                  </div>
                </div>
              </div>

              {/* Cost Itemization Table */}
              <div className="flex flex-col font-sans text-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b-2 border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase">
                        <th className="py-2.5 px-3">Description of uPVC Component / Service</th>
                        <th className="py-2.5 px-3 text-center">Unit Rate</th>
                        <th className="py-2.5 px-3 text-center">Qty</th>
                        <th className="py-2.5 px-3 text-right">Total Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px] text-slate-700">
                      <tr>
                        <td className="py-3 px-3">
                          <strong className="text-slate-900 block font-bold">Lead-Free Multi-Chamber uPVC Profile Frame</strong>
                          <span className="text-[10px] text-slate-400 block mt-0.5">High-impact resistant extruded profiles with pre-applied EPDM triple sealing</span>
                        </td>
                        <td className="py-3 px-3 text-center text-slate-500">₹{(calculateInvoice().baseRate).toLocaleString('en-IN')}/SFT</td>
                        <td className="py-3 px-3 text-center">{calculateInvoice().sft} SFT x {quantity}</td>
                        <td className="py-3 px-3 text-right font-semibold text-slate-900">₹{(calculateInvoice().materialCost).toLocaleString('en-IN')}</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">
                          <strong className="text-slate-900 block font-bold">Premium Clear Float Glass (Saint-Gobain Glass)</strong>
                          <span className="text-[10px] text-slate-400 block mt-0.5">High-clarity float glass with single-pane pristine sealing for standard visibility and insulation</span>
                        </td>
                        <td className="py-3 px-3 text-center text-slate-500">Included</td>
                        <td className="py-3 px-3 text-center">{quantity} Units</td>
                        <td className="py-3 px-3 text-right font-semibold text-slate-900">₹0</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">
                          <strong className="text-slate-900 block font-bold">European Multi-Point Security Locks & Friction Stays</strong>
                          <span className="text-[10px] text-slate-400 block mt-0.5">Stainless steel rollers, premium metal handles, multi-chamber hardware reinforcements</span>
                        </td>
                        <td className="py-3 px-3 text-center text-slate-500">₹{(calculateInvoice().hardwareRate).toLocaleString('en-IN')}/Unit</td>
                        <td className="py-3 px-3 text-center">{quantity} Units</td>
                        <td className="py-3 px-3 text-right font-semibold text-slate-900">₹{(calculateInvoice().hardwareCost).toLocaleString('en-IN')}</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3">
                          <strong className="text-slate-900 block font-bold">Professional Installation & Thermal PU Foam Sealing</strong>
                          <span className="text-[10px] text-slate-400 block mt-0.5">Masonry leveling, expanding weatherproof polyurethane foam filler, silicon corner glues</span>
                        </td>
                        <td className="py-3 px-3 text-center text-slate-500">₹60/SFT</td>
                        <td className="py-3 px-3 text-center">{calculateInvoice().sft} SFT x {quantity}</td>
                        <td className="py-3 px-3 text-right font-semibold text-slate-900">₹{(calculateInvoice().installationCost).toLocaleString('en-IN')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Subtotal & Totals blocks */}
                <div className="flex flex-col gap-2 pt-4 border-t-2 border-slate-100 max-w-xs ml-auto w-full text-[11px]">
                  <div className="flex justify-between text-base font-black text-slate-900 pt-2 text-gradient bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                    <span>Estimated Price (INR):</span>
                    <span>₹{(calculateInvoice().grandTotal).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* T&C + Signatures Footer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-slate-100 pt-6 mt-4 text-[10px] font-sans text-slate-400">
                <div className="flex flex-col gap-1.5 leading-relaxed">
                  <strong className="text-slate-600 font-bold uppercase tracking-wider text-[9px]">Terms & Conditions:</strong>
                  <p>1. Price is indicative of standard design. Profiles are supplied in classic pristine white finish.</p>
                  <p>2. Payment Terms: 50% on contract booking, 40% on cutting confirmation, 10% post installation alignment.</p>
                  <p>3. Profile comes with an official 10-year warp and colorfastness manufacturer warranty.</p>
                </div>
                <div className="flex flex-col items-end justify-end pt-8">
                  <div className="border-t border-slate-300 w-36 text-center pt-1 text-slate-500 uppercase tracking-widest font-bold text-[8px]">
                    Authorized Signature
                  </div>
                  <p className="text-[8px] text-slate-400 text-right mt-1">LA PRO BUILDING SOLUTIONS</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans text-xs" id="quote-form">
            <h3 className="font-display text-lg font-bold text-slate-900 border-b border-slate-200/50 pb-2">Aperture & Client Specifications</h3>

            {formError && (
              <div className="p-3.5 bg-red-50 border border-red-100 text-red-700 rounded-xl font-bold font-sans">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Your Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Satish Reddy"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-slate-700"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Phone Number <span className="text-red-500">*</span></label>
                <input
                  type="tel"
                  placeholder="e.g. +91 99899 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-slate-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Email Address <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  placeholder="e.g. customer@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-slate-700"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Target Product <span className="text-red-500">*</span></label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  required
                  className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-slate-700 font-medium"
                >
                  {filteredProducts.map(p => (
                    <option key={p.id} value={p.name}>
                      {p.name} ({p.category})
                    </option>
                  ))}
                  {showInitialProduct && (
                    <option value={initialProduct}>
                      {initialProduct}
                    </option>
                  )}
                  <option value="Custom uPVC Solution">Custom uPVC Solution</option>
                </select>
              </div>
            </div>

            {/* Dimensional metrics */}
            <div className="grid grid-cols-3 gap-4 bg-white p-4 rounded-2xl border border-slate-200/50 mt-1">
              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-semibold uppercase text-[9px]">Width (mm) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  placeholder="e.g. 1200"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 text-center text-slate-700 font-bold"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-semibold uppercase text-[9px]">Height (mm) <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  placeholder="e.g. 1500"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 text-center text-slate-700 font-bold"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-semibold uppercase text-[9px]">Quantity <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 text-center text-slate-700 font-bold"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Installation / Delivery Address <span className="text-red-500">*</span></label>
              <input
                type="text"
                placeholder="e.g. Villa 24, Gated Society, Patancheru"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-slate-700"
              />
            </div>

            {/* Drawing/Sketch Upload simulation */}
            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Upload Sketch drawing / PDF plan (Optional)</label>
              <div className="relative border border-dashed border-slate-200 bg-white hover:bg-slate-50 rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer group">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-blue-500 transition-colors" />
                <span className="font-sans font-bold text-xs text-slate-600 group-hover:text-slate-800 transition-colors">
                  {drawingName ? `Selected: ${drawingName}` : 'Click to select drawing file'}
                </span>
                <span className="font-sans text-[10px] text-slate-400">PDF or image up to 10MB</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Specific Message or Notes (Optional)</label>
              <textarea
                placeholder="Describe any custom request (e.g., mosquito mesh, wood finish Golden Oak profile, Saint-Gobain Low-E reflection)..."
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="p-3 bg-white border border-slate-200 rounded-xl outline-none resize-none focus:border-blue-500 text-slate-700 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="py-3 bg-brand-blue-600 hover:bg-brand-blue-500 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 mt-2"
            >
              <Send className="w-4 h-4 text-amber-300" /> Send Technical Estimation Request <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
