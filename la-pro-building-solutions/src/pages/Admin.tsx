/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Lock, LayoutDashboard, Layers, Image, FolderOpen, MessageSquare, Star, Mail,
  Settings, Database, LogOut, CheckCircle2, Trash2, Edit2, Plus, Download, Upload, Eye,
  Sliders, User, Phone, MapPin, Scale, RefreshCw, X, ShieldAlert, AlertTriangle, ListFilter
} from 'lucide-react';
import { Product, GalleryItem, Project, Testimonial, Enquiry, QuoteRequest, SystemSettings } from '../types';
import { DB } from '../lib/state';
import BrandLogo from '../components/BrandLogo';
import luxuryVillaUpvc from '../assets/images/luxury_villa_upvc_installation_1783178525604.jpg';

interface AdminProps {
  products: Product[];
  gallery: GalleryItem[];
  projects: Project[];
  testimonials: Testimonial[];
  enquiries: Enquiry[];
  quotes: QuoteRequest[];
  settings: SystemSettings;
  onUpdateProducts: () => void;
  onUpdateGallery: () => void;
  onUpdateProjects: () => void;
  onUpdateTestimonials: () => void;
  onUpdateEnquiries: () => void;
  onUpdateQuotes: () => void;
  onUpdateSettings: () => void;
}

type AdminTab = 'dashboard' | 'products' | 'gallery' | 'projects' | 'testimonials' | 'enquiries' | 'quotes' | 'settings';

const calculateQuoteInvoice = (product: string, width: string, height: string, quantity: number) => {
  const wFt = Number(width || 1200) / 304.8;
  const hFt = Number(height || 1500) / 304.8;
  const sftValue = Number((wFt * hFt).toFixed(2));
  
  // Base SFT/Piece Rates matching standard formulas
  let baseRate = 600;
  let hardwareRate = 1200;
  let isFlatRate = false;
  
  const prodName = product || '';
  
  if (prodName.includes('Sliding Window')) {
    baseRate = 480;
    hardwareRate = 1200;
  } else if (prodName.includes('Casement Window')) {
    baseRate = 550;
    hardwareRate = 1200;
  } else if (prodName.includes('Sliding Patio Door')) {
    baseRate = 750;
    hardwareRate = 3500;
  } else if (prodName.includes('French Double Door')) {
    baseRate = 850;
    hardwareRate = 3500;
  } else if (prodName.includes('Tilt & Turn')) {
    baseRate = 980;
    hardwareRate = 4500;
  } else if (prodName.includes('Bathroom Ventilator') || prodName.includes('Louvered Bathroom Ventilator')) {
    baseRate = 350;
    hardwareRate = 450;
  } else if (prodName.includes('Fixed Architectural Picture')) {
    baseRate = 400;
    hardwareRate = 1000;
  } else if (prodName.includes('Arch / Special Shape')) {
    baseRate = 800;
    hardwareRate = 2000;
  } else if (prodName.includes('Combination Casement')) {
    baseRate = 650;
    hardwareRate = 1500;
  } else if (prodName.includes('Bi-Fold Door')) {
    baseRate = 1100;
    hardwareRate = 6500;
  } else if (prodName.includes('Single Casement Door')) {
    baseRate = 800;
    hardwareRate = 2500;
  } else if (prodName.includes('Top Hung Awning')) {
    baseRate = 500;
    hardwareRate = 1200;
  } else if (prodName.includes('Top-Hung Adjustable Slat Ventilator')) {
    isFlatRate = true;
    baseRate = 2000;
    hardwareRate = 0;
  } else if (prodName.includes('Exhaust Fan Integrated')) {
    isFlatRate = true;
    baseRate = 2000;
    hardwareRate = 0;
  }

  let materialCost = 0;
  let hardwareCost = 0;
  let installationCost = 0;

  if (isFlatRate) {
    materialCost = baseRate * quantity;
    hardwareCost = 0;
    installationCost = 150 * quantity; // minimal flat install rate
  } else {
    materialCost = Number((sftValue * baseRate * quantity).toFixed(2));
    hardwareCost = Number((hardwareRate * quantity).toFixed(2));
    installationCost = Number((sftValue * 60 * quantity).toFixed(2));
  }
  
  const total = materialCost + hardwareCost + installationCost;

  return {
    sft: sftValue,
    baseRate,
    materialCost,
    hardwareRate,
    hardwareCost,
    installationCost,
    isFlatRate,
    total
  };
};

