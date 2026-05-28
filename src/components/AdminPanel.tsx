import React, { useState } from 'react';
import { 
  Land, Building, Project, AboutUs, Inquiry, HeroSection 
} from '../types';
import { 
  Plus, Edit2, Trash2, CheckCircle, Clock, Save, FileText, 
  MapPin, Coins, Ruler, User, Mail, Phone, Info, Eye, LogOut, ChevronRight, CheckSquare, RefreshCw
} from 'lucide-react';

interface AdminPanelProps {
  lands: Land[];
  buildings: Building[];
  projects: Project[];
  aboutUs: AboutUs;
  hero: HeroSection;
  inquiries: Inquiry[];
  onUpdateLands: (newLands: Land[]) => void;
  onUpdateBuildings: (newBuildings: Building[]) => void;
  onUpdateProjects: (newProjects: Project[]) => void;
  onUpdateAboutUs: (newAboutUs: AboutUs) => void;
  onUpdateHero: (newHero: HeroSection) => void;
  onUpdateInquiries: (newInquiries: Inquiry[]) => void;
  onClose: () => void;
}

export default function AdminPanel({
  lands,
  buildings,
  projects,
  aboutUs,
  hero,
  inquiries,
  onUpdateLands,
  onUpdateBuildings,
  onUpdateProjects,
  onUpdateAboutUs,
  onUpdateHero,
  onUpdateInquiries,
  onClose
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'lands' | 'buildings' | 'projects' | 'about' | 'hero' | 'inquiries'>('inquiries');

  // Input states for adding/editing Lands
  const [landId, setLandId] = useState<string | null>(null);
  const [landImage, setLandImage] = useState('');
  const [landPrice, setLandPrice] = useState('');
  const [landSize, setLandSize] = useState('');
  const [landLocation, setLandLocation] = useState('');

  // Input states for buildings
  const [bldId, setBldId] = useState<string | null>(null);
  const [bldImage, setBldImage] = useState('');
  const [bldPrice, setBldPrice] = useState('');
  const [bldSize, setBldSize] = useState('');
  const [bldLocation, setBldLocation] = useState('');

  // Input states for projects
  const [projId, setProjId] = useState<string | null>(null);
  const [projImage, setProjImage] = useState('');
  const [projName, setProjName] = useState('');
  const [projSpecs, setProjSpecs] = useState('');

  // About Us inputs
  const [aboutForm, setAboutForm] = useState<AboutUs>({ ...aboutUs });
  const [heroForm, setHeroForm] = useState<HeroSection>({ ...hero });

  // Unsplash Preset Suggestion Helper to make editing easy for the user
  const presetImages = {
    lands: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531835551805-16d864c8d311?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop"
    ],
    buildings: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop"
    ],
    projects: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop"
    ]
  };

  // 1. Lands CRUD Actions
  const handleSaveLand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!landImage || !landPrice || !landSize || !landLocation) return;

    if (landId) {
      // Edit mode
      const updated = lands.map(l => l.id === landId ? { ...l, image: landImage, price: landPrice, size: landSize, location: landLocation } : l);
      onUpdateLands(updated);
    } else {
      // Add mode
      const newItem: Land = {
        id: `land-${Date.now()}`,
        image: landImage,
        price: landPrice,
        size: landSize,
        location: landLocation
      };
      onUpdateLands([...lands, newItem]);
    }
    // Reset states
    setLandId(null);
    setLandImage('');
    setLandPrice('');
    setLandSize('');
    setLandLocation('');
  };

  const handleEditLand = (item: Land) => {
    setLandId(item.id);
    setLandImage(item.image);
    setLandPrice(item.price);
    setLandSize(item.size);
    setLandLocation(item.location);
  };

  const handleDeleteLand = (id: string) => {
    onUpdateLands(lands.filter(l => l.id !== id));
  };

  // 2. Buildings CRUD Actions
  const handleSaveBuilding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bldImage || !bldPrice || !bldSize || !bldLocation) return;

    if (bldId) {
      const updated = buildings.map(b => b.id === bldId ? { ...b, image: bldImage, price: bldPrice, size: bldSize, location: bldLocation } : b);
      onUpdateBuildings(updated);
    } else {
      const newItem: Building = {
        id: `bld-${Date.now()}`,
        image: bldImage,
        price: bldPrice,
        size: bldSize,
        location: bldLocation
      };
      onUpdateBuildings([...buildings, newItem]);
    }
    setBldId(null);
    setBldImage('');
    setBldPrice('');
    setBldSize('');
    setBldLocation('');
  };

  const handleEditBuilding = (item: Building) => {
    setBldId(item.id);
    setBldImage(item.image);
    setBldPrice(item.price);
    setBldSize(item.size);
    setBldLocation(item.location);
  };

  const handleDeleteBuilding = (id: string) => {
    onUpdateBuildings(buildings.filter(b => b.id !== id));
  };

  // 3. Projects CRUD Actions
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projImage || !projName || !projSpecs) return;

    if (projId) {
      const updated = projects.map(p => p.id === projId ? { ...p, image: projImage, name: projName, specifications: projSpecs } : p);
      onUpdateProjects(updated);
    } else {
      const newItem: Project = {
        id: `proj-${Date.now()}`,
        image: projImage,
        name: projName,
        specifications: projSpecs
      };
      onUpdateProjects([...projects, newItem]);
    }
    setProjId(null);
    setProjImage('');
    setProjName('');
    setProjSpecs('');
  };

  const handleEditProject = (item: Project) => {
    setProjId(item.id);
    setProjImage(item.image);
    setProjName(item.name);
    setProjSpecs(item.specifications);
  };

  const handleDeleteProject = (id: string) => {
    onUpdateProjects(projects.filter(p => p.id !== id));
  };

  // 4. About Us Updates
  const handleSaveAbout = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAboutUs(aboutForm);
    alert('About details updated successfully!');
  };

  // 5. Hero Updates
  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateHero(heroForm);
    alert('Hero banner configuration updated successfully!');
  };

  // 6. Inquiries Status Control
  const handleToggleInquiryStatus = (id: string, current: 'Pending' | 'Contacted' | 'Archived') => {
    const nextStatus: 'Pending' | 'Contacted' | 'Archived' = current === 'Pending' ? 'Contacted' : current === 'Contacted' ? 'Archived' : 'Pending';
    const updated = inquiries.map(inq => inq.id === id ? { ...inq, status: nextStatus } : inq);
    onUpdateInquiries(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    onUpdateInquiries(inquiries.filter(i => i.id !== id));
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col">
      {/* Top Bar Navigation */}
      <header className="bg-stone-900 border-b border-stone-800 text-white px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="bg-brand-500 text-stone-950 font-black p-1.5 rounded font-display leading-none">SA</div>
          <div>
            <span className="font-bold text-lg text-brand-100 font-display">Sri Amman Builders</span>
            <span className="text-xs text-stone-400 block font-mono">Administrative Control Console v1.4</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase">
            ● Active DB
          </span>
          <button
            onClick={onClose}
            className="bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-stone-950 px-4 py-1.5 rounded-lg text-xs font-bold font-display transition shadow-md flex items-center gap-1"
          >
            <LogOut className="w-3.5 h-3.5" />
            Exit Console
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row shadow-inner">
        {/* Left Sidebar Menu */}
        <aside className="w-full md:w-64 bg-white border-r border-stone-200 p-4 space-y-1">
          <div className="text-[10px] font-bold text-stone-400 font-mono tracking-wider uppercase px-3 py-1 mb-2">Content Tables</div>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
              activeTab === 'inquiries' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Real Client Inquiries
            </span>
            <span className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${activeTab === 'inquiries' ? 'bg-brand-500 text-stone-950 font-bold' : 'bg-stone-100 text-stone-700'}`}>
              {inquiries.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('lands')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
              activeTab === 'lands' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Lands & Plot Listings
            </span>
            <span className="font-mono text-xs text-stone-400 font-bold">{lands.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('buildings')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
              activeTab === 'buildings' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <span className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4" />
              Buildings/villas
            </span>
            <span className="font-mono text-xs text-stone-400 font-bold">{buildings.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
              activeTab === 'projects' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <span className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4" />
              Pre-Engineered Projects
            </span>
            <span className="font-mono text-xs text-stone-400 font-bold">{projects.length}</span>
          </button>

          <div className="pt-4 border-t border-stone-100 my-4"></div>
          <div className="text-[10px] font-bold text-stone-400 font-mono tracking-wider uppercase px-3 py-1 mb-2">Corporate Metadata</div>

          <button
            onClick={() => setActiveTab('about')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition ${
              activeTab === 'about' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <Info className="w-4 h-4" />
            Amman About & Contact Coords
          </button>

          <button
            onClick={() => setActiveTab('hero')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition ${
              activeTab === 'hero' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <Eye className="w-4 h-4" />
            Configure Hero Banner
          </button>

          <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-[11px] text-stone-500 space-y-2.5 mt-10">
            <span className="font-bold text-stone-700 block uppercase font-mono text-[9px]">Offline Persistence Note</span>
            <p className="leading-relaxed">All changes write directly back into client <span className="font-semibold">LocalStorage</span> immediately.</p>
          </div>
        </aside>

        {/* Dynamic Detail Workspace Panel */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {/* CLIENT INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6 animate-in fade-induration-150">
              <div className="flex justify-between items-center border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-display text-stone-900">Real Client Inquiries Log</h2>
                  <p className="text-xs text-stone-500 mt-0.5">Showing received leads and properties requested by users.</p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Create a demo mock message to test listings?')) {
                      const newInq: Inquiry = {
                        id: `inq-${Date.now()}`,
                        timestamp: new Date().toISOString(),
                        name: "Karthikeyan Balaji",
                        phone: "+91 97890 45678",
                        email: "karthik.bld@gmail.com",
                        interestType: "Land",
                        interestItemName: "Saravanampatti Plot #11",
                        message: "Requested standard layout blueprints for dual-ground properties. Need approval detail copy.",
                        status: "Pending"
                      };
                      onUpdateInquiries([newInq, ...inquiries]);
                    }
                  }}
                  className="bg-stone-250 border border-stone-300 hover:bg-stone-200 text-stone-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Simulate New Message
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-stone-200 space-y-2">
                  <FileText className="w-12 h-12 text-stone-350 mx-auto" />
                  <h4 className="font-bold text-stone-700 font-display">No inquiries logged yet</h4>
                  <p className="text-xs text-stone-400 max-w-sm mx-auto">When clients submit forms or site-visit requests, they will show up here in real time.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col sm:flex-row justify-between divide-y sm:divide-y-0 sm:divide-x divide-stone-100">
                      <div className="p-5 flex-1 space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-bold font-display text-sm text-stone-900">{inq.name}</span>
                          <span className="font-mono text-[10px] text-stone-400">
                            {new Date(inq.timestamp).toLocaleString()}
                          </span>
                          <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
                            inq.interestType === 'Land' 
                              ? 'bg-amber-50 text-amber-700 border-amber-200' 
                              : inq.interestType === 'Building'
                              ? 'bg-cyan-50 text-cyan-700 border-cyan-200'
                              : 'bg-stone-50 text-stone-700 border-stone-200'
                          }`}>
                            {inq.interestType} Request
                          </span>
                          
                          {/* Item Reference */}
                          {inq.interestItemName && (
                            <span className="text-stone-500 font-medium text-xs bg-stone-100 px-2.5 py-0.5 rounded flex items-center gap-1 truncate max-w-[280px]">
                              🏷️ {inq.interestItemName}
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-stone-600 leading-relaxed bg-stone-50/50 p-3 rounded-lg border border-stone-100 font-medium">
                          " {inq.message} "
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-stone-500">
                          <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-stone-400 hover:text-brand-500" /> {inq.phone}</span>
                          <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-stone-400 hover:text-brand-500" /> {inq.email}</span>
                        </div>
                      </div>

                      {/* Control Operations panel */}
                      <div className="p-5 w-full sm:w-48 bg-stone-50/50 flex flex-col justify-center items-stretch gap-2 shrink-0">
                        <div className="text-center pb-1">
                          <span className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full uppercase inline-block ${
                            inq.status === 'Pending' 
                              ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                              : inq.status === 'Contacted' 
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                              : 'bg-stone-200 text-stone-800'
                          }`}>
                            {inq.status}
                          </span>
                        </div>

                        <button
                          onClick={() => handleToggleInquiryStatus(inq.id, inq.status)}
                          className="text-xs bg-white hover:bg-stone-100 border border-stone-200 px-3 py-1.5 rounded-lg font-bold text-stone-700 transition flex items-center justify-center gap-1.5"
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-stone-400" />
                          Next Status Flag
                        </button>

                        <button
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="text-xs bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-1.5 rounded-lg font-bold text-red-600 transition flex items-center justify-center gap-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete Log
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* LANDS CRUD MANAGEMENT */}
          {activeTab === 'lands' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="text-xl font-bold font-display text-stone-900">Manage Land listings</h2>
                <p className="text-xs text-stone-500 mt-0.5">List premium vacant plots, agricultural development fields or residential lands.</p>
              </div>

              {/* Add / Edit Land form */}
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                <h3 className="text-sm font-bold text-stone-800 mb-4 flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-brand-600" />
                  {landId ? 'Modify Plot Details' : 'Register New Land Plot listing'}
                </h3>
                <form onSubmit={handleSaveLand} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Price Code (e.g. ₹45 Lakhs)</label>
                    <input
                      type="text"
                      required
                      value={landPrice}
                      onChange={(e) => setLandPrice(e.target.value)}
                      placeholder="₹45 Lakhs"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Land Size (e.g. 2,400 sq.ft)</label>
                    <input
                      type="text"
                      required
                      value={landSize}
                      onChange={(e) => setLandSize(e.target.value)}
                      placeholder="2,400 sq.ft"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Physical Location Address</label>
                    <input
                      type="text"
                      required
                      value={landLocation}
                      onChange={(e) => setLandLocation(e.target.value)}
                      placeholder="Vadavalli, Coimbatore"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Plot Image (Unsplash or direct URL path)</label>
                    <input
                      type="url"
                      required
                      value={landImage}
                      onChange={(e) => setLandImage(e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium font-mono"
                    />
                    <div className="flex gap-2.5 mt-2 flex-wrap text-[10px] items-center text-stone-500">
                      <span>Presets:</span>
                      {presetImages.lands.map((pr, i) => (
                        <button
                          type="button"
                          key={i}
                          onClick={() => setLandImage(pr)}
                          className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.5 rounded border border-stone-200"
                        >
                          Option {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-1 flex items-end">
                    <button
                      type="submit"
                      className="w-full bg-stone-900 hover:bg-stone-800 text-brand-100 font-bold py-2.5 rounded-xl text-xs font-display transition shadow flex items-center justify-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      {landId ? 'Update' : 'Publish Plot'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Current listings summary list */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold font-mono tracking-widest uppercase text-stone-500">Live lands catalog</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {lands.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm group">
                      <div className="h-32 bg-stone-100 relative">
                        <img 
                          src={item.image} 
                          alt="preview" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2 right-2 bg-stone-900/90 backdrop-blur text-brand-400 text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                          {item.price}
                        </span>
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="text-xs font-bold text-stone-800 tracking-tight font-display">{item.location}</div>
                        <div className="text-[10px] font-mono text-stone-500 flex items-center gap-1">
                          <Ruler className="w-3 h-3 text-stone-400" /> Size: {item.size}
                        </div>
                        <div className="pt-2 border-t border-stone-100 flex gap-2">
                          <button
                            onClick={() => handleEditLand(item)}
                            className="flex-1 py-1.5 rounded-lg text-[11px] font-bold bg-stone-100 hover:bg-stone-200 text-stone-700 transition flex items-center justify-center gap-1"
                          >
                            <Edit2 className="w-3 h-3" /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteLand(item.id)}
                            className="py-1.5 px-2.5 rounded-lg text-[11px] font-bold bg-red-50 hover:bg-red-100 text-red-600 transition flex items-center justify-center"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BUILDINGS CRUD MANAGEMENT */}
          {activeTab === 'buildings' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="text-xl font-bold font-display text-stone-900">Manage Buildings listings</h2>
                <p className="text-xs text-stone-500 mt-0.5">Configure individual luxury villas, multi-family apartments or premium estates.</p>
              </div>

              {/* Register building form */}
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                <h3 className="text-sm font-bold text-stone-800 mb-4 flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-brand-600" />
                  {bldId ? 'Modify Premium Build' : 'Register New Villa or Apartment'}
                </h3>
                <form onSubmit={handleSaveBuilding} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Price Code (₹1.65 Crores)</label>
                    <input
                      type="text"
                      required
                      value={bldPrice}
                      onChange={(e) => setBldPrice(e.target.value)}
                      placeholder="₹1.65 Crores"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Structure Specs (e.g. 3,200 sq.ft 4BHK)</label>
                    <input
                      type="text"
                      required
                      value={bldSize}
                      onChange={(e) => setBldSize(e.target.value)}
                      placeholder="3,200 sq.ft 4 BHK Villa"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Residential Zone Location</label>
                    <input
                      type="text"
                      required
                      value={bldLocation}
                      onChange={(e) => setBldLocation(e.target.value)}
                      placeholder="Kovaipudur, Coimbatore"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Exterior/Interior Image URL</label>
                    <input
                      type="url"
                      required
                      value={bldImage}
                      onChange={(e) => setBldImage(e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium font-mono"
                    />
                    <div className="flex gap-2.5 mt-2 flex-wrap text-[10px] items-center text-stone-500">
                      <span>Presets:</span>
                      {presetImages.buildings.map((pr, i) => (
                        <button
                          type="button"
                          key={i}
                          onClick={() => setBldImage(pr)}
                          className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.5 rounded border border-stone-200"
                        >
                          Villa Style {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-1 flex items-end">
                    <button
                      type="submit"
                      className="w-full bg-stone-900 hover:bg-stone-800 text-brand-100 font-bold py-2.5 rounded-xl text-xs font-display transition shadow flex items-center justify-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      {bldId ? 'Update' : 'Publish Building'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Current houses catalog */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold font-mono tracking-widest uppercase text-stone-500">Live buildings/Villas catalog</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {buildings.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm group">
                      <div className="h-32 bg-stone-100 relative">
                        <img 
                          src={item.image} 
                          alt="preview" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2 right-2 bg-stone-900/90 backdrop-blur text-brand-400 text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                          {item.price}
                        </span>
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="text-xs font-bold text-stone-800 tracking-tight font-display">{item.location}</div>
                        <div className="text-[10px] font-mono text-stone-500 flex items-center gap-1">
                          🏠 Specs: {item.size}
                        </div>
                        <div className="pt-2 border-t border-stone-100 flex gap-2">
                          <button
                            onClick={() => handleEditBuilding(item)}
                            className="flex-1 py-1.5 rounded-lg text-[11px] font-bold bg-stone-100 hover:bg-stone-200 text-stone-700 transition flex items-center justify-center gap-1"
                          >
                            <Edit2 className="w-3 h-3" /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteBuilding(item.id)}
                            className="py-1.5 px-2.5 rounded-lg text-[11px] font-bold bg-red-50 hover:bg-red-100 text-red-600 transition flex items-center justify-center"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PRE-ENGINEERED CORPORATE PROJECTS CRUD */}
          {activeTab === 'projects' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="text-xl font-bold font-display text-stone-900">Manage Pre-Engineered Projects</h2>
                <p className="text-xs text-stone-500 mt-0.5">Publish grand construction portfolios specifying structural materials, design details and areas.</p>
              </div>

              {/* Form panel */}
              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                <h3 className="text-sm font-bold text-stone-800 mb-4 flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-brand-600" />
                  {projId ? 'Modify Gated Community specifications' : 'Add Corporate Showcase Venture'}
                </h3>
                <form onSubmit={handleSaveProject} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Venture Project Name</label>
                      <input
                        type="text"
                        required
                        value={projName}
                        onChange={(e) => setProjName(e.target.value)}
                        placeholder="Amman Heights Commercial Square"
                        className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Showcase Display Image URL</label>
                      <input
                        type="url"
                        required
                        value={projImage}
                        onChange={(e) => setProjImage(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50/50 font-medium font-mono"
                      />
                      <div className="flex gap-2.5 mt-1.5 flex-wrap text-[10px] items-center text-stone-500">
                        <span>Presets:</span>
                        {presetImages.projects.map((pr, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setProjImage(pr)}
                            className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.2 rounded border border-stone-200"
                          >
                            Showcase {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Material Specifications & Highlights (Markdown/Bullet lines)</label>
                    <textarea
                      rows={4}
                      required
                      value={projSpecs}
                      onChange={(e) => setProjSpecs(e.target.value)}
                      placeholder="• Structure: RCC Framed earthquake protective design&#10;• Floors: 5 Premium levels&#10;• Concrete Steel: High Tensile SAIL steel"
                      className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50/50 font-medium"
                    ></textarea>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="bg-stone-900 hover:bg-stone-850 text-brand-100 font-bold px-6 py-2 rounded-xl text-xs font-display shadow flex items-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      {projId ? 'Save Specs Modification' : 'Publish Reference Project Venture'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Grid lists */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold font-mono tracking-widest uppercase text-stone-500">Active projects portfolio list</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <div key={proj.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col sm:flex-row gap-4 p-4">
                      <div className="w-full sm:w-32 h-28 bg-stone-100 rounded-xl overflow-hidden shrink-0">
                        <img 
                          src={proj.image} 
                          alt="project" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-stone-900 font-display line-clamp-1">{proj.name}</h4>
                          <p className="text-[11px] text-stone-500 mt-1 whitespace-pre-line line-clamp-3 leading-relaxed">
                            {proj.specifications}
                          </p>
                        </div>
                        <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
                          <button
                            onClick={() => handleEditProject(proj)}
                            className="text-[10px] font-bold text-stone-700 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProject(proj.id)}
                            className="text-[10px] font-bold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CORPORATE ABOUT US TAB */}
          {activeTab === 'about' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="text-xl font-bold font-display text-stone-900">Configure Company Profile Details</h2>
                <p className="text-xs text-stone-500 mt-0.5">These inputs update all descriptions, phone numbers, email addresses and headquarters physical address instantly.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                <form onSubmit={handleSaveAbout} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Company Registered Name</label>
                      <input
                        type="text"
                        required
                        value={aboutForm.companyName}
                        onChange={(e) => setAboutForm({ ...aboutForm, companyName: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Experience Years Summary Label</label>
                      <input
                        type="text"
                        required
                        value={aboutForm.experience}
                        onChange={(e) => setAboutForm({ ...aboutForm, experience: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Primary Email Node</label>
                      <input
                        type="email"
                        required
                        value={aboutForm.email}
                        onChange={(e) => setAboutForm({ ...aboutForm, email: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium font-mono"
                      />
                    </div>

                    <div className="md:col-span-1">
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Office Dual Hotlines</label>
                      <input
                        type="text"
                        required
                        value={aboutForm.phone}
                        onChange={(e) => setAboutForm({ ...aboutForm, phone: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium font-mono"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Headquarters Address</label>
                      <input
                        type="text"
                        required
                        value={aboutForm.address}
                        onChange={(e) => setAboutForm({ ...aboutForm, address: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="text-xs font-semibold text-stone-600 block mb-1">Company Introduction Text (Hero / About Section)</label>
                      <textarea
                        rows={3}
                        required
                        value={aboutForm.introText}
                        onChange={(e) => setAboutForm({ ...aboutForm, introText: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                      ></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-stone-600 block mb-1">Our Corporate Mission Statement</label>
                        <textarea
                          rows={3}
                          required
                          value={aboutForm.mission}
                          onChange={(e) => setAboutForm({ ...aboutForm, mission: e.target.value })}
                          className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                        ></textarea>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-stone-600 block mb-1">Our Long-term Vision Statement</label>
                        <textarea
                          rows={3}
                          required
                          value={aboutForm.vision}
                          onChange={(e) => setAboutForm({ ...aboutForm, vision: e.target.value })}
                          className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-3">
                    <button
                      type="submit"
                      className="bg-stone-900 hover:bg-stone-850 text-brand-100 font-bold px-6 py-2.5 rounded-xl text-xs font-display shadow flex items-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      Commit Corporate Profile Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* HERO BANNER TAB */}
          {activeTab === 'hero' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="text-xl font-bold font-display text-stone-900">Configure Landing Hero Cover</h2>
                <p className="text-xs text-stone-500 mt-0.5">Fine-tune high-contrast background wallpaper imagery, tagline, and sub-banner description details.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                <form onSubmit={handleSaveHero} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Hero Image Wallpaper (Unsplash architecture / skyscraper wallpaper path)</label>
                    <input
                      type="url"
                      required
                      value={heroForm.backgroundImage}
                      onChange={(e) => setHeroForm({ ...heroForm, backgroundImage: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium font-mono"
                    />
                    <div className="flex gap-2.5 mt-2 flex-wrap text-[10px] items-center text-stone-500">
                      <span>Quick Options:</span>
                      <button 
                        type="button" 
                        onClick={() => setHeroForm({ ...heroForm, backgroundImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600' })}
                        className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-0.5 rounded border border-stone-200"
                      >
                        Modern Civil Construct
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setHeroForm({ ...heroForm, backgroundImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600' })}
                        className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-0.5 rounded border border-stone-200"
                      >
                        Engineering Drafting Plan
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setHeroForm({ ...heroForm, backgroundImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600' })}
                        className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-0.5 rounded border border-stone-200"
                      >
                        Elite Luxury Villa Frontage
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Corporate Main Tagline</label>
                    <input
                      type="text"
                      required
                      value={heroForm.title}
                      onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                      placeholder="Crafting Timeless Structures, Engineering Trusted Lifestyles"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Hero Description Paragraph Text</label>
                    <textarea
                      rows={4}
                      required
                      value={heroForm.subtitle}
                      onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 font-medium font-sans"
                    ></textarea>
                  </div>

                  <div className="flex justify-end pt-3">
                    <button
                      type="submit"
                      className="bg-stone-900 hover:bg-stone-850 text-brand-100 font-bold px-6 py-2.5 rounded-xl text-xs font-display shadow flex items-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      Commit Hero Banner Overrides
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
