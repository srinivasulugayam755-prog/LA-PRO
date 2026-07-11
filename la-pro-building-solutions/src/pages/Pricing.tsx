/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, Check, ArrowRight, Shield, Volume2, Info, 
  Send, RefreshCw, Sparkles, DollarSign, Layers, ChevronRight, HelpCircle,
  Truck, Wrench, CheckCircle2
} from 'lucide-react';
import { Product } from '../types';

interface PricingProps {
  products: Product[];
  onNavigate: (page: string, extra?: any) => void;
  onAddQuoteRequest?: (req: any) => void;
}

// Fixed SFT rate configuration for high-fidelity interactive estimation
const PRICING_RULES = {
  // Base rates per SFT (or per piece for ventilators)
  baseRates: {
    'prod-1': 300,  // Premium Sliding Window (300/SFT)
    'prod-2': 300,  // Luxury Casement Window (300/SFT)
    'prod-3': 400,  // Sliding Patio Door (400/SFT)
    'prod-4': 400,  // French Double Door (400/SFT)
    'prod-5': 300,  // Tilt & Turn Window (300/SFT)
    'prod-6': 2000, // Louvered Bathroom Ventilator (2000/Piece flat rate)
    'prod-7': 300,  // Fixed Architectural Picture Window (300/SFT)
    'prod-8': 300,  // Arch / Special Shape Villa Window (300/SFT)
    'prod-9': 300,  // Combination Casement & Fixed Window (300/SFT)
    'prod-10': 400, // Heavy-Duty Slide & Fold Bi-Fold Door (400/SFT)
    'prod-11': 400, // Premium Single Casement Door (400/SFT)
    'prod-12': 300, // Top Hung Awning Window (300/SFT)
    'prod-13': 2000, // Top-Hung Adjustable Slat Ventilator (2000/Piece flat rate)
    'prod-14': 2000, // Exhaust Fan Integrated Ventilator (2000/Piece flat rate)
  },
  // Multipliers/add-on pricing for frame colors (lamination costs)
  colorUpgrades: {
    '#FFFFFF': { name: 'Classic Pristine White', costPerSft: 0 },
  },
  // Cost per SFT for custom glass options
  glassUpgrades: {
    'Clear Float Glass': 0,
  }
};

