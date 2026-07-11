/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, GalleryItem, Project, Testimonial, SystemSettings } from '../types';

import laproFactoryEntrance from '../assets/images/lapro_factory_entrance_1783175355772.jpg';
import laproWindowStacks from '../assets/images/lapro_window_stacks_1783175375443.jpg';
import laproLouveredVentilators from '../assets/images/lapro_louvered_ventilators_1783175394094.jpg';
import laproSlidingFrames from '../assets/images/lapro_sliding_frames_1783175407434.jpg';
import laproGlassWarehouse from '../assets/images/lapro_glass_warehouse_1783175422120.jpg';
import laproAssemblyFloor from '../assets/images/lapro_assembly_floor_1783175437889.jpg';
import laproManufacturingProcess from '../assets/images/upvc_manufacturing_process_1783176559103.jpg';
import laproLuxuryCasementHome from '../assets/images/luxury_casement_home_1783176692684.jpg';
import laproLuxurySlidingHome from '../assets/images/luxury_sliding_windows_1783176778424.jpg';
import laproLuxuryDoors from '../assets/images/luxury_upvc_doors_1783176868454.jpg';
import laproPremiumVentilator from '../assets/images/premium_upvc_ventilator_1783176969338.jpg';
import laproInstallationTechnicians from '../assets/images/upvc_installation_technicians_1783177183298.jpg';
import laproQualityInspection from '../assets/images/upvc_quality_inspection_1783177264986.jpg';
import laproLuxuryCompletedInstallation from '../assets/images/luxury_completed_upvc_installation_1783177401622.jpg';
import luxuryVillaUpvc from '../assets/images/luxury_villa_upvc_installation_1783178525604.jpg';