export default function Admin({
  products,
  gallery,
  projects,
  testimonials,
  enquiries,
  quotes,
  settings,
  onUpdateProducts,
  onUpdateGallery,
  onUpdateProjects,
  onUpdateTestimonials,
  onUpdateEnquiries,
  onUpdateQuotes,
  onUpdateSettings
}: AdminProps) {
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(!!DB.getLoggedUser());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active sub-navigation
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  // Modals & Form states
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Product Deletion states
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Gallery Deletion states
  const [galleryToDelete, setGalleryToDelete] = useState<string | null>(null);
  const [isDeletingGallery, setIsDeletingGallery] = useState(false);
  const [galleryDeleteFeedback, setGalleryDeleteFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Project Deletion states
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  const [isDeletingProject, setIsDeletingProject] = useState(false);
  const [projectDeleteFeedback, setProjectDeleteFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Enquiry Deletion states
  const [enquiryToDelete, setEnquiryToDelete] = useState<string | null>(null);
  const [isDeletingEnquiry, setIsDeletingEnquiry] = useState(false);
  const [enquiryDeleteFeedback, setEnquiryDeleteFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Quote Request Deletion states
  const [quoteToDelete, setQuoteToDelete] = useState<string | null>(null);
  const [isDeletingQuote, setIsDeletingQuote] = useState(false);
  const [quoteDeleteFeedback, setQuoteDeleteFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [newGalleryCat, setNewGalleryCat] = useState('factory');
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryTitle, setNewGalleryTitle] = useState('');

  // Local settings form
  const [settingsForm, setSettingsForm] = useState<SystemSettings>({ ...settings });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      DB.login(email, password);
      setIsLoggedIn(true);
      setLoginError('');
    } catch (err: any) {
      setLoginError(err.message || 'Invalid credentials.');
    }
  };

  const handleLogout = () => {
    DB.logout();
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
  };

  // --- Products CRUD ---
  const handleOpenAddProduct = () => {
    setEditingProduct({
      id: 'prod-' + Date.now(),
      name: '',
      category: 'Sliding Windows',
      subCategory: 'Standard',
      description: '',
      images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'],
      features: ['Lead-free uPVC profile sashes', 'Heavy duty sliding operations'],
      specifications: {
        material: 'High formulation uPVC',
        thickness: '2.5mm outer wall',
        glazing: '12mm - 24mm DGU',
        windLoad: '3.0 kPa',
        waterTightness: 'Class 9A',
        soundInsulation: 'Acoustic reduction up to 35 dB'
      },
      glassOptions: ['Clear Float Glass'],
      frameColors: [
        { name: 'Classic Pristine White', hex: '#FFFFFF' }
      ],
      hardwareDetails: 'Multi-point safety locking locks and premium friction stays.',
      warranty: '10 Years structural warranty'
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    if (products.some(p => p.id === editingProduct.id)) {
      DB.updateProduct(editingProduct);
    } else {
      DB.addProduct(editingProduct);
    }
    setShowProductModal(false);
    setEditingProduct(null);
    onUpdateProducts();
    alert('Product details updated successfully!');
  };

  const handleDeleteProduct = (id: string) => {
    setProductToDelete(id);
    setDeleteFeedback(null);
  };

  const confirmDeleteProduct = async () => {
    if (!productToDelete) return;

    setIsDeleting(true);
    setDeleteFeedback(null);

    try {
      // 1. Call the backend API using DELETE method with correct product ID
      const response = await fetch(`/api/products/${productToDelete}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        // 2. Remove from frontend database (localStorage helper)
        DB.deleteProduct(productToDelete);

        // 3. Update frontend state immediately without requiring refresh
        onUpdateProducts();

        // 4. Show success message
        setDeleteFeedback({
          type: 'success',
          message: 'Product deleted successfully.'
        });

        // Close the confirmation state after a short delay
        setTimeout(() => {
          setProductToDelete(null);
          setDeleteFeedback(null);
        }, 1500);
      } else {
        throw new Error(data.error || 'Failed to delete product on the server.');
      }
    } catch (error: any) {
      console.error("Error deleting product:", error);
      setDeleteFeedback({
        type: 'error',
        message: `Deletion failed: ${error.message || 'Unknown error'}`
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // --- Gallery CRUD ---
  const handleAddGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryUrl || !newGalleryTitle) {
      alert('Please fill out all fields.');
      return;
    }
    const item: GalleryItem = {
      id: 'gal-' + Date.now(),
      title: newGalleryTitle,
      category: newGalleryCat,
      imageUrl: newGalleryUrl
    };
    DB.addGalleryItem(item);
    setNewGalleryTitle('');
    setNewGalleryUrl('');
    setShowGalleryModal(false);
    onUpdateGallery();
    alert('Photo added successfully!');
  };

  const handleDeleteGalleryItem = (id: string) => {
    setGalleryToDelete(id);
    setGalleryDeleteFeedback(null);
  };

  const confirmDeleteGalleryItem = async () => {
    if (!galleryToDelete) return;

    setIsDeletingGallery(true);
    setGalleryDeleteFeedback(null);

    try {
      // 1. Call the backend API using DELETE method with correct gallery item ID
      const response = await fetch(`/api/gallery/${galleryToDelete}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        // 2. Remove from frontend database (localStorage helper)
        DB.deleteGalleryItem(galleryToDelete);

        // 3. Update frontend state immediately without requiring refresh
        onUpdateGallery();

        // 4. Show success message
        setGalleryDeleteFeedback({
          type: 'success',
          message: 'Photo deleted successfully.'
        });

        // Close the confirmation state after a short delay
        setTimeout(() => {
          setGalleryToDelete(null);
          setGalleryDeleteFeedback(null);
        }, 1500);
      } else {
        throw new Error(data.error || 'Failed to delete photo on the server.');
      }
    } catch (error: any) {
      console.error("Error deleting photo:", error);
      setGalleryDeleteFeedback({
        type: 'error',
        message: `Deletion failed: ${error.message || 'Unknown error'}`
      });
    } finally {
      setIsDeletingGallery(false);
    }
  };

  // --- Projects CRUD ---
  const handleOpenAddProject = () => {
    setEditingProject({
      id: 'proj-' + Date.now(),
      title: '',
      location: '',
      clientName: '',
      projectType: 'Villa',
      completionDate: 'July 2026',
      beforeImageUrl: '',
      afterImageUrl: luxuryVillaUpvc,
      description: ''
    });
    setShowProjectModal(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    if (projects.some(p => p.id === editingProject.id)) {
      DB.updateProject(editingProject);
    } else {
      DB.addProject(editingProject);
    }
    setShowProjectModal(false);
    setEditingProject(null);
    onUpdateProjects();
    alert('Project details saved successfully!');
  };

  const handleDeleteProject = (id: string) => {
    setProjectToDelete(id);
    setProjectDeleteFeedback(null);
  };

  const confirmDeleteProject = async () => {
    if (!projectToDelete) return;

    setIsDeletingProject(true);
    setProjectDeleteFeedback(null);

    try {
      // 1. Call the backend API using DELETE method with correct project ID
      const response = await fetch(`/api/projects/${projectToDelete}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        // 2. Remove from frontend database (localStorage helper)
        DB.deleteProject(projectToDelete);

        // 3. Update frontend state immediately without requiring refresh
        onUpdateProjects();

        // 4. Show success message
        setProjectDeleteFeedback({
          type: 'success',
          message: 'Project deleted successfully.'
        });

        // Close the confirmation state after a short delay
        setTimeout(() => {
          setProjectToDelete(null);
          setProjectDeleteFeedback(null);
        }, 1500);
      } else {
        throw new Error(data.error || 'Failed to delete project on the server.');
      }
    } catch (error: any) {
      console.error("Error deleting project:", error);
      setProjectDeleteFeedback({
        type: 'error',
        message: `Deletion failed: ${error.message || 'Unknown error'}`
      });
    } finally {
      setIsDeletingProject(false);
    }
  };

  // --- Testimonial Actions ---
  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Are you sure you want to delete this customer review?')) {
      DB.deleteTestimonial(id);
      onUpdateTestimonials();
    }
  };

  // --- Enquiries Actions ---
  const handleUpdateEnquiryStatus = (id: string, status: Enquiry['status']) => {
    DB.updateEnquiryStatus(id, status);
    onUpdateEnquiries();
  };

  const handleDeleteEnquiry = (id: string) => {
    setEnquiryToDelete(id);
    setEnquiryDeleteFeedback(null);
  };

  const confirmDeleteEnquiry = async () => {
    if (!enquiryToDelete) return;

    setIsDeletingEnquiry(true);
    setEnquiryDeleteFeedback(null);

    try {
      // 1. Call the backend API using DELETE method with correct enquiry ID
      const response = await fetch(`/api/enquiries/${enquiryToDelete}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        // 2. Remove from frontend database (localStorage helper)
        DB.deleteEnquiry(enquiryToDelete);

        // 3. Update frontend state immediately without requiring refresh
        onUpdateEnquiries();

        // 4. Show success message
        setEnquiryDeleteFeedback({
          type: 'success',
          message: 'Enquiry record deleted successfully.'
        });

        // Close the confirmation state after a short delay
        setTimeout(() => {
          setEnquiryToDelete(null);
          setEnquiryDeleteFeedback(null);
        }, 1500);
      } else {
        throw new Error(data.error || 'Failed to delete enquiry on the server.');
      }
    } catch (error: any) {
      console.error("Error deleting enquiry:", error);
      setEnquiryDeleteFeedback({
        type: 'error',
        message: `Deletion failed: ${error.message || 'Unknown error'}`
      });
    } finally {
      setIsDeletingEnquiry(false);
    }
  };

  // --- Quote Requests Actions ---
  const handleUpdateQuoteStatus = (id: string, status: QuoteRequest['status']) => {
    DB.updateQuoteRequestStatus(id, status);
    onUpdateQuotes();
  };

  const handleDeleteQuoteRequest = (id: string) => {
    setQuoteToDelete(id);
    setQuoteDeleteFeedback(null);
  };

  const confirmDeleteQuoteRequest = async () => {
    if (!quoteToDelete) return;

    setIsDeletingQuote(true);
    setQuoteDeleteFeedback(null);

    try {
      // 1. Call the backend API using DELETE method with correct quote ID
      const response = await fetch(`/api/quotes/${quoteToDelete}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        // 2. Remove from frontend database (localStorage helper)
        DB.deleteQuoteRequest(quoteToDelete);

        // 3. Update frontend state immediately without requiring refresh
        onUpdateQuotes();

        // 4. Show success message
        setQuoteDeleteFeedback({
          type: 'success',
          message: 'Technical quote request deleted successfully.'
        });

        // Close the confirmation state after a short delay
        setTimeout(() => {
          setQuoteToDelete(null);
          setQuoteDeleteFeedback(null);
        }, 1500);
      } else {
        throw new Error(data.error || 'Failed to delete quote request on the server.');
      }
    } catch (error: any) {
      console.error("Error deleting quote request:", error);
      setQuoteDeleteFeedback({
        type: 'error',
        message: `Deletion failed: ${error.message || 'Unknown error'}`
      });
    } finally {
      setIsDeletingQuote(false);
    }
  };

  // --- Settings CRUD ---
  const handleSaveSettingsForm = (e: React.FormEvent) => {
    e.preventDefault();
    DB.saveSettings(settingsForm);
    onUpdateSettings();
    alert('Corporate settings updated successfully!');
  };

  // --- Backup & Restore Actions ---
  const handleExportBackup = () => {
    const backupUrl = DB.backup();
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', backupUrl);
    downloadAnchor.setAttribute('download', `LA_PRO_DB_BACKUP_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleHardReset = () => {
    if (confirm('WARNING: This will delete ALL customized additions, enquiries, and quote requests, restoring the website database to its default factory seed data. Continue?')) {
      DB.restore();
      onUpdateProducts();
      onUpdateGallery();
      onUpdateProjects();
      onUpdateTestimonials();
      onUpdateEnquiries();
      onUpdateQuotes();
      onUpdateSettings();
      alert('Mock database fully restored to original seeds successfully!');
    }
  };

  // --- Login Screen ---
  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 flex flex-col items-center animate-fade-in" id="admin-login-container">
        <div className="glass-panel w-full p-8 rounded-3xl border border-slate-200 shadow-xl flex flex-col gap-6">
          <div className="flex flex-col items-center text-center gap-4">
            <BrandLogo showTagline={true} light={false} className="scale-105" />
            <div className="flex flex-col gap-1 mt-1 border-t border-slate-100 pt-3 w-full">
              <span className="font-sans text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded-full w-fit mx-auto">
                Admin Secure Portal Access
              </span>
            </div>
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-xs text-red-600 font-sans">
              <ShieldAlert className="w-4 h-4 text-red-500 shrink-0" /> {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4 font-sans text-xs">
            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Email Address</label>
              <input
                type="email"
                placeholder="admin@lapro.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-slate-700"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Password</label>
              <input
                type="password"
                placeholder="Enter password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-slate-700"
              />
            </div>

            <button
              type="submit"
              className="py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg mt-2 flex items-center justify-center gap-1.5"
            >
              Secure Access <CheckCircle2 className="w-4 h-4 text-blue-200" />
            </button>
          </form>

          <div className="border-t border-slate-200/50 pt-4 text-center">
            <span className="font-sans text-[10px] text-slate-400">
              Demo bypass: <strong className="text-slate-600">admin@lapro.com</strong> / <strong className="text-slate-600">admin123</strong>
            </span>
          </div>
        </div>
      </div>
    );
  }

  // --- Main Admin Panel ---
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-8 animate-fade-in" id="admin-dashboard-container">
      {/* Sidebar navigation */}
      <aside className="lg:w-64 shrink-0 flex flex-col gap-6 print:hidden" id="admin-sidebar">
        <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-4">
          <BrandLogo showTagline={false} light={true} className="scale-95 origin-left" />
          <div className="flex items-center gap-2 mt-1">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-lg flex items-center justify-center font-display font-black text-[10px]">
              SG
            </div>
            <div>
              <span className="font-sans text-[8px] font-bold text-slate-500 uppercase tracking-widest block leading-none">Portal Access</span>
              <h2 className="font-display font-extrabold text-slate-200 text-xs mt-0.5 leading-none">Srinivas G.</h2>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex flex-col gap-1 font-sans text-xs">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer ${
              activeTab === 'dashboard' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> Dashboard Overview
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer ${
              activeTab === 'products' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" /> Manage Products
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer ${
              activeTab === 'gallery' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <Image className="w-4 h-4" /> Manage Gallery
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer ${
              activeTab === 'projects' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <FolderOpen className="w-4 h-4" /> Manage Projects
          </button>
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer ${
              activeTab === 'testimonials' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <Star className="w-4 h-4" /> Testimonials
          </button>
          <button
            onClick={() => setActiveTab('enquiries')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer relative ${
              activeTab === 'enquiries' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <Mail className="w-4 h-4" /> Contact Enquiries
            {enquiries.filter(e => e.status === 'pending').length > 0 && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-rose-500 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                {enquiries.filter(e => e.status === 'pending').length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('quotes')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer relative ${
              activeTab === 'quotes' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <Scale className="w-4 h-4" /> Technical Quotes
            {quotes.filter(q => q.status === 'pending').length > 0 && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                {quotes.filter(q => q.status === 'pending').length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left p-3 rounded-xl flex items-center gap-2.5 font-bold transition-all cursor-pointer ${
              activeTab === 'settings' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                : 'hover:bg-slate-800/55 text-slate-400 hover:text-slate-100'
            }`}
          >
            <Settings className="w-4 h-4" /> Contact Settings
          </button>
        </nav>

        {/* Log Out */}
        <button
          onClick={handleLogout}
          className="w-full mt-auto p-3 text-left hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 hover:text-rose-400 text-slate-400 font-sans text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> End Session
        </button>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 bg-slate-900/40 border border-slate-800/80 backdrop-blur-md rounded-3xl p-6" id="admin-main-panel">
        {/* --- Tab 1: Dashboard Overview --- */}
        {activeTab === 'dashboard' && (
          <div className="flex flex-col gap-6 animate-fade-in" id="tab-dashboard">
            <h2 className="font-display text-xl font-bold text-slate-100 flex items-center gap-1.5">
              <LayoutDashboard className="w-5 h-5 text-blue-500" /> Operational Metrics Overview
            </h2>

            {/* Metric Tiles */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Products Listed Tile */}
              <div className="bg-gradient-to-br from-blue-900/40 via-slate-900/60 to-indigo-950/40 p-5 rounded-2xl border border-blue-500/30 shadow-lg flex flex-col justify-between gap-3 relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
                <div className="absolute right-3 top-3 w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <Layers className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-blue-300 font-bold uppercase tracking-wider">Products Listed</span>
                  <span className="font-display text-3xl font-black text-white mt-1">{products.length}</span>
                </div>
                <div className="text-[10px] text-blue-400 font-medium border-t border-blue-500/15 pt-2">
                  Active catalog items
                </div>
              </div>

              {/* Gallery Media Tile */}
              <div className="bg-gradient-to-br from-blue-900/40 via-slate-900/60 to-sky-950/40 p-5 rounded-2xl border border-blue-500/30 shadow-lg flex flex-col justify-between gap-3 relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
                <div className="absolute right-3 top-3 w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <Image className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-blue-300 font-bold uppercase tracking-wider">Gallery Media</span>
                  <span className="font-display text-3xl font-black text-white mt-1">{gallery.length}</span>
                </div>
                <div className="text-[10px] text-blue-400 font-medium border-t border-blue-500/15 pt-2">
                  Visual assets & photos
                </div>
              </div>

              {/* Aperture Quotes Tile */}
              <div className="bg-gradient-to-br from-sky-900/40 via-slate-900/60 to-blue-950/40 p-5 rounded-2xl border border-sky-500/30 shadow-lg flex flex-col justify-between gap-3 relative overflow-hidden group hover:border-sky-500/50 transition-all duration-300">
                <div className="absolute right-3 top-3 w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
                  <Scale className="w-4 h-4 text-sky-400" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-sky-300 font-bold uppercase tracking-wider">Aperture Quotes</span>
                  <span className="font-display text-3xl font-black text-sky-400 mt-1">{quotes.length}</span>
                </div>
                <div className="text-[10px] text-sky-400 font-medium border-t border-sky-500/15 pt-2">
                  Requested measurements
                </div>
              </div>

              {/* Web Enquiries Tile */}
              <div className="bg-gradient-to-br from-blue-900/40 via-slate-900/60 to-indigo-950/40 p-5 rounded-2xl border border-blue-500/30 shadow-lg flex flex-col justify-between gap-3 relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
                <div className="absolute right-3 top-3 w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] text-blue-300 font-bold uppercase tracking-wider">Web Enquiries</span>
                  <span className="font-display text-3xl font-black text-white mt-1">{enquiries.length}</span>
                </div>
                <div className="text-[10px] text-blue-400 font-medium border-t border-blue-500/15 pt-2">
                  Customer submissions
                </div>
              </div>
            </div>

            {/* Recent Enquiries Preview */}
            <div className="bg-slate-900/45 p-6 rounded-2xl border border-slate-800 shadow-md flex flex-col gap-4">
              <h3 className="font-display font-extrabold text-slate-100 text-sm tracking-wide">Latest System Enquiries</h3>
              <div className="flex flex-col gap-3 font-sans text-xs">
                {enquiries.slice(0, 3).map((e) => (
                  <div key={e.id} className="p-3 bg-slate-950/40 border border-slate-800/60 rounded-xl flex items-center justify-between gap-4 hover:bg-slate-900/40 transition-all">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <strong className="text-white font-bold">{e.name}</strong>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                          e.status === 'pending' 
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                            : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        }`}>
                          {e.status}
                        </span>
                      </div>
                      <p className="text-slate-400 line-clamp-1">{e.message}</p>
                    </div>
                    <button onClick={() => setActiveTab('enquiries')} className="text-[10px] text-blue-400 font-bold hover:text-blue-300 hover:underline shrink-0 cursor-pointer">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- Tab 2: Products Management --- */}
        {activeTab === 'products' && (
          <div className="flex flex-col gap-6 animate-fade-in" id="tab-products">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="font-display text-xl font-bold text-slate-100 flex items-center gap-1.5">
                <Layers className="w-5 h-5 text-blue-400" /> Catalog Registry ({products.length})
              </h2>
              <button
                onClick={handleOpenAddProduct}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-95"
              >
                <Plus className="w-4 h-4" /> Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 font-sans text-xs" id="admin-products-list">
              {products.map((p) => (
                <div key={p.id} className="p-4 bg-slate-950/40 border border-slate-800/60 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt={p.name} className="w-12 h-12 object-cover rounded-xl" />
                    <div>
                      <h4 className="font-display font-extrabold text-slate-100 text-sm leading-snug">{p.name}</h4>
                      <span className="text-[10px] text-slate-400 font-medium">Category: <strong className="text-slate-300">{p.category}</strong></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => { setEditingProduct(p); setShowProductModal(true); }}
                      className="p-2 bg-slate-900 hover:bg-blue-950/40 hover:text-blue-400 text-slate-400 border border-slate-800 rounded-xl transition-all cursor-pointer"
                      title="Edit Product"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-2 bg-slate-900 hover:bg-red-950/40 hover:text-red-400 text-slate-400 border border-slate-800 rounded-xl transition-all cursor-pointer"
                      title="Delete Product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- Tab 3: Gallery Management --- */}
        {activeTab === 'gallery' && (
          <div className="flex flex-col gap-6 animate-fade-in" id="tab-gallery">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="font-display text-xl font-bold text-slate-100 flex items-center gap-1.5">
                <Image className="w-5 h-5 text-blue-400" /> Gallery Management ({gallery.length})
              </h2>
              <button
                onClick={() => setShowGalleryModal(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-95"
              >
                <Plus className="w-4 h-4" /> Add Photo
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="admin-gallery-grid">
              {gallery.map((item) => (
                <div key={item.id} className="bg-slate-950/40 rounded-2xl overflow-hidden border border-slate-800/60 shadow-lg flex flex-col justify-between p-3 relative">
                  <img src={item.imageUrl} alt={item.title} className="aspect-video w-full object-cover rounded-xl" />
                  <div className="mt-3 flex flex-col gap-1 font-sans text-xs">
                    <span className="text-[10px] text-blue-400 font-bold uppercase">{item.category}</span>
                    <h4 className="font-display font-bold text-slate-100 leading-tight truncate">{item.title}</h4>
                  </div>
                  <button
                    onClick={() => handleDeleteGalleryItem(item.id)}
                    className="absolute top-5 right-5 p-2 bg-black/60 hover:bg-red-600 text-white rounded-full transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- Tab 4: Projects Management --- */}
        {activeTab === 'projects' && (
          <div className="flex flex-col gap-6 animate-fade-in" id="tab-projects">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="font-display text-xl font-bold text-slate-100 flex items-center gap-1.5">
                <FolderOpen className="w-5 h-5 text-blue-400" /> Projects Portfolio ({projects.length})
              </h2>
              <button
                onClick={handleOpenAddProject}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-95"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 font-sans text-xs">
              {projects.map((proj) => (
                <div key={proj.id} className="p-4 bg-slate-950/40 border border-slate-800/60 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                  <div className="flex items-center gap-3">
                    <img src={proj.afterImageUrl} alt={proj.title} className="w-12 h-12 object-cover rounded-xl" />
                    <div>
                      <h4 className="font-display font-extrabold text-slate-100 text-sm leading-snug">{proj.title}</h4>
                      <span className="text-[10px] text-slate-400">Location: <strong className="text-slate-300">{proj.location}</strong></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => { setEditingProject(proj); setShowProjectModal(true); }}
                      className="p-2 bg-slate-900 hover:bg-blue-950/40 hover:text-blue-400 text-slate-400 border border-slate-800 rounded-xl transition-all"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-2 bg-slate-900 hover:bg-red-950/40 hover:text-red-400 text-slate-400 border border-slate-800 rounded-xl transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- Tab 5: Testimonials --- */}
        {activeTab === 'testimonials' && (
          <div className="flex flex-col gap-6 animate-fade-in" id="tab-testimonials">
            <h2 className="font-display text-xl font-bold text-slate-100 border-b border-slate-800 pb-3">
              Customer Testimonial Reviews ({testimonials.length})
            </h2>

            <div className="grid grid-cols-1 gap-3 font-sans text-xs">
              {testimonials.map((test) => (
                <div key={test.id} className="p-4 bg-slate-950/40 border border-slate-800/60 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                  <div className="flex items-start gap-3">
                    <img src={test.avatarUrl} alt={test.name} className="w-10 h-10 object-cover rounded-full shrink-0" />
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-slate-100 font-bold">{test.name}</strong>
                        <span className="text-slate-400">({test.location})</span>
                      </div>
                      <p className="text-slate-300 line-clamp-2 mt-1">"{test.comment}"</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteTestimonial(test.id)}
                    className="p-2 hover:bg-red-950/30 hover:text-red-400 text-slate-400 rounded-xl transition-all cursor-pointer self-end sm:self-auto"
                    title="Delete Review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- Tab 6: Contact Enquiries --- */}
        {activeTab === 'enquiries' && (
          <div className="flex flex-col gap-6 animate-fade-in" id="tab-enquiries">
            <h2 className="font-display text-xl font-bold text-slate-100 border-b border-slate-800 pb-3">
              Contact Form Inquiries ({enquiries.length})
            </h2>

            <div className="flex flex-col gap-4 font-sans text-xs">
              {enquiries.length === 0 ? (
                <p className="text-slate-400 text-center py-12">No web enquiries available yet.</p>
              ) : (
                enquiries.map((e) => (
                  <div key={e.id} className="bg-slate-950/40 border border-slate-800/60 p-5 rounded-2xl shadow-lg flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4 flex-wrap border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-950/55 text-blue-400 rounded-full flex items-center justify-center font-bold">
                          {e.name[0]}
                        </div>
                        <div>
                          <h4 className="font-display font-extrabold text-slate-100 text-sm leading-none">{e.name}</h4>
                          <span className="text-[10px] text-slate-400 font-medium mt-1 block">Submitted: {new Date(e.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleUpdateEnquiryStatus(e.id, 'responded')}
                          className={`px-2.5 py-1 rounded-lg font-bold text-[10px] cursor-pointer transition-colors ${
                            e.status === 'responded' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                          }`}
                        >
                          Responded
                        </button>
                        <button
                          onClick={() => handleUpdateEnquiryStatus(e.id, 'archived')}
                          className={`px-2.5 py-1 rounded-lg font-bold text-[10px] cursor-pointer transition-colors ${
                            e.status === 'archived' ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                          }`}
                        >
                          Archive
                        </button>
                        <button
                          onClick={() => handleDeleteEnquiry(e.id)}
                          className="p-1.5 hover:bg-red-950/30 hover:text-red-400 text-slate-400 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-red-900/20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
                      <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-500" /> Phone: <strong className="text-slate-100">{e.phone}</strong></div>
                      <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-500" /> Email: <strong className="text-slate-100">{e.email}</strong></div>
                    </div>

                    <div className="text-slate-200 leading-relaxed pl-1">
                      {e.message}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* --- Tab 7: Technical Quotes --- */}
        {activeTab === 'quotes' && (
          <div className="flex flex-col gap-6 animate-fade-in" id="tab-quotes">
            <h2 className="font-display text-xl font-bold text-slate-100 border-b border-slate-800 pb-3">
              Technical uPVC Aperture Quotes ({quotes.length})
            </h2>

            <div className="flex flex-col gap-6 font-sans text-xs">
              {quotes.length === 0 ? (
                <p className="text-slate-400 text-center py-12">No quote requests available.</p>
              ) : (
                quotes.map((q) => (
                  <div key={q.id} className="bg-slate-950/40 border border-slate-800/60 p-6 rounded-2xl shadow-lg flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4 flex-wrap border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-display font-extrabold text-slate-100 text-sm leading-none">{q.name}</h4>
                          <span className="text-[10px] font-bold uppercase bg-blue-950/50 text-blue-400 border border-blue-900/40 px-2 py-0.5 rounded">
                            {q.product}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium block mt-1">Sash request on {new Date(q.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleUpdateQuoteStatus(q.id, 'contacted')}
                          className={`px-2.5 py-1 rounded-lg font-bold text-[10px] cursor-pointer transition-all ${
                            q.status === 'contacted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                          }`}
                        >
                          Contacted
                        </button>
                        <button
                          onClick={() => handleUpdateQuoteStatus(q.id, 'completed')}
                          className={`px-2.5 py-1 rounded-lg font-bold text-[10px] cursor-pointer transition-all ${
                            q.status === 'completed' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                          }`}
                        >
                          Completed
                        </button>
                        <button
                          onClick={() => handleDeleteQuoteRequest(q.id)}
                          className="p-1.5 hover:bg-red-950/30 hover:text-red-400 text-slate-400 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-red-900/20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Dimensions & contacts block */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl text-slate-300">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">Phone</span>
                        <strong className="text-slate-100">{q.phone}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">Email</span>
                        <strong className="text-slate-100 truncate block">{q.email}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">Aperture Size (Width x Height)</span>
                        <strong className="text-slate-100 block">
                          Width: {q.width} mm
                          <br />
                          Height: {q.height} mm
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">Quantity</span>
                        <strong className="text-slate-100">{q.quantity} sashes</strong>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] text-slate-400 block uppercase">Installation Address</span>
                      <p className="text-slate-200 font-medium">{q.address}</p>
                    </div>

                    {q.message && (
                      <div className="flex flex-col gap-1 border-t border-slate-800/60 pt-3">
                        <span className="text-[10px] text-slate-400 block uppercase">Customer Note</span>
                        <p className="text-slate-300 italic leading-relaxed">"{q.message}"</p>
                      </div>
                    )}

                    {q.drawingUrl && (
                      <div className="flex flex-col gap-2 border-t border-slate-800/60 pt-3">
                        <span className="text-[10px] text-slate-400 block uppercase">Sketch drawing Attachment</span>
                        <img src={q.drawingUrl} alt="Customer sketch plan" className="max-w-xs aspect-video object-cover border border-slate-800 rounded-xl shadow-sm" />
                      </div>
                    )}

                    {/* Billing and Order Details */}
                    {(() => {
                      const invoice = calculateQuoteInvoice(q.product, q.width, q.height, q.quantity);
                      return (
                        <div className="flex flex-col gap-3 border-t border-slate-800/60 pt-3">
                          <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider block">
                            Estimated Bill & Order Pricing Details
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-950/40 border border-slate-800/60 rounded-xl font-sans text-xs">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] text-slate-400 uppercase">Product Configuration</span>
                              <div className="flex flex-col text-slate-300 font-semibold">
                                <span className="font-semibold text-slate-100">{q.product}</span>
                                <span className="text-[11px] text-slate-400 mt-0.5">
                                  {invoice.isFlatRate ? 'Flat-rate piece pricing' : `${invoice.sft} Sq. Ft. per unit`}
                                </span>
                                <span className="text-[11px] text-slate-400">
                                  Dimensions: {q.width} mm (Width) x {q.height} mm (Height)
                                </span>
                                <span className="text-[11px] text-slate-400">
                                  Quantity: {q.quantity} unit(s)
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-col gap-1 sm:border-l sm:border-slate-800/60 sm:pl-4">
                              <span className="text-[10px] text-slate-400 uppercase">Line-Item Cost Breakdown</span>
                              <div className="flex flex-col text-slate-300 text-[11px] gap-0.5">
                                <div className="flex justify-between">
                                  <span>Material Cost ({invoice.isFlatRate ? `₹${invoice.baseRate}/pc` : `₹${invoice.baseRate}/sft`}):</span>
                                  <span className="font-semibold text-slate-200">₹{invoice.materialCost.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Hardware Sets Cost:</span>
                                  <span className="font-semibold text-slate-200">₹{invoice.hardwareCost.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Installation Service:</span>
                                  <span className="font-semibold text-slate-200">₹{invoice.installationCost.toLocaleString('en-IN')}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col gap-1 sm:border-l sm:border-slate-800/60 sm:pl-4 justify-between">
                              <div>
                                <span className="text-[10px] text-slate-400 uppercase">Estimated Grand Total</span>
                                <div className="text-base font-extrabold text-blue-400 mt-1">
                                  ₹{invoice.total.toLocaleString('en-IN')}
                                </div>
                              </div>
                              <span className="text-[9px] text-slate-500 font-semibold italic mt-1">₹0 GST Applied (0%)</span>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* --- Tab 8: Contact Settings --- */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettingsForm} className="flex flex-col gap-6 animate-fade-in" id="tab-settings">
            <h2 className="font-display text-xl font-bold text-slate-100 border-b border-slate-800 pb-3">
              Corporate Contacts Settings & Business Hours
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 font-bold">Company Brand Name</label>
                <input
                  type="text"
                  value={settingsForm.companyName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                  className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none text-slate-100 font-bold placeholder-slate-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 font-bold">Brand Tagline</label>
                <input
                  type="text"
                  value={settingsForm.tagline}
                  onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                  className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none text-slate-100 font-semibold placeholder-slate-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 font-bold">Inbound Phone Number</label>
                <input
                  type="text"
                  value={settingsForm.phone}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none text-slate-100 font-semibold placeholder-slate-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 font-bold">WhatsApp Hotline Number</label>
                <input
                  type="text"
                  value={settingsForm.whatsappNumber}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                  className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none text-slate-100 font-semibold placeholder-slate-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 font-bold">Inbound Corporate Email</label>
                <input
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none text-slate-100 font-semibold placeholder-slate-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-300 font-bold">Business Operational Hours</label>
                <input
                  type="text"
                  value={settingsForm.hours}
                  onChange={(e) => setSettingsForm({ ...settingsForm, hours: e.target.value })}
                  className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none text-slate-100 font-semibold placeholder-slate-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 font-sans text-xs">
              <label className="text-slate-300 font-bold">Full Address (As featured in Business Card)</label>
              <textarea
                rows={3}
                value={settingsForm.address}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none resize-none text-slate-100 font-semibold placeholder-slate-500"
              />
            </div>

            <div className="flex flex-col gap-1 font-sans text-xs">
              <label className="text-slate-300 font-bold">Google Maps Share Link (Direct Redirect URL)</label>
              <input
                type="url"
                value={settingsForm.googleMapUrl || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, googleMapUrl: e.target.value })}
                placeholder="e.g. https://maps.app.goo.gl/..."
                className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl outline-none text-slate-100 font-semibold placeholder-slate-500"
              />
            </div>

            <button
              type="submit"
              className="py-3 bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl transition-all w-fit px-8 cursor-pointer shadow-lg active:scale-95"
            >
              Save Brand Settings
            </button>
          </form>
        )}
      </main>

      {/* --- Dialog Modals --- */}

      {/* Product Add/Edit Modal */}
      {showProductModal && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <form onSubmit={handleSaveProduct} className="bg-white w-full max-w-2xl rounded-3xl p-8 overflow-y-auto max-h-[85vh] shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base">
                {products.some(p => p.id === editingProduct.id) ? 'Edit Product Details' : 'Add New Product to Catalog'}
              </h3>
              <button type="button" onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Product Name</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Category</label>
                <select
                  value={editingProduct.category}
                  onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                >
                  <option value="Sliding Windows">Sliding Windows</option>
                  <option value="Casement Windows">Casement Windows</option>
                  <option value="Sliding Doors">Sliding Doors</option>
                  <option value="French Doors">French Doors</option>
                  <option value="Bathroom Ventilators">Bathroom Ventilators</option>
                  <option value="Villa Windows">Villa Windows</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Description</label>
              <textarea
                rows={3}
                value={editingProduct.description}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                required
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl">
              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-semibold">Wall Thickness</label>
                <input
                  type="text"
                  value={editingProduct.specifications.thickness}
                  onChange={(e) => setEditingProduct({
                    ...editingProduct,
                    specifications: { ...editingProduct.specifications, thickness: e.target.value }
                  })}
                  className="p-2 bg-white border border-slate-200 rounded"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-semibold">Glazing Glass system</label>
                <input
                  type="text"
                  value={editingProduct.specifications.glazing || ''}
                  onChange={(e) => setEditingProduct({
                    ...editingProduct,
                    specifications: { ...editingProduct.specifications, glazing: e.target.value }
                  })}
                  className="p-2 bg-white border border-slate-200 rounded"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Warranty Policy</label>
              <input
                type="text"
                value={editingProduct.warranty}
                onChange={(e) => setEditingProduct({ ...editingProduct, warranty: e.target.value })}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
              />
            </div>

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="px-5 py-2.5 border border-slate-200 text-slate-500 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow shadow-blue-500/10"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Product Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" id="delete-confirmation-modal">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" /> Confirm Deletion
              </h3>
              <button 
                type="button" 
                onClick={() => { if (!isDeleting) setProductToDelete(null); }} 
                className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
                disabled={isDeleting}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 py-2">
              <p className="text-slate-600 text-sm font-medium">
                Are you sure you want to delete this product?
              </p>
              {products.find(p => p.id === productToDelete) && (
                <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200/60 rounded-2xl">
                  <img 
                    src={products.find(p => p.id === productToDelete)?.images[0]} 
                    alt="Product" 
                    className="w-12 h-12 object-cover rounded-xl" 
                  />
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-xs">
                      {products.find(p => p.id === productToDelete)?.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Category: {products.find(p => p.id === productToDelete)?.category}
                    </span>
                  </div>
                </div>
              )}
              <p className="text-slate-400 text-[10px] italic">
                This action is permanent and will remove the product from the catalog immediately.
              </p>
            </div>

            {deleteFeedback && (
              <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                deleteFeedback.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}>
                {deleteFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="flex flex-col gap-0.5 font-sans">
                  <span className="font-bold text-xs">
                    {deleteFeedback.type === 'success' ? 'Success' : 'Error'}
                  </span>
                  <span className="text-[11px] opacity-90">{deleteFeedback.message}</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="px-5 py-2.5 border border-slate-200 text-slate-500 rounded-xl font-bold cursor-pointer hover:bg-slate-50 disabled:opacity-50 transition-all"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteProduct}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-500/10 cursor-pointer disabled:opacity-50 flex items-center gap-1.5 transition-all"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Delete Confirmation Modal */}
      {galleryToDelete && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" id="gallery-delete-confirmation-modal">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" /> Confirm Photo Deletion
              </h3>
              <button 
                type="button" 
                onClick={() => { if (!isDeletingGallery) setGalleryToDelete(null); }} 
                className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
                disabled={isDeletingGallery}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 py-2">
              <p className="text-slate-600 text-sm font-medium">
                Are you sure you want to delete this photo from the gallery?
              </p>
              {gallery.find(item => item.id === galleryToDelete) && (
                <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200/60 rounded-2xl">
                  <img 
                    src={gallery.find(item => item.id === galleryToDelete)?.imageUrl} 
                    alt="Gallery item" 
                    className="w-16 h-12 object-cover rounded-xl" 
                  />
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-xs truncate max-w-[200px]">
                      {gallery.find(item => item.id === galleryToDelete)?.title}
                    </h4>
                    <span className="text-[10px] text-blue-600 font-bold uppercase mt-0.5 block">
                      Category: {gallery.find(item => item.id === galleryToDelete)?.category}
                    </span>
                  </div>
                </div>
              )}
              <p className="text-slate-400 text-[10px] italic">
                This action is permanent and will remove this photo from the factory and projects gallery immediately.
              </p>
            </div>

            {galleryDeleteFeedback && (
              <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                galleryDeleteFeedback.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}>
                {galleryDeleteFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="flex flex-col gap-0.5 font-sans">
                  <span className="font-bold text-xs">
                    {galleryDeleteFeedback.type === 'success' ? 'Success' : 'Error'}
                  </span>
                  <span className="text-[11px] opacity-90">{galleryDeleteFeedback.message}</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setGalleryToDelete(null)}
                className="px-5 py-2.5 border border-slate-200 text-slate-500 rounded-xl font-bold cursor-pointer hover:bg-slate-50 disabled:opacity-50 transition-all"
                disabled={isDeletingGallery}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteGalleryItem}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-500/10 cursor-pointer disabled:opacity-50 flex items-center gap-1.5 transition-all"
                disabled={isDeletingGallery}
              >
                {isDeletingGallery ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project Delete Confirmation Modal */}
      {projectToDelete && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" id="project-delete-confirmation-modal">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" /> Confirm Project Deletion
              </h3>
              <button 
                type="button" 
                onClick={() => { if (!isDeletingProject) setProjectToDelete(null); }} 
                className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
                disabled={isDeletingProject}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 py-2">
              <p className="text-slate-600 text-sm font-medium">
                Are you sure you want to delete this project record?
              </p>
              {projects.find(p => p.id === projectToDelete) && (
                <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200/60 rounded-2xl">
                  <img 
                    src={projects.find(p => p.id === projectToDelete)?.afterImageUrl} 
                    alt="Project" 
                    className="w-16 h-12 object-cover rounded-xl" 
                  />
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-xs truncate max-w-[200px]">
                      {projects.find(p => p.id === projectToDelete)?.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Type: {projects.find(p => p.id === projectToDelete)?.projectType} • {projects.find(p => p.id === projectToDelete)?.location}
                    </span>
                  </div>
                </div>
              )}
              <p className="text-slate-400 text-[10px] italic">
                This action is permanent and will remove the project from the showcase immediately.
              </p>
            </div>

            {projectDeleteFeedback && (
              <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                projectDeleteFeedback.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}>
                {projectDeleteFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="flex flex-col gap-0.5 font-sans">
                  <span className="font-bold text-xs">
                    {projectDeleteFeedback.type === 'success' ? 'Success' : 'Error'}
                  </span>
                  <span className="text-[11px] opacity-90">{projectDeleteFeedback.message}</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
                className="px-5 py-2.5 border border-slate-200 text-slate-500 rounded-xl font-bold cursor-pointer hover:bg-slate-50 disabled:opacity-50 transition-all"
                disabled={isDeletingProject}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteProject}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-500/10 cursor-pointer disabled:opacity-50 flex items-center gap-1.5 transition-all"
                disabled={isDeletingProject}
              >
                {isDeletingProject ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enquiry Delete Confirmation Modal */}
      {enquiryToDelete && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" id="enquiry-delete-confirmation-modal">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" /> Confirm Enquiry Deletion
              </h3>
              <button 
                type="button" 
                onClick={() => { if (!isDeletingEnquiry) setEnquiryToDelete(null); }} 
                className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
                disabled={isDeletingEnquiry}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 py-2">
              <p className="text-slate-600 text-sm font-medium">
                Are you sure you want to delete this enquiry record?
              </p>
              {enquiries.find(e => e.id === enquiryToDelete) && (
                <div className="flex flex-col gap-2 p-3 bg-slate-50 border border-slate-200/60 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-slate-900 text-xs">
                      {enquiries.find(e => e.id === enquiryToDelete)?.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {enquiries.find(e => e.id === enquiryToDelete)?.createdAt}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] line-clamp-2">
                    {enquiries.find(e => e.id === enquiryToDelete)?.message}
                  </p>
                </div>
              )}
              <p className="text-slate-400 text-[10px] italic">
                This action is permanent and will remove the enquiry from the admin logs.
              </p>
            </div>

            {enquiryDeleteFeedback && (
              <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                enquiryDeleteFeedback.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}>
                {enquiryDeleteFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="flex flex-col gap-0.5 font-sans">
                  <span className="font-bold text-xs">
                    {enquiryDeleteFeedback.type === 'success' ? 'Success' : 'Error'}
                  </span>
                  <span className="text-[11px] opacity-90">{enquiryDeleteFeedback.message}</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setEnquiryToDelete(null)}
                className="px-5 py-2.5 border border-slate-200 text-slate-500 rounded-xl font-bold cursor-pointer hover:bg-slate-50 disabled:opacity-50 transition-all"
                disabled={isDeletingEnquiry}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteEnquiry}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-500/10 cursor-pointer disabled:opacity-50 flex items-center gap-1.5 transition-all"
                disabled={isDeletingEnquiry}
              >
                {isDeletingEnquiry ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quote Request Delete Confirmation Modal */}
      {quoteToDelete && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" id="quote-delete-confirmation-modal">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" /> Confirm Quote Deletion
              </h3>
              <button 
                type="button" 
                onClick={() => { if (!isDeletingQuote) setQuoteToDelete(null); }} 
                className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
                disabled={isDeletingQuote}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 py-2">
              <p className="text-slate-600 text-sm font-medium">
                Are you sure you want to delete this technical quote request?
              </p>
              {quotes.find(q => q.id === quoteToDelete) && (
                <div className="flex flex-col gap-2 p-3 bg-slate-50 border border-slate-200/60 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-slate-900 text-xs">
                      {quotes.find(q => q.id === quoteToDelete)?.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {quotes.find(q => q.id === quoteToDelete)?.createdAt}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500">
                    <strong className="text-slate-700">Product:</strong> {quotes.find(q => q.id === quoteToDelete)?.product}
                    <br />
                    <strong className="text-slate-700">Dimensions:</strong> {quotes.find(q => q.id === quoteToDelete)?.width}W x {quotes.find(q => q.id === quoteToDelete)?.height}H (Qty: {quotes.find(q => q.id === quoteToDelete)?.quantity})
                  </div>
                </div>
              )}
              <p className="text-slate-400 text-[10px] italic">
                This action is permanent and will remove the quote request from the database immediately.
              </p>
            </div>

            {quoteDeleteFeedback && (
              <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                quoteDeleteFeedback.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}>
                {quoteDeleteFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="flex flex-col gap-0.5 font-sans">
                  <span className="font-bold text-xs">
                    {quoteDeleteFeedback.type === 'success' ? 'Success' : 'Error'}
                  </span>
                  <span className="text-[11px] opacity-90">{quoteDeleteFeedback.message}</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setQuoteToDelete(null)}
                className="px-5 py-2.5 border border-slate-200 text-slate-500 rounded-xl font-bold cursor-pointer hover:bg-slate-50 disabled:opacity-50 transition-all"
                disabled={isDeletingQuote}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteQuoteRequest}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-500/10 cursor-pointer disabled:opacity-50 flex items-center gap-1.5 transition-all"
                disabled={isDeletingQuote}
              >
                {isDeletingQuote ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Photo Modal */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <form onSubmit={handleAddGalleryItem} className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base">Add Photo to Gallery</h3>
              <button type="button" onClick={() => setShowGalleryModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Image URL</label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                required
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Photo Title</label>
              <input
                type="text"
                placeholder="e.g. Completed Sliding Windows"
                value={newGalleryTitle}
                onChange={(e) => setNewGalleryTitle(e.target.value)}
                required
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Category</label>
              <select
                value={newGalleryCat}
                onChange={(e) => setNewGalleryCat(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="factory">Factory Facility</option>
                <option value="production">Manufacturing</option>
                <option value="sliding_windows">Sliding Windows</option>
                <option value="casement_windows">Casement Windows</option>
                <option value="door_frames">Premium Doors</option>
                <option value="completed">Completed Villas</option>
                <option value="installation">Installation Work</option>
              </select>
            </div>

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button type="button" onClick={() => setShowGalleryModal(false)} className="px-5 py-2 border border-slate-200 rounded-xl">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 bg-slate-950 text-white font-bold rounded-xl">
                Add Photo
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Project Add/Edit Modal */}
      {showProjectModal && editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <form onSubmit={handleSaveProject} className="bg-white w-full max-w-2xl rounded-3xl p-8 overflow-y-auto max-h-[85vh] shadow-2xl border border-slate-200 flex flex-col gap-5 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-900 text-base">
                {projects.some(p => p.id === editingProject.id) ? 'Edit Project details' : 'Add New Completed Project'}
              </h3>
              <button type="button" onClick={() => setShowProjectModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Project Name</label>
                <input
                  type="text"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Location</label>
                <input
                  type="text"
                  value={editingProject.location}
                  onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Client Name</label>
                <input
                  type="text"
                  value={editingProject.clientName}
                  onChange={(e) => setEditingProject({ ...editingProject, clientName: e.target.value })}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Project Type</label>
                <select
                  value={editingProject.projectType}
                  onChange={(e) => setEditingProject({ ...editingProject, projectType: e.target.value })}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                >
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Office">Office</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Completion Date</label>
                <input
                  type="text"
                  value={editingProject.completionDate}
                  onChange={(e) => setEditingProject({ ...editingProject, completionDate: e.target.value })}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">After Image (HD URL)</label>
                <input
                  type="text"
                  value={editingProject.afterImageUrl}
                  onChange={(e) => setEditingProject({ ...editingProject, afterImageUrl: e.target.value })}
                  required
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-slate-600 font-bold">Before Image (Optional URL)</label>
                <input
                  type="text"
                  value={editingProject.beforeImageUrl || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, beforeImageUrl: e.target.value })}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Detailed Description</label>
              <textarea
                rows={4}
                value={editingProject.description}
                onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                required
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 leading-relaxed"
              />
            </div>

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <button type="button" onClick={() => setShowProjectModal(false)} className="px-5 py-2.5 border border-slate-200 text-slate-500 rounded-xl">
                Cancel
              </button>
              <button type="submit" className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl">
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