export default function Pricing({ products, onNavigate, onAddQuoteRequest }: PricingProps) {
  // Show only most commonly used profiles for villas and apartments as requested
  const filteredProducts = products;

  // Most common daily-use profiles: 
  // Windows: Sliding (prod-1), Casement (prod-2), Fixed (prod-7), Top Hung (prod-12)
  // Doors: Sliding Patio (prod-3), French Double (prod-4), Single Casement (prod-11)
  // Ventilators: Louvered (prod-6)
  const commonWindowIds = ['prod-1', 'prod-2', 'prod-7', 'prod-12'];
  const windowProducts = filteredProducts.filter(p => 
    commonWindowIds.includes(p.id) && (
      p.category?.toLowerCase().includes('window') || 
      p.name?.toLowerCase().includes('window')
    )
  );
  
  const commonDoorIds = ['prod-3', 'prod-4', 'prod-11'];
  const doorProducts = filteredProducts.filter(p => 
    commonDoorIds.includes(p.id) && (
      p.category?.toLowerCase().includes('door') || 
      p.name?.toLowerCase().includes('door')
    )
  );
  
  const commonVentilatorIds = ['prod-6', 'prod-13', 'prod-14'];
  const ventilatorProducts = filteredProducts.filter(p => 
    commonVentilatorIds.includes(p.id) && (
      p.category?.toLowerCase().includes('ventilator') || 
      p.name?.toLowerCase().includes('ventilator')
    )
  );

  const commonProducts = [...windowProducts, ...doorProducts, ...ventilatorProducts];

  // Calculator States
  const [selectedProductId, setSelectedProductId] = useState<string>(filteredProducts[0]?.id || 'prod-1');
  const [width, setWidth] = useState<number>(4); // in feet
  const [height, setHeight] = useState<number>(4); // in feet
  const [selectedColorHex, setSelectedColorHex] = useState<string>('#FFFFFF');
  const [selectedGlass, setSelectedGlass] = useState<string>('Clear Float Glass');
  const [quantity, setQuantity] = useState<number>(1);
  const [includeInstallation, setIncludeInstallation] = useState<boolean>(true);
  
  // Ventilator specific accessories
  const [ventExhaustCutout, setVentExhaustCutout] = useState<boolean>(false);
  const [ventMosquitoMesh, setVentMosquitoMesh] = useState<boolean>(false);
  const [ventFrostedPrivacy, setVentFrostedPrivacy] = useState<boolean>(false);
  const [ventOptionsPrice, setVentOptionsPrice] = useState<number>(0);
  
  // Detailed calculations state
  const [sft, setSft] = useState<number>(16);
  const [basePrice, setBasePrice] = useState<number>(0);
  const [colorUpgradePrice, setColorUpgradePrice] = useState<number>(0);
  const [glassUpgradePrice, setGlassUpgradePrice] = useState<number>(0);
  const [hardwarePrice, setHardwarePrice] = useState<number>(0);
  const [installationFee, setInstallationFee] = useState<number>(0);
  const [deliveryFee, setDeliveryFee] = useState<number>(0);
  const [subtotal, setSubtotal] = useState<number>(0);
  const [gstAmount, setGstAmount] = useState<number>(0);
  const [totalPrice, setTotalPrice] = useState<number>(0);

  // Direct Quote Request Form States
  const [isSubmittingDirectly, setIsSubmittingDirectly] = useState(false);
  const [directName, setDirectName] = useState('');
  const [directPhone, setDirectPhone] = useState('');
  const [directEmail, setDirectEmail] = useState('');
  const [directAddress, setDirectAddress] = useState('');
  const [directSuccess, setDirectSuccess] = useState(false);
  const [directError, setDirectError] = useState('');

  // Helper to get size presets based on product type
  const getPresetsForProduct = (productName: string, category: string) => {
    const lowerName = productName.toLowerCase();
    const lowerCat = category.toLowerCase();
    
    if (lowerCat.includes('ventilator') || lowerName.includes('ventilator')) {
      return [
        { w: 2, h: 2, label: '2/2' },
        { w: 2, h: 2.5, label: '2/2.5' },
        { w: 1.5, h: 1, label: '1.5/1' }
      ];
    } else if (lowerCat.includes('door') || lowerName.includes('door')) {
      return [
        { w: 6, h: 7, label: '6/7' },
        { w: 7, h: 7, label: '7/7' },
        { w: 8, h: 7, label: '8/7' }
      ];
    } else {
      return [
        { w: 3, h: 4, label: '3/4' },
        { w: 4, h: 4, label: '4/4' },
        { w: 5, h: 4, label: '5/4' }
      ];
    }
  };

  // Find currently selected product details
  const selectedProduct = filteredProducts.find(p => p.id === selectedProductId) || filteredProducts[0];
  const isDoor = selectedProduct?.category?.toLowerCase().includes('door') || selectedProduct?.name?.toLowerCase().includes('door');
  const isVentilator = selectedProduct?.id === 'prod-6' || selectedProduct?.category?.toLowerCase().includes('ventilator') || selectedProduct?.name?.toLowerCase().includes('ventilator');

  // Auto set initial color, glass options and default size when product shifts
  useEffect(() => {
    if (selectedProduct) {
      if (selectedProduct.frameColors?.length > 0) {
        setSelectedColorHex(selectedProduct.frameColors[0].hex);
      } else {
        setSelectedColorHex('#FFFFFF');
      }
      if (selectedProduct.glassOptions?.length > 0) {
        setSelectedGlass(selectedProduct.glassOptions[0]);
      } else {
        setSelectedGlass('Clear Float Glass');
      }

      // Pre-set standard sizes based on product category
      const presets = getPresetsForProduct(selectedProduct.name, selectedProduct.category);
      if (presets.length > 0) {
        setWidth(presets[0].w);
        setHeight(presets[0].h);
      }

      // Reset ventilator options if not a ventilator
      const isVent = selectedProduct.id === 'prod-6' || selectedProduct.category?.toLowerCase().includes('ventilator') || selectedProduct.name?.toLowerCase().includes('ventilator');
      if (!isVent) {
        setVentExhaustCutout(false);
        setVentMosquitoMesh(false);
        setVentFrostedPrivacy(false);
      }
    }
  }, [selectedProductId, selectedProduct]);

  // Perform estimation math
  useEffect(() => {
    if (!selectedProduct) return;

    const area = width * height;
    setSft(area);

    // Get rates
    const baseRate = isDoor ? 400 : ((PRICING_RULES.baseRates as any)[selectedProduct.id] || 300);
    const colorRate = (PRICING_RULES.colorUpgrades as any)[selectedColorHex]?.costPerSft || 0;
    const glassRate = (PRICING_RULES.glassUpgrades as any)[selectedGlass] || 0;

    // Base materials cost (Ventilators are flat-rate ₹2000 per piece, Windows and Doors are per SFT)
    const isWindow = selectedProduct.category.toLowerCase().includes('window') || selectedProduct.name.toLowerCase().includes('window');
    
    let materialCost = 0;
    if (isVentilator) {
      materialCost = baseRate;
    } else if (isWindow) {
      // Each 1 SFT of window is ₹300
      materialCost = area * 300;
    } else {
      materialCost = area * baseRate;
    }
    
    // Add-on components
    const colorCost = area * colorRate;
    const glassCost = area * glassRate;
    
    let ventAddonPrice = 0;
    if (isVentilator) {
      if (ventExhaustCutout) ventAddonPrice += 500;
      if (ventMosquitoMesh) ventAddonPrice += 300;
      if (ventFrostedPrivacy) ventAddonPrice += 200;
    }
    const totalVentAddonCost = ventAddonPrice * quantity;
    
    const totalMaterialCostWithColorAndGlass = (materialCost + colorCost + glassCost) * quantity;

    // Installation calculations - ₹20 per square foot for the quantity of units
    const instFee = includeInstallation ? (area * 20 * quantity) : 0; 

    // Delivery charges - removed as requested by the user
    const calculatedDeliveryFee = 0;

    const calculatedSubtotal = totalMaterialCostWithColorAndGlass + totalVentAddonCost + instFee + calculatedDeliveryFee;

    setBasePrice(materialCost * quantity);
    setColorUpgradePrice(colorCost * quantity);
    setGlassUpgradePrice(glassCost * quantity);
    setVentOptionsPrice(totalVentAddonCost);
    setHardwarePrice(0);
    setInstallationFee(instFee);
    setDeliveryFee(calculatedDeliveryFee);
    setSubtotal(calculatedSubtotal);
    setGstAmount(0);
    setTotalPrice(calculatedSubtotal);

  }, [selectedProductId, selectedColorHex, selectedGlass, width, height, quantity, selectedProduct, ventExhaustCutout, ventMosquitoMesh, ventFrostedPrivacy, includeInstallation]);

  // Reset parameters helper
  const handleReset = () => {
    setWidth(4);
    setHeight(4);
    setQuantity(1);
    setIncludeInstallation(false);
    setVentExhaustCutout(false);
    setVentMosquitoMesh(false);
    setVentFrostedPrivacy(false);
    if (selectedProduct) {
      if (selectedProduct.frameColors?.length > 0) {
        setSelectedColorHex(selectedProduct.frameColors[0].hex);
      }
      if (selectedProduct.glassOptions?.length > 0) {
        setSelectedGlass(selectedProduct.glassOptions[0]);
      }
    }
  };

  const handleApplyForQuote = () => {
    // Send estimate details over to the Quote Page
    let summary = `Instant Estimator details: Frame style: ${(PRICING_RULES.colorUpgrades as any)[selectedColorHex]?.name || 'Standard'}`;
    if (isVentilator) {
      const parts = [];
      if (ventMosquitoMesh) parts.push("Mosquito Mesh");
      if (ventExhaustCutout) parts.push("Exhaust Fan Cutout");
      if (ventFrostedPrivacy) parts.push("Frosted Glass");
      if (parts.length > 0) {
        summary += `, Ventilator accessories: ${parts.join(" & ")}`;
      }
    } else {
      summary += `, Glass glazing: ${selectedGlass}`;
    }
    summary += `. Calculated Estimated Cost: ₹${Math.round(totalPrice).toLocaleString('en-IN')}`;
    
    onNavigate('quote', { 
      selectedProduct: selectedProduct?.name,
      initialWidth: String(Math.round(width * 304.8)),
      initialHeight: String(Math.round(height * 304.8)),
      initialQuantity: quantity,
      estimateSummary: summary
    });
  };

  const handleDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directName || !directPhone || !directEmail || !directAddress) {
      setDirectError('Please fill out all required fields marked with *.');
      return;
    }
    setDirectError('');

    let summary = `Instant Pricing Tool Direct Request: Frame style: ${(PRICING_RULES.colorUpgrades as any)[selectedColorHex]?.name || 'Standard'}`;
    if (isVentilator) {
      const parts = [];
      if (ventMosquitoMesh) parts.push("Mosquito Mesh");
      if (ventExhaustCutout) parts.push("Exhaust Fan Cutout");
      if (ventFrostedPrivacy) parts.push("Frosted Glass");
      if (parts.length > 0) {
        summary += `, Ventilator accessories: ${parts.join(" & ")}`;
      }
    } else {
      summary += `, Glass glazing: ${selectedGlass}`;
    }
    summary += `. Include Installation: ${includeInstallation ? 'Yes' : 'No'}. Calculated Estimated Cost: ₹${Math.round(totalPrice).toLocaleString('en-IN')}`;

    const newRequest = {
      id: 'quote-' + Date.now(),
      name: directName,
      phone: directPhone,
      email: directEmail,
      product: selectedProduct?.name || 'Premium Sliding Window',
      width: String(Math.round(width * 304.8)), // in mm
      height: String(Math.round(height * 304.8)), // in mm
      quantity: quantity,
      address: directAddress,
      message: summary,
      createdAt: new Date().toISOString(),
      status: 'pending' as const
    };

    if (onAddQuoteRequest) {
      onAddQuoteRequest(newRequest);
    }
    
    setDirectSuccess(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-20 animate-fade-in" id="pricing-page">
      {/* 1. Header Hero Area */}
      <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto" id="pricing-header">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-400 font-display">
          Transparent Estimates
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          High-Performance uPVC <span className="text-blue-500">Pricing & Calculator</span>
        </h1>
        <p className="font-sans text-base text-slate-400 leading-relaxed">
          Estimate the cost of your custom-engineered uPVC windows and doors. Choose your preferred opening profile, select heavy-duty glazed security glass options, customize laminated frame colorways, and secure a real-time quote.
        </p>
      </div>

      {/* 2. Interactive Calculator Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="estimator-calculator-section">
        {/* Input Parameters Box */}
        <div className="lg:col-span-7 bg-[#151F32] border border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-xl" id="calculator-inputs">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="font-display font-extrabold text-xl text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-400" /> Cost Estimator Tool
            </h3>
            <button 
              onClick={handleReset}
              className="text-xs font-sans text-slate-400 hover:text-white flex items-center gap-1 transition-colors bg-white/5 px-2.5 py-1.5 rounded-lg"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Step 1: Select Window/Door Model */}
          <div className="flex flex-col gap-2">
            <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300">
              Step 1: Choose Window, Door, or Ventilator Profile
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 text-white font-sans text-sm focus:border-blue-500 outline-none transition-colors cursor-pointer"
            >
              {windowProducts.length > 0 && (
                <optgroup label="uPVC Windows" className="bg-[#0f172a] text-blue-400 font-bold font-sans">
                  {windowProducts.map(p => (
                    <option key={p.id} value={p.id} className="text-white font-normal bg-[#0f172a]">
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {doorProducts.length > 0 && (
                <optgroup label="uPVC Doors" className="bg-[#0f172a] text-blue-400 font-bold font-sans">
                  {doorProducts.map(p => (
                    <option key={p.id} value={p.id} className="text-white font-normal bg-[#0f172a]">
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {ventilatorProducts.length > 0 && (
                <optgroup label="uPVC Ventilators" className="bg-[#0f172a] text-blue-400 font-bold font-sans">
                  {ventilatorProducts.map(p => (
                    <option key={p.id} value={p.id} className="text-white font-normal bg-[#0f172a]">
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>

          {/* Quick Size Presets with Fraction Style */}
          <div className="flex flex-col gap-2.5 p-4.5 bg-[#0f172a] rounded-2xl border border-white/5">
            <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-400" /> Standard Size Presets (Width / Height)
            </label>
            <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
              Click to select standard architectural sizes. Displayed as a fraction: <span className="text-blue-400 font-semibold">Width</span> (upper side) over <span className="text-slate-300 font-semibold">Height</span> (lower side) in feet:
            </p>
            <div className="grid grid-cols-3 gap-3 mt-1">
              {getPresetsForProduct(selectedProduct?.name || '', selectedProduct?.category || '').map((preset) => {
                const isSelected = Math.abs(width - preset.w) < 0.01 && Math.abs(height - preset.h) < 0.01;
                const isWindow = selectedProduct?.category.toLowerCase().includes('window') || selectedProduct?.name.toLowerCase().includes('window');
                const isVentilator = selectedProduct?.id === 'prod-6' || selectedProduct?.category.toLowerCase().includes('ventilator') || selectedProduct?.name.toLowerCase().includes('ventilator');
                let specialPriceText = '';
                if (isWindow) {
                  const presetArea = preset.w * preset.h;
                  specialPriceText = `₹${(presetArea * 300).toLocaleString('en-IN')}`;
                } else if (isVentilator) {
                  if (preset.w === 2 && preset.h === 2) specialPriceText = '₹2,000';
                  if (preset.w === 2 && preset.h === 2.5) specialPriceText = '₹2,000';
                  if (preset.w === 1.5 && preset.h === 1) specialPriceText = '₹2,000';
                }
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setWidth(preset.w);
                      setHeight(preset.h);
                    }}
                    className={`relative p-3 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer select-none group ${
                      isSelected
                        ? 'bg-blue-600/10 border-blue-500 text-blue-400 shadow-lg'
                        : 'bg-[#151F32] border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <span className={`font-mono text-base font-extrabold tracking-tight leading-tight transition-colors ${isSelected ? 'text-blue-400' : 'text-white'}`}>
                        {preset.w} <span className="text-[10px] font-normal text-slate-400 font-sans">ft</span>
                      </span>
                      <div className={`w-10 h-[1.5px] my-1 transition-colors ${isSelected ? 'bg-blue-500' : 'bg-slate-700 group-hover:bg-slate-500'}`} />
                      <span className="font-mono text-base font-extrabold tracking-tight leading-tight text-slate-300">
                        {preset.h} <span className="text-[10px] font-normal text-slate-400 font-sans">ft</span>
                      </span>
                      {specialPriceText && (
                        <span className={`text-[9px] font-mono font-bold mt-1.5 px-1.5 py-0.5 rounded transition-all ${
                          isSelected ? 'bg-blue-500 text-white' : 'bg-[#151F32] text-blue-400 border border-blue-500/30'
                        }`}>
                          {specialPriceText}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dimensions parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300">
                  Custom Width (Feet)
                </label>
                <span className="font-mono text-xs font-bold text-blue-400">{width} ft ({Math.round(width * 304.8)} mm)</span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                step="0.1"
                value={width}
                onChange={(e) => setWidth(parseFloat(e.target.value))}
                className="w-full accent-blue-500 h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 ft</span>
                <span>6 ft</span>
                <span>12 ft</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300">
                  Custom Height (Feet)
                </label>
                <span className="font-mono text-xs font-bold text-blue-400">{height} ft ({Math.round(height * 304.8)} mm)</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.1"
                value={height}
                onChange={(e) => setHeight(parseFloat(e.target.value))}
                className="w-full accent-blue-500 h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 ft</span>
                <span>5 ft</span>
                <span>10 ft</span>
              </div>
            </div>
          </div>

          {/* Step 2: Frame colors lamination */}
          {selectedProduct?.frameColors?.length > 0 && (
            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300">
                Step 2: Profile Laminations / Colorways
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedProduct.frameColors.map((col) => {
                  const isSelected = selectedColorHex === col.hex;
                  const rate = (PRICING_RULES.colorUpgrades as any)[col.hex]?.costPerSft || 0;
                  return (
                    <button
                      key={col.hex}
                      onClick={() => setSelectedColorHex(col.hex)}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-blue-600/10 border-blue-500 shadow-md' 
                          : 'bg-[#0f172a] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div 
                        className="w-8 h-8 rounded-full border border-white/20 shadow-inner flex items-center justify-center"
                        style={{ backgroundColor: col.hex }}
                      >
                        {isSelected && (
                          <Check className={`w-4 h-4 ${col.hex === '#FFFFFF' ? 'text-slate-900' : 'text-white'}`} />
                        )}
                      </div>
                      <div className="text-center">
                        <span className="font-sans text-[10px] font-bold block text-white line-clamp-1 leading-tight">{col.name}</span>
                        <span className="font-mono text-[9px] text-slate-400 block mt-0.5">
                          {rate === 0 ? 'Base price' : `+₹${rate}/SFT`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Glass options */}
          {selectedProduct?.glassOptions?.length > 0 && (
            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300">
                Step 3: High-Performance Glazing Glass
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedProduct.glassOptions.map((glass) => {
                  const isSelected = selectedGlass === glass;
                  const rate = (PRICING_RULES.glassUpgrades as any)[glass] || 0;
                  return (
                    <button
                      key={glass}
                      onClick={() => setSelectedGlass(glass)}
                      className={`p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600/10 border-blue-500'
                          : 'bg-[#0f172a] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-xs font-bold text-white block">{glass}</span>
                        <span className="font-sans text-[10px] text-slate-400 block">
                          {glass.includes('DGU') || glass.includes('Double') 
                            ? 'Max acoustic + thermal insulation' 
                            : glass.includes('Toughened') 
                            ? 'Extreme impact safety glass' 
                            : 'Standard structural framing'}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-blue-400 shrink-0">
                        {rate === 0 ? 'Standard' : `+₹${rate}/SFT`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3.5: Ventilator Options */}
          {isVentilator && (
            <div className="flex flex-col gap-3 p-4 rounded-xl bg-blue-500/5 border border-blue-500/15">
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-xs font-bold uppercase tracking-wider text-blue-400 font-extrabold">
                  Step 4: Most Used Ventilator Upgrades
                </span>
                <p className="font-sans text-[11px] text-slate-400">
                  Select the high-utility accessories commonly used in apartments and luxury villas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-1">
                {/* Insect/Mosquito Mesh Option */}
                <button
                  type="button"
                  onClick={() => setVentMosquitoMesh(!ventMosquitoMesh)}
                  className={`p-3 rounded-lg border text-left flex flex-col justify-between gap-2 transition-all cursor-pointer ${
                    ventMosquitoMesh
                      ? 'bg-blue-600/10 border-blue-500/60'
                      : 'bg-[#0f172a] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-sans text-xs font-bold text-white">Mosquito Mesh</span>
                    <input
                      type="checkbox"
                      checked={ventMosquitoMesh}
                      onChange={() => {}}
                      className="accent-blue-500 rounded h-3.5 w-3.5 cursor-pointer"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-sans text-[9px] text-slate-400">Blocks mosquitoes & flies</span>
                    <span className="font-mono text-[10px] font-bold text-blue-400">+₹300 / Unit</span>
                  </div>
                </button>

                {/* Exhaust Fan Provision Option */}
                <button
                  type="button"
                  onClick={() => setVentExhaustCutout(!ventExhaustCutout)}
                  className={`p-3 rounded-lg border text-left flex flex-col justify-between gap-2 transition-all cursor-pointer ${
                    ventExhaustCutout
                      ? 'bg-blue-600/10 border-blue-500/60'
                      : 'bg-[#0f172a] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-sans text-xs font-bold text-white">Exhaust Cutout</span>
                    <input
                      type="checkbox"
                      checked={ventExhaustCutout}
                      onChange={() => {}}
                      className="accent-blue-500 rounded h-3.5 w-3.5 cursor-pointer"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-sans text-[9px] text-slate-400">Circular cutout provision</span>
                    <span className="font-mono text-[10px] font-bold text-blue-400">+₹500 / Unit</span>
                  </div>
                </button>

                {/* Privacy Frosted Glass Option */}
                <button
                  type="button"
                  onClick={() => setVentFrostedPrivacy(!ventFrostedPrivacy)}
                  className={`p-3 rounded-lg border text-left flex flex-col justify-between gap-2 transition-all cursor-pointer ${
                    ventFrostedPrivacy
                      ? 'bg-blue-600/10 border-blue-500/60'
                      : 'bg-[#0f172a] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-sans text-xs font-bold text-white">Frosted Glass</span>
                    <input
                      type="checkbox"
                      checked={ventFrostedPrivacy}
                      onChange={() => {}}
                      className="accent-blue-500 rounded h-3.5 w-3.5 cursor-pointer"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-sans text-[9px] text-slate-400">Frosted translucent privacy</span>
                    <span className="font-mono text-[10px] font-bold text-blue-400">+₹200 / Unit</span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Quantity and installation controllers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            {/* Quantity Selector */}
            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300">
                Quantity Units
              </label>
              <div className="flex items-center gap-3 bg-[#0f172a] border border-white/10 p-1.5 rounded-xl w-fit">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg hover:bg-white/5 text-slate-300 font-bold font-sans text-lg flex items-center justify-center transition-colors"
                >
                  -
                </button>
                <span className="font-mono font-bold text-base text-white px-4 min-w-[2.5rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg hover:bg-white/5 text-slate-300 font-bold font-sans text-lg flex items-center justify-center transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Installation Toggle */}
            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-300">
                Installation Service
              </label>
              <button
                type="button"
                onClick={() => setIncludeInstallation(!includeInstallation)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all h-[54px] w-full cursor-pointer ${
                  includeInstallation
                    ? 'bg-blue-600/10 border-blue-500/60'
                    : 'bg-[#0f172a] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Wrench className={`w-4 h-4 shrink-0 ${includeInstallation ? 'text-blue-400' : 'text-slate-400'}`} />
                  <span className="font-sans text-xs font-bold text-white text-left">Include Installation</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[10px] text-blue-400 font-bold">₹20/SFT</span>
                  <input
                    type="checkbox"
                    checked={includeInstallation}
                    onChange={() => {}}
                    className="accent-blue-500 rounded h-3.5 w-3.5 cursor-pointer"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Estimated Receipt */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#151F32] to-[#0f172a] border border-white/10 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden" id="calculator-receipt">
          {/* Visual glowing layout orbs */}
          <div className="absolute -right-20 -top-20 w-44 h-44 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="flex flex-col gap-6 relative z-10">
            <div>
              <span className="font-sans text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1">
                Interactive Calculations
              </span>
              <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">
                Estimate Breakdowns
              </h3>
            </div>

            {/* Spec summary row */}
            <div className="bg-[#0f172a]/60 border border-white/5 rounded-2xl p-4 flex flex-col gap-2 font-sans text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Model Selected:</span>
                <span className="font-bold text-white text-right">{selectedProduct?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Dimensions:</span>
                <span className="font-mono text-white">{width} x {height} ft ({sft.toFixed(2)} SFT)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Sash Lamination:</span>
                <span className="font-bold text-white text-right">
                  {(PRICING_RULES.colorUpgrades as any)[selectedColorHex]?.name || 'Standard Pristine White'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Glazing Glass:</span>
                <span className="font-bold text-white text-right">{selectedGlass}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">System Units:</span>
                <span className="font-mono text-white font-bold">{quantity} Unit(s)</span>
              </div>
              {isVentilator && (ventExhaustCutout || ventMosquitoMesh || ventFrostedPrivacy) && (
                <div className="flex justify-between border-t border-white/5 pt-2 mt-1">
                  <span className="text-slate-400">Selected Upgrades:</span>
                  <span className="font-bold text-blue-400 text-right">
                    {[
                      ventMosquitoMesh && "Mesh Net",
                      ventExhaustCutout && "Exhaust Cutout",
                      ventFrostedPrivacy && "Frosted Glass"
                    ].filter(Boolean).join(", ")}
                  </span>
                </div>
              )}
              {isDoor && (
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 flex flex-col gap-1 text-[11px] text-blue-300 mt-2">
                  <div className="flex justify-between font-bold">
                    <span>Door SFT Area:</span>
                    <span className="font-mono text-white">{sft.toFixed(2)} SFT</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Door Price per SFT:</span>
                    <span className="font-mono text-white">₹400 / SFT</span>
                  </div>
                  <div className="flex justify-between border-t border-blue-500/10 pt-1 mt-1 font-extrabold text-blue-400 text-xs">
                    <span>Total Base Asking:</span>
                    <span className="font-mono text-white">₹{Math.round(sft * 400).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Calculations lines */}
            <div className="flex flex-col gap-3 font-sans text-sm border-t border-dashed border-white/10 pt-4">
              {!isDoor && (
                <div className="flex justify-between items-center text-slate-400">
                  <span>
                    {selectedProduct?.id === 'prod-6' || selectedProduct?.category.toLowerCase().includes('ventilator')
                      ? 'Base Profile Material (Flat per Piece):'
                      : `Base Profile Material (${sft.toFixed(1)} SFT):`}
                  </span>
                  <span className="font-mono text-white font-bold">₹{Math.round(basePrice).toLocaleString('en-IN')}</span>
                </div>
              )}
              
              {colorUpgradePrice > 0 && (
                <div className="flex justify-between items-center text-slate-400">
                  <span>Color Lamination Surcharge:</span>
                  <span className="font-mono text-white">+₹{Math.round(colorUpgradePrice).toLocaleString('en-IN')}</span>
                </div>
              )}

              {glassUpgradePrice > 0 && (
                <div className="flex justify-between items-center text-slate-400">
                  <span>Custom Performance Glazing:</span>
                  <span className="font-mono text-white">+₹{Math.round(glassUpgradePrice).toLocaleString('en-IN')}</span>
                </div>
              )}

              {ventOptionsPrice > 0 && (
                <div className="flex justify-between items-center text-slate-400">
                  <span>Ventilator Custom Upgrades:</span>
                  <span className="font-mono text-white">+₹{Math.round(ventOptionsPrice).toLocaleString('en-IN')}</span>
                </div>
              )}

              {installationFee > 0 && (
                <div className="flex justify-between items-center text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <Wrench className="w-4 h-4 text-slate-400 shrink-0" /> Installation Work (₹20/SFT):
                  </span>
                  <span className="font-mono text-white font-bold">+₹{Math.round(installationFee).toLocaleString('en-IN')}</span>
                </div>
              )}





            </div>
          </div>

          <div className="flex flex-col gap-4 mt-8 pt-6 border-t border-white/10 relative z-10">
            {directSuccess ? (
              <div className="flex flex-col items-center justify-center text-center p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl animate-fade-in my-auto">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-3 animate-bounce" />
                <h4 className="font-display font-extrabold text-lg text-white mb-2">Request Sent to Admin!</h4>
                <p className="font-sans text-xs text-slate-300 leading-relaxed mb-4">
                  Your custom quote request for <strong>{selectedProduct?.name}</strong> has been successfully registered. Our engineering team will review your specifications (<strong>{width}x{height} ft</strong>) and contact/message you at <strong>{directPhone}</strong>.
                </p>
                <button
                  onClick={() => {
                    setDirectSuccess(false);
                    setIsSubmittingDirectly(false);
                    setDirectName('');
                    setDirectPhone('');
                    setDirectEmail('');
                    setDirectAddress('');
                  }}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-bold uppercase rounded-xl transition-all cursor-pointer"
                >
                  Calculate Another Profile
                </button>
              </div>
            ) : isSubmittingDirectly ? (
              <div className="flex flex-col gap-3.5 bg-slate-900/60 p-5 rounded-2xl border border-white/10 mt-1 animate-fade-in text-left">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-blue-400">
                    Direct Quote Request
                  </h4>
                  <button 
                    onClick={() => setIsSubmittingDirectly(false)}
                    className="text-[10px] text-slate-400 hover:text-white transition-colors uppercase font-bold"
                  >
                    Cancel
                  </button>
                </div>

                {directError && (
                  <div className="text-rose-400 font-sans text-[11px] bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20">
                    {directError}
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-300 uppercase">Your Name *</label>
                  <input 
                    type="text" 
                    value={directName}
                    onChange={(e) => setDirectName(e.target.value)}
                    placeholder="Enter your full name"
                    className="px-3 py-2 text-xs rounded-lg bg-slate-950 border border-white/10 text-white outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-300 uppercase">Phone Number *</label>
                    <input 
                      type="tel" 
                      value={directPhone}
                      onChange={(e) => setDirectPhone(e.target.value)}
                      placeholder="Phone/Mobile"
                      className="px-3 py-2 text-xs rounded-lg bg-slate-950 border border-white/10 text-white outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-300 uppercase">Email Address *</label>
                    <input 
                      type="email" 
                      value={directEmail}
                      onChange={(e) => setDirectEmail(e.target.value)}
                      placeholder="Email address"
                      className="px-3 py-2 text-xs rounded-lg bg-slate-950 border border-white/10 text-white outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-300 uppercase">Site / Delivery Address *</label>
                  <textarea 
                    value={directAddress}
                    onChange={(e) => setDirectAddress(e.target.value)}
                    placeholder="Enter project/site address"
                    rows={2}
                    className="px-3 py-2 text-xs rounded-lg bg-slate-950 border border-white/10 text-white outline-none focus:border-blue-500 resize-none"
                    required
                  />
                </div>

                <button
                  onClick={handleDirectSubmit}
                  className="w-full mt-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/10 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Direct Request
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-baseline">
                  <span className="font-sans text-xs uppercase tracking-wider text-slate-400 font-bold">Estimated Total Price</span>
                  <div className="text-right">
                    <span className="font-mono text-3xl font-extrabold text-white text-gradient">
                      ₹{Math.round(totalPrice).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-500 font-sans block mt-0.5">Estimated Price (INR)</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setIsSubmittingDirectly(true)}
                    className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/10 cursor-pointer group"
                  >
                    Get Free Quote <Check className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </button>
                  <button
                    onClick={handleApplyForQuote}
                    className="flex-1 py-3.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 font-sans text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer group"
                  >
                    Customized Invoice <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>

                <p className="text-[10px] text-slate-500 text-center font-sans leading-relaxed">
                  *Estimates are calculated based on standard building configurations and are subject to minor modifications post physical laser measurements by our engineering teams.
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 3. Base Rates comparison Matrix */}
      <div className="flex flex-col gap-8" id="pricing-matrix-section">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-400">
            Transparent Price Sheets
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
            Base Rates Comparison Matrix
          </h2>
          <p className="font-sans text-sm text-slate-400">
            For major builder bids or custom setups, we supply premium lead-free profiles with straightforward transparent pricing:
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 shadow-lg" id="pricing-sheet-table">
          <table className="w-full text-left border-collapse bg-[#151F32]">
            <thead>
              <tr className="border-b border-white/10 bg-[#0f172a] text-slate-300 font-sans text-xs font-bold uppercase tracking-wider">
                <th className="p-6">uPVC Model</th>
                <th className="p-6">Type</th>
                <th className="p-6 text-center">White Profile Base Price</th>
                <th className="p-6 text-center">Laminated Lighter Wood/Gray</th>
                <th className="p-6 text-center">Warranty (Years)</th>
                <th className="p-6">Recommended Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans text-xs text-slate-300">
              {commonProducts.map((p) => {
                const basePriceVal = (PRICING_RULES.baseRates as any)[p.id] || 300;
                const isVentilator = p.id === 'prod-6' || p.category.toLowerCase().includes('ventilator') || p.name.toLowerCase().includes('ventilator');
                const priceStr = isVentilator ? `₹${basePriceVal.toLocaleString('en-IN')} / Piece` : `₹${basePriceVal} / SFT`;
                const laminatedPriceStr = isVentilator ? 'N/A' : `₹${basePriceVal + 120} - ₹${basePriceVal + 150} / SFT`;
                return (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 font-bold text-white flex flex-col gap-0.5">
                      <span>{p.name}</span>
                      <span className="text-[10px] text-slate-500 font-normal">{p.category}</span>
                    </td>
                    <td className="p-6 text-slate-400">{p.subCategory}</td>
                    <td className="p-6 text-center font-mono font-bold text-white">{priceStr}</td>
                    <td className="p-6 text-center font-mono font-bold text-blue-400">{laminatedPriceStr}</td>
                    <td className="p-6 text-center font-bold text-emerald-400">{p.warranty.split(' ')[0]} {p.warranty.split(' ')[1] || 'Years'}</td>
                    <td className="p-6 text-slate-400 max-w-xs leading-relaxed">{p.description}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Glass, Lamination, & Delivery Price Guides */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10" id="addons-price-guide">
        {/* Glass performance additions */}
        <div className="bg-[#151F32] border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
          <h4 className="font-display font-extrabold text-lg text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-400" /> Custom Glazing Performance Matrix
          </h4>
          <p className="font-sans text-xs text-slate-400 leading-relaxed">
            Enhance sound-proofing, reduce heat infiltration, or maximize impact safety with custom glass installations:
          </p>
          <div className="flex flex-col gap-3">
            {Object.entries(PRICING_RULES.glassUpgrades).map(([name, price]) => (
              <div key={name} className="flex items-center justify-between border-b border-white/5 pb-2 font-sans text-xs text-slate-300">
                <span className="font-bold">{name}</span>
                <span className="font-mono text-blue-400 font-bold">{price === 0 ? 'Included' : `+₹${price} / SFT`}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Framing options */}
        <div className="bg-[#151F32] border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
          <h4 className="font-display font-extrabold text-lg text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" /> Premium Profile Color Guide
          </h4>
          <p className="font-sans text-xs text-slate-400 leading-relaxed">
            Our signature finish is classic pristine white, manufactured to retain its high-gloss, ultra-clean modern aesthetic:
          </p>
          <div className="flex flex-col gap-3">
            {Object.entries(PRICING_RULES.colorUpgrades).map(([hex, details]) => (
              <div key={hex} className="flex items-center justify-between border-b border-white/5 pb-2 font-sans text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-white/10" style={{ backgroundColor: hex }} />
                  <span className="font-bold">{details.name}</span>
                </div>
                <span className="font-mono text-blue-400 font-bold">{details.costPerSft === 0 ? 'Included' : `+₹${details.costPerSft} / SFT`}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 p-4 bg-[#0f172a] rounded-xl flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed border border-white/5">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              Our pristine white profiles undergo extreme UV testing, ensuring zero fading, yellowing, or peeling over 10+ years in tropical Indian environments. They are formulated to reflect intense heat and resist dust accumulation.
            </span>
          </div>
        </div>

        {/* Delivery Charges card */}
        <div className="bg-[#151F32] border border-white/10 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-extrabold text-lg text-white flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-400" /> Delivery Charges
            </h4>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Safe transit packaging, secure logistics, and professional handling of custom uPVC window and door profiles delivered straight to your site:
            </p>
            <div className="mt-2 bg-[#0f172a] rounded-xl p-5 border border-white/5 flex flex-col items-center justify-center gap-2">
              <span className="font-sans text-xs uppercase tracking-wider text-slate-400 font-bold">Standard Rate</span>
              <span className="font-mono text-3xl font-extrabold text-blue-400">₹15/sq. ft.</span>
            </div>
          </div>
          <div className="p-4 bg-[#0f172a] rounded-xl flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed border border-white/5">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              Delivery charges are calculated at ₹15 per square foot and may vary based on delivery location and order quantity.
            </span>
          </div>
        </div>
      </div>

      {/* 5. FAQs about pricing */}
      <div className="flex flex-col gap-8 bg-[#151F32] border border-white/10 rounded-3xl p-8" id="pricing-faq-section">
        <div className="flex flex-col gap-2">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-400">FAQ</span>
          <h3 className="font-display font-extrabold text-2xl text-white">Frequently Asked Questions Regarding uPVC Costs</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans text-xs text-slate-300" id="pricing-faq-grid">
          <div className="flex flex-col gap-2">
            <h5 className="font-display font-bold text-white text-sm flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-400" /> Why is uPVC cost calculated per square foot (SFT)?
            </h5>
            <p className="text-slate-400 leading-relaxed pl-5">
              uPVC windows and doors are entirely custom manufactured to fit your specific wall opening dimensions. Material wastage, structural steel reinforcing lengths, glass surface area, and sealing silicones are all directly proportional to the total window size, making SFT-based calculation the fairest standard.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-display font-bold text-white text-sm flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-400" /> What constitutes a standard "Hardware Set"?
            </h5>
            <p className="text-slate-400 leading-relaxed pl-5">
              A standard hardware set includes heavy-duty stainless steel friction hinges or multi-track rollers, locking rods, transmission gear boxes, metallic lockable handles, and heavy EPDM gaskets. We source only certified European and high-grade partners (such as GU-HARDWARE) for longevity.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-display font-bold text-white text-sm flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-400" /> What are the advantages of Classic Pristine White profiles?
            </h5>
            <p className="text-slate-400 leading-relaxed pl-5">
              Classic Pristine White is the premium standard for high-performance uPVC. It offers the best UV resistance, reflects maximum thermal heat in tropical climates, and retains its pristine, high-gloss finish for decades without requiring any lamination overlays.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-display font-bold text-white text-sm flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-400" /> Are there additional delivery charges to my site?
            </h5>
            <p className="text-slate-400 leading-relaxed pl-5">
              Yes, delivery charges are calculated at a standard rate of ₹15 per square foot and may vary based on delivery location and order quantity. High-quality transit packaging, secure handling, and transit insurance are fully covered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