export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Premium Sliding Window',
    category: 'Sliding Windows',
    subCategory: 'Sliding',
    description: 'Engineered for smooth, effortless operation with high-grade multi-track rollers and excellent sealing.',
    images: [
      laproLuxurySlidingHome,
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Multi-track sliding system for smooth operations',
      'Double-weather stripping to block dust and water',
      'Reinforced steel chambers for superior stability',
      'Bug screen track integration option'
    ],
    specifications: {
      material: 'Lead-Free High-Performance uPVC Profile',
      thickness: '2.5mm outer wall thickness',
      glazing: '5mm Single, 12mm Double, or 24mm DGU (Double Glazed Unit)',
      windLoad: 'Up to 2.5 kPa (suited for high-rise buildings)',
      waterTightness: 'Class 9A (600 Pa pressure resisting)',
      soundInsulation: 'Reduces external noise by up to 35-40 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'German-engineered heavy-duty tandem rollers, multi-point lock system with key/thumbturn handle options.',
    warranty: '10 Years Warranty on uPVC Profile color retention and structural integrity, 3 Years on Hardware.'
  },
  {
    id: 'prod-2',
    name: 'Luxury Casement Window',
    category: 'Casement Windows',
    subCategory: 'Casement',
    description: 'Classic open-out window offering maximum ventilation, elegant style, and unmatched airtight sealing.',
    images: [
      laproLuxuryCasementHome,
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Opens wide up to 90 degrees for absolute breeze',
      'Double compression gaskets ensure 100% airtight sealing',
      'Multi-point locking for maximum home security',
      'Friction stays keep the sash secure at any open angle'
    ],
    specifications: {
      material: 'Lead-Free Tropical Formulation uPVC',
      thickness: '2.8mm wall thickness (Heavy Duty)',
      glazing: '6mm - 28mm DGU support',
      windLoad: 'Up to 3.0 kPa',
      waterTightness: 'Class E750',
      soundInsulation: 'Acoustic attenuation up to 42 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'High-grade stainless steel (SS304) friction stays, multi-point locks, custom metallic handles.',
    warranty: '10 Years Profile Warranty, 3 Years Hardware Warranty.'
  },
  {
    id: 'prod-3',
    name: 'Sliding Patio Door',
    category: 'Sliding Doors',
    subCategory: 'Sliding',
    description: 'Transform your living space with wide, grand glass sliding doors that blend indoor luxury with nature.',
    images: [
      laproLuxuryDoors,
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Heavy-duty profile designed for floor-to-ceiling glass panes',
      'Super-smooth premium nylon rollers running on steel tracks',
      'Interlock seals prevent water or air seepage during heavy rainstorms',
      'Extremely low threshold options for step-free access'
    ],
    specifications: {
      material: 'Reinforced Multi-Chamber uPVC Profile',
      thickness: '3.0mm structural wall thickness',
      glazing: '24mm Argon Filled Double Glazed Unit',
      windLoad: 'Up to 3.5 kPa (Suited for extreme coastal wind)',
      waterTightness: 'Class 8A',
      soundInsulation: 'Sound reduction up to 38 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Heavy-duty dual tandem rollers, multi-point locking system with flush pull handle and cylinder key lock.',
    warranty: '10 Years Profile Warranty, 5 Years on Premium Hardware.'
  },
  {
    id: 'prod-4',
    name: 'French Double Door',
    category: 'French Doors',
    subCategory: 'French',
    description: 'Timeless elegance. Dual door panels that swing open completely, creating a wide and inviting entryway.',
    images: [
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Double leaf opening for majestic spatial expansion',
      'High-security claw locks on primary and secondary sashes',
      'Rebate sash overlap with high-density gaskets to eliminate gaps',
      'Aesthetic Georgian bars option for a traditional look'
    ],
    specifications: {
      material: 'Lead-Free UV-Stabilized uPVC profile',
      thickness: '2.8mm wall thickness',
      glazing: '6mm toughened to 24mm DGU options',
      windLoad: 'Up to 2.8 kPa',
      waterTightness: 'Class 9A',
      soundInsulation: 'Sound proofing up to 40 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Heavy-duty 3D adjustable security hinges, multi-point lock, dual master handles with secure cylinder key.',
    warranty: '10 Years Profile Structural Warranty, 3 Years Hardware.'
  },
  {
    id: 'prod-5',
    name: 'Tilt & Turn Intelligent Window',
    category: 'Villa Windows',
    subCategory: 'Tilt & Turn',
    description: 'Dual action window. Tilt inwards from top for secure, draft-free ventilation, or turn completely inwards like a door.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Tilt mode for soft airflow and safety from entry or rain',
      'Turn mode for full access, easy cleaning from inside',
      'Extremely high thermal and acoustic insulation performance',
      'Compression seal all around the sash'
    ],
    specifications: {
      material: 'Premium European Grade uPVC profile',
      thickness: '3.0mm wall thickness',
      glazing: '24mm to 32mm Triple Glazing supported',
      windLoad: 'Up to 3.2 kPa',
      waterTightness: 'Class E900',
      soundInsulation: 'Noise reduction up to 45 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Specialized Tilt & Turn multi-function gear, heavy duty hinge pivots, single lever operation handle.',
    warranty: '10 Years Profile Warranty, 5 Years Hardware Warranty.'
  },
  {
    id: 'prod-6',
    name: 'Louvered Bathroom Ventilator',
    category: 'Bathroom Ventilators',
    subCategory: 'Ventilators',
    description: 'Designed specifically for humid areas, featuring adjustable or fixed louvers with integrated bug screens.',
    images: [
      laproLouveredVentilators,
      laproAssemblyFloor,
      laproPremiumVentilator,
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Waterproof design prevents moisture seepage',
      'Provides excellent fresh air exchange while maintaining privacy',
      'Comes with stainless steel insect mesh pre-installed',
      'Dust-resistant louvers that are simple to wipe clean'
    ],
    specifications: {
      material: 'High-Strength Moisture-Proof uPVC',
      thickness: '2.2mm profile thickness',
      glazing: '4mm Obscure Pinhead glass / Louvre sashes',
      windLoad: 'Up to 1.8 kPa',
      waterTightness: '100% moisture sealed edges',
      soundInsulation: 'Standard bathroom barrier'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Integrated turn knob handle or fixed position sashes with high-quality sealant.',
    warranty: '10 Years profile yellowing warranty, 1 Year hardware.'
  },
  {
    id: 'prod-7',
    name: 'Fixed Architectural Picture Window',
    category: 'Villa Windows',
    subCategory: 'Fixed',
    description: 'An elegant, non-operable large-pane fixed window designed to capture stunning views and maximize solar illumination.',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Maximum glass exposure with minimal frame profiles',
      '100% airtight and weatherproof with co-extruded gaskets',
      'Perfect for staircases, tall double-height living areas, and lobbies',
      'Can be coupled with sliding or casement frames'
    ],
    specifications: {
      material: 'Lead-Free High-Performance uPVC Profile',
      thickness: '2.8mm wall thickness (Ultra-Stable)',
      glazing: '6mm Toughened Glass up to 24mm DGU options',
      windLoad: 'Up to 3.5 kPa (Ideal for tall glass elevations)',
      waterTightness: 'Class E900 (Ultimate weather seal)',
      soundInsulation: 'Reduces noise by up to 38 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Non-operable fixed profile; heavy-duty perimeter anchor brackets.',
    warranty: '10 Years Warranty on Profile and colorfastness.'
  },
  {
    id: 'prod-8',
    name: 'Arch / Special Shape Villa Window',
    category: 'Villa Windows',
    subCategory: 'Arch',
    description: 'Architecturally bent custom curved frames that combine old-world classic aesthetic charm with high-performance insulation.',
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Custom fabricated round, semi-circular, or gothic arch bends',
      'Reinforced bent chambers ensure structural durability',
      'Provides unique architectural character to luxury villas',
      'Available with decorative Georgian internal glass grids'
    ],
    specifications: {
      material: 'Formable Lead-Free UV-Stabilized uPVC profile',
      thickness: '2.5mm outer wall thickness',
      glazing: '5mm Single Clear to 18mm custom Double Glazing',
      windLoad: 'Up to 2.2 kPa',
      waterTightness: 'Class 8A',
      soundInsulation: 'Sound attenuation up to 35 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'High-grade custom seals, optional casement sash hinges if operable.',
    warranty: '10 Years uPVC Profile Warranty, 1 Year custom hardware bend stays.'
  },
  {
    id: 'prod-9',
    name: 'Combination Casement & Fixed Window',
    category: 'Casement Windows',
    subCategory: 'Combination',
    description: 'A versatile window system integrating fixed glass and operable casement panels in a single, robust frame.',
    images: [
      laproLuxuryCasementHome,
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Allows both broad panoramic views and targeted ventilation',
      'Reinforced mullion joints to ensure absolute wind resistance',
      'Dual sealing with compression gaskets to block external dust',
      'Integrated mosquito mesh on operable sashes'
    ],
    specifications: {
      material: 'Heavy-Duty Lead-Free Tropical uPVC',
      thickness: '2.6mm wall thickness',
      glazing: '6mm Single to 24mm Double Glazed units',
      windLoad: 'Up to 3.0 kPa',
      waterTightness: 'Class 9A',
      soundInsulation: 'Acoustic block up to 40 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'SS304 Friction stays, metal casement handles, multi-point lock systems.',
    warranty: '10 Years Profile Structural Warranty, 3 Years on Hardware.'
  },
  {
    id: 'prod-10',
    name: 'Heavy-Duty Slide & Fold Bi-Fold Door',
    category: 'Sliding Doors',
    subCategory: 'Slide & Fold',
    description: 'Ultra-luxurious bi-folding door system that folds completely to the side, opening up 100% of the aperture width.',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Folds up to 7 sashes neatly to the corner for panoramic open transitions',
      'Heavy-duty rollers running on bottom and top guide tracks',
      'Eradicates barriers between your living room and balcony or garden',
      'Secure locking on each hinged sash panel'
    ],
    specifications: {
      material: 'Ultra-Reinforced Multi-Chamber uPVC Profile',
      thickness: '3.0mm wall thickness',
      glazing: '12mm to 28mm DGU support',
      windLoad: 'Up to 2.8 kPa',
      waterTightness: 'Class 7A',
      soundInsulation: 'Noise dampening up to 36 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Premium German slide & fold bottom-hung roller hardware sets, heavy-duty hinges, multi-point master key-lock.',
    warranty: '10 Years Profile Structural Warranty, 5 Years Hardware Warranty.'
  },
  {
    id: 'prod-11',
    name: 'Premium Single Casement Door',
    category: 'French Doors',
    subCategory: 'Casement',
    description: 'Robust single-panel glass door swinging open outwards or inwards, ideal for balconies, kitchen entryways, and utility rooms.',
    images: [
      laproLuxuryDoors,
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Continuous double compression gaskets eliminate draft and dust',
      'Heavy-duty hinges capable of supporting tall heavy glass panels',
      'Sleek full-glass elevation maximizing natural corridor lighting',
      'Low threshold aluminum rebate option'
    ],
    specifications: {
      material: 'Lead-Free UV-Stabilized uPVC Door profile',
      thickness: '2.8mm wall thickness',
      glazing: '6mm Toughened to 24mm DGU options',
      windLoad: 'Up to 2.5 kPa',
      waterTightness: 'Class 8A',
      soundInsulation: 'Reduces noise by up to 37 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: '3D adjustable security hinges, single lever door handles with secure locking cylinder and key.',
    warranty: '10 Years Profile Warranty, 3 Years Hardware Warranty.'
  },
  {
    id: 'prod-12',
    name: 'Top Hung Awning Window',
    category: 'Casement Windows',
    subCategory: 'Awning',
    description: 'An outward-opening window hinged at the top, allowing secure, rainproof ventilation even during light downpours.',
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Opens outwards from bottom, creating an umbrella-like rain shield',
      'Perfect for bathrooms, kitchens, and high-altitude skylights',
      'Complete perimeter gaskets for exceptional airtightness',
      'Can be coupled with large non-operable fixed glass below'
    ],
    specifications: {
      material: 'Tropical Formulation uPVC profile frame',
      thickness: '2.4mm wall thickness',
      glazing: '5mm Single Float to 16mm double glazing',
      windLoad: 'Up to 2.4 kPa',
      waterTightness: 'Class 9A',
      soundInsulation: 'Acoustic blocking up to 34 dB'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Heavy-duty friction hinges, bottom cam-latch handles, premium weather strip sealing.',
    warranty: '10 Years Profile Warranty, 2 Years Hardware.'
  },
  {
    id: 'prod-13',
    name: 'Top-Hung Adjustable Slat Ventilator',
    category: 'Bathroom Ventilators',
    subCategory: 'Ventilators',
    description: 'Combining a top-hung awning sash with bottom fixed adjustable glass slats for double the ventilation flexibility.',
    images: [
      laproAssemblyFloor,
      laproLouveredVentilators,
      laproPremiumVentilator
    ],
    features: [
      'Awning sash can be latched open for active draft',
      'Adjustable lower glass slats offer passive air flow with privacy',
      'Pre-installed insect screen to block mosquitoes and flies',
      'Frosted obscure glass to ensure 100% privacy'
    ],
    specifications: {
      material: 'Moisture-Resistant Multi-Chamber uPVC',
      thickness: '2.2mm outer profile',
      glazing: '4mm Obscure Pinhead frosted glass panels',
      windLoad: 'Up to 1.8 kPa',
      waterTightness: 'Double EPDM perimeter seal',
      soundInsulation: 'Moisture barrier and basic sound dampening'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Specialty top awning latch, lower adjustable slat levers, SS304 mesh.',
    warranty: '10 Years Profile Warranty, 2 Years on Mechanical sashes.'
  },
  {
    id: 'prod-14',
    name: 'Exhaust Fan Integrated Ventilator',
    category: 'Bathroom Ventilators',
    subCategory: 'Ventilators',
    description: 'A custom-framed uPVC ventilation panel with pre-cut circular aperture and electrical exhaust fan mountings.',
    images: [
      laproLouveredVentilators,
      laproAssemblyFloor
    ],
    features: [
      'Eliminates need for masonry drilling for exhaust fans',
      'Vibration-absorbing uPVC seals to ensure noiseless fan runs',
      'Includes high-quality auto-shutting gravity louvers on the outside',
      'Clean, integrated high-durability finish'
    ],
    specifications: {
      material: 'Rigid Moisture-Proof High-Density uPVC',
      thickness: '2.4mm thick frame walls',
      glazing: '6mm solid insulated uPVC sandwich panel (cutout prepped)',
      windLoad: 'Up to 2.0 kPa',
      waterTightness: 'Water-draining slot channels',
      soundInsulation: 'Vibration absorbing rubber gaskets'
    },
    glassOptions: ['Clear Float Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Pre-cut core mounting collar, exterior weather louvers, internal safety grill.',
    warranty: '10 Years Frame Warranty, 1 Year mechanical seals.'
  },
  {
    id: 'prod-15',
    name: 'Precision-Extruded Premium uPVC Profiles',
    category: 'Villa Windows',
    subCategory: 'Profiles',
    description: 'Structured, high-strength multi-chamber white uPVC profile extrusions manufactured with tropical-formulation lead-free compounds.',
    images: [
      laproSlidingFrames,
      laproWindowStacks
    ],
    features: [
      'Multi-chamber build designed for superior sound and thermal insulation',
      'Internal galvanized steel reinforcement channels for unmatched wind resistance',
      'UV-stabilized tropical formulation prevents discoloration or yellowing',
      'Precision welded joints ensuring 100% watertight sash alignment'
    ],
    specifications: {
      material: 'Lead-Free High-Performance uPVC Compound',
      thickness: '2.8mm heavy-duty outer wall thickness',
      glazing: 'Designed for single, double (DGU), or triple glazing',
      windLoad: 'Suited for heavy wind zones up to 3.0 kPa',
      waterTightness: 'Class 9A drainage system integration',
      soundInsulation: 'Excellent acoustic damping properties'
    },
    glassOptions: ['Clear Float Glass', 'Obscure Frosted Glass', 'Toughened Low-E Glass'],
    frameColors: [
      { name: 'Classic Pristine White', hex: '#FFFFFF' }
    ],
    hardwareDetails: 'Engineered profiles with dedicated tracks for co-extruded EPDM gaskets and heavy-duty steel lockboxes.',
    warranty: '15 Years Warranty on profile color retention and material durability.'
  },
  {
    id: 'prod-16',
    name: 'Acoustic Soundproof Glass & Panel Systems',
    category: 'Villa Windows',
    subCategory: 'Glass',
    description: 'Architectural-grade premium clear, tinted, and low-emissivity soundproof double-glazed glass systems manufactured for high-end residential applications.',
    images: [
      laproGlassWarehouse
    ],
    features: [
      'Manufactured to achieve highest light transmission with heat deflection',
      'Argon gas filling option to minimize thermal exchange',
      'Acoustic interlayer films reduce external sound by up to 45 dB',
      'Double and triple glazing unit designs standing ready on customized racks'
    ],
    specifications: {
      material: 'Float Glass, Toughened Temp, or Laminated Safety Glass',
      thickness: 'Available in 5mm, 6mm, 12mm, 24mm, or 28mm units',
      glazing: 'Single, Double (DGU), or Triple Glazing Systems',
      windLoad: 'Engineered for high-altitude wind pressures',
      waterTightness: 'Double-sealed edges with molecular sieves',
      soundInsulation: 'Reduces heavy traffic and urban noise dramatically'
    },
    glassOptions: ['Clear Float Glass', 'Green Tinted Glass', 'Reflective Glass', 'Low-E Therm', 'Obscure Frosted Glass'],
    frameColors: [
      { name: 'Glass Panel Edge', hex: '#E2E8F0' }
    ],
    hardwareDetails: 'Specialized structural spacers, silicone joint sealants, and custom acoustic mounting gaskets.',
    warranty: '5 Years Warranty against condensation and unit sealing.'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  // --- COMPLETED VILLAS SECTION ---
  {
    id: 'lapro-gal-villa-1',
    title: 'The Sovereign Luxury Villa - Jubilee Hills',
    category: 'completed-villas',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    description: 'Anthracite Grey uPVC casement windows and grand sliding patio doors installed for a luxury independent villa.'
  },
  {
    id: 'lapro-gal-villa-2',
    title: 'Srinivasa Residency Premium Villa',
    category: 'completed-villas',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Pristine white multi-chamber uPVC window frames seamlessly installed with double-pane low-E thermal insulation glass.'
  },

  // --- WINDOWS SECTION ---
  {
    id: 'lapro-gal-prod-1',
    title: 'Premium Multi-Track Sliding Window',
    category: 'windows',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    description: 'High-performance multi-track sliding windows featuring robust dual-tandem rollers and integrated bug mesh.'
  },
  {
    id: 'lapro-gal-prod-2',
    title: 'High-Acoustic Casement Window',
    category: 'windows',
    imageUrl: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80',
    description: 'Airtight casement windows with double compression EPDM gaskets offering up to 42 dB noise reduction.'
  },

  // --- CASEMENT WINDOWS SECTION ---
  {
    id: 'lapro-gal-case-w1',
    title: 'Standard Single-Sash White Casement Window',
    category: 'casement-windows',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    description: 'Classic pristine white uPVC single casement window. Durable, energy-efficient, and easy to clean.'
  },
  {
    id: 'lapro-gal-case-w2',
    title: 'Twin-Sash Ventilation Casement Window',
    category: 'casement-windows',
    imageUrl: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    description: 'Double-sash outward opening window designed for maximum ventilation, perfect for residential kitchens.'
  },

  // --- DOORS SECTION ---
  {
    id: 'lapro-gal-prod-3',
    title: 'Heavy-Duty Multi-Locking Casement Door',
    category: 'doors',
    imageUrl: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
    description: 'Premium entry casement doors with internal steel cores, multipoint security claws, and low-E double safety glass.'
  },
  {
    id: 'lapro-gal-add-d4',
    title: 'Luxury Sliding Glass Patio Door',
    category: 'doors',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    description: 'Heavy-duty floor-to-ceiling sliding glass doors offering seamless weather seals and elegant architectural lines.'
  },

  // --- CASEMENT DOORS SECTION ---
  {
    id: 'lapro-gal-case-d1',
    title: 'Standard Outward Opening Casement Balcony Door',
    category: 'casement-doors',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    description: 'A single-leaf white uPVC casement door with multi-point locking, designed for high wind load balcony access.'
  },
  {
    id: 'lapro-gal-case-d2',
    title: 'French-Style Double Casement Door',
    category: 'casement-doors',
    imageUrl: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80',
    description: 'A dual-operating double-leaf casement door. Provides a grand wide opening for living rooms and verandas.'
  },

  // --- VENTILATORS SECTION ---
  {
    id: 'lapro-gal-prod-4',
    title: 'Louvered Bathroom Ventilator',
    category: 'ventilators',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    description: 'Specially engineered moisture-proof ventilator featuring adjustable louvers and pre-installed stainless steel bug mesh.'
  },
  {
    id: 'lapro-gal-new-v1',
    title: 'Top-Hung Bathroom Awning Ventilator',
    category: 'ventilators',
    imageUrl: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    description: 'Top-hung opening uPVC ventilator with frosted glass and multi-point friction hinges for controlled moist air evacuation.'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'The Sovereign Luxury Villa',
    location: 'Jubilee Hills, Hyderabad',
    clientName: 'Dr. Srinivas Rao',
    projectType: 'Villa',
    completionDate: 'March 2026',
    beforeImageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    afterImageUrl: luxuryVillaUpvc,
    description: 'Complete replacement of standard sliding windows with soundproof premium Anthracite Grey double-glazed UPVC casement sashes and massive sliding patio doors. Noise levels reduced by 95% near the main road.'
  },
  {
    id: 'proj-2',
    title: 'Emerald Heights Apartments',
    location: 'Patancheru, Hyderabad',
    clientName: 'Emerald DevCorp Ltd.',
    projectType: 'Apartment',
    completionDate: 'January 2026',
    beforeImageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    afterImageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    description: 'Designed, manufactured, and installed over 450 uPVC sliding windows and bathroom ventilators for a premium gated society. Deployed high-durability white profiles with integrated steel reinforcements to handle high wind pressures.'
  },
  {
    id: 'proj-3',
    title: 'Iconic Tech Plaza Offices',
    location: 'Gachibowli Tech Zone, Hyderabad',
    clientName: 'Nexus Techspaces LLC',
    projectType: 'Office',
    completionDate: 'May 2026',
    afterImageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    description: 'Custom acoustic combination uPVC windows for high-rise executive boardrooms. Implemented low-emissivity (Low-E) double-glazed panels with special heavy-duty sound insulation layers to isolate Gachibowli traffic noise.'
  },
  {
    id: 'proj-4',
    title: 'Grand Palace Luxury Suites',
    location: 'Banjara Hills, Hyderabad',
    clientName: 'Grand Palace Hospitality',
    projectType: 'Hotel',
    completionDate: 'June 2026',
    afterImageUrl: laproLuxuryCompletedInstallation,
    description: 'Full-scale installation of premium white uPVC sliding patio doors and casement window systems for premium suites. Designed to withstand extreme monsoon rains, provide superior noise reduction, and enhance energy efficiency with elegant aesthetic integration.'
  },
  {
    id: 'proj-5',
    title: 'APR Luxury Villas',
    location: 'Vanasthalipuram, Hyderabad',
    clientName: 'APR Group',
    projectType: 'Villa',
    completionDate: 'April 2026',
    afterImageUrl: laproLuxuryCasementHome,
    description: 'High-end uPVC casement windows and sound-insulated sliding doors installed across a premium residential villa community in Vanasthalipuram. Designed for maximum wind-load resistance, acoustic isolation, and dustproof sealing.'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Kiran Kumar Reddy',
    location: 'Gachibowli, Hyderabad',
    rating: 5,
    comment: 'We installed LA PRO uPVC windows in our villa and the noise isolation is absolutely incredible. Traffic noise is completely blocked! The dust resistance is also highly noticeable; our cleaning frequency went down dramatically.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'test-2',
    name: 'Praneetha Ananth',
    location: 'Hyderabad',
    rating: 5,
    comment: 'Exceptional service! They did a free site visit to Patancheru, took exact measurements, and delivered right on time. The installation team was highly professional, neat, and did not leave any debris behind. 100% recommended!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 'test-3',
    name: 'Suresh Chandra Patel',
    location: 'Patancheru, Hyderabad',
    rating: 5,
    comment: 'LA PRO team manufactures real high-quality profiles. The steel reinforcements inside make the windows extremely solid and sturdy compared to cheap brands. Excellent water-tightness during severe monsoon rains this year!',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80'
  }
];

export const DEFAULT_SETTINGS: SystemSettings = {
  companyName: 'LA PRO BUILDING SOLUTIONS',
  tagline: 'Premium uPVC Doors & Windows',
  email: 'laprobuildingsolutions@gmail.com',
  phone: '+91 99123 45570',
  address: '74/1 & 75/A, Industrial Development Area, Opp. Old ESI Hospital, Patancheru, Hyderabad - 502319',
  hours: 'Monday - Saturday: 9:00 AM - 5:00 PM (Sunday: Closed)',
  googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.8986221526847!2d78.26123387516766!3d17.5146914833981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8f3ef0ea8e4d%3A0xc665ba1e3ef090d8!2sESI%20Hospital%20Patancheru!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  googleMapUrl: 'https://maps.app.goo.gl/Komh3qhVTBXtNZjHA?g_st=ac',
  whatsappNumber: '919912345570',
  facebookUrl: 'https://facebook.com/laprobuildingsolutions',
  instagramUrl: 'https://instagram.com/laprobuildingsolutions',
  linkedinUrl: 'https://linkedin.com/company/laprobuildingsolutions',
  logoUrl: '' // Will render an elegant SVG inside the components!
};
