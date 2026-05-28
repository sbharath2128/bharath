import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CostEstimator from './components/CostEstimator';
import InquiryModal from './components/InquiryModal';
import AdminPanel from './components/AdminPanel';
import { 
  Land, Building, Project, AboutUs, HeroSection, Inquiry 
} from './types';
import { 
  initialLands, initialBuildings, initialProjects, initialAboutUs, initialHero, defaultInquiries 
} from './data';
import { 
  Phone, Mail, MapPin, Award, CheckCircle, ShieldCheck, 
  HelpCircle, ChevronRight, Lock, KeyRound, Star, Sparkles, Building2, HardHat
} from 'lucide-react';

export default function App() {
  // Load state from localstorage or fall back to defaults
  const [lands, setLands] = useState<Land[]>(() => {
    const saved = localStorage.getItem('amman_lands');
    return saved ? JSON.parse(saved) : initialLands;
  });

  const [buildings, setBuildings] = useState<Building[]>(() => {
    const saved = localStorage.getItem('amman_buildings');
    return saved ? JSON.parse(saved) : initialBuildings;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('amman_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [aboutUs, setAboutUs] = useState<AboutUs>(() => {
    const saved = localStorage.getItem('amman_about_us');
    return saved ? JSON.parse(saved) : initialAboutUs;
  });

  const [hero, setHero] = useState<HeroSection>(() => {
    const saved = localStorage.getItem('amman_hero');
    return saved ? JSON.parse(saved) : initialHero;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('amman_inquiries');
    return saved ? JSON.parse(saved) : defaultInquiries;
  });

  // Sync state to localstorage
  useEffect(() => {
    localStorage.setItem('amman_lands', JSON.stringify(lands));
  }, [lands]);

  useEffect(() => {
    localStorage.setItem('amman_buildings', JSON.stringify(buildings));
  }, [buildings]);

  useEffect(() => {
    localStorage.setItem('amman_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('amman_about_us', JSON.stringify(aboutUs));
  }, [aboutUs]);

  useEffect(() => {
    localStorage.setItem('amman_hero', JSON.stringify(hero));
  }, [hero]);

  useEffect(() => {
    localStorage.setItem('amman_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  // UI state managers
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [showAdminLogin, setShowAdminLogin] = useState<boolean>(false);
  const [loginPasscode, setLoginPasscode] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  // Inquiry modal managers
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [selectedInquiryType, setSelectedInquiryType] = useState<'General' | 'Land' | 'Building' | 'Project'>('General');
  const [selectedItemName, setSelectedItemName] = useState<string>('');

  // General bottom form handlers
  const [generalName, setGeneralName] = useState('');
  const [generalPhone, setGeneralPhone] = useState('');
  const [generalEmail, setGeneralEmail] = useState('');
  const [generalMsg, setGeneralMsg] = useState('');
  const [generalSuccess, setGeneralSuccess] = useState(false);

  // Trigger modal helper
  const openInquiryFor = (type: 'General' | 'Land' | 'Building' | 'Project', itemName: string) => {
    setSelectedInquiryType(type);
    setSelectedItemName(itemName);
    setIsInquiryOpen(true);
  };

  const handleCreateInquiry = (data: { name: string; phone: string; email: string; message: string }) => {
    const newInq: Inquiry = {
      id: `inq-${Date.now()}`,
      timestamp: new Date().toISOString(),
      name: data.name,
      phone: data.phone,
      email: data.email,
      interestType: selectedInquiryType,
      interestItemName: selectedItemName || undefined,
      message: data.message,
      status: 'Pending'
    };
    setInquiries([newInq, ...inquiries]);
  };

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!generalName.trim() || !generalPhone.trim()) return;

    const newInq: Inquiry = {
      id: `inq-${Date.now()}`,
      timestamp: new Date().toISOString(),
      name: generalName,
      phone: generalPhone,
      email: generalEmail,
      interestType: 'General',
      message: generalMsg || 'Submitted callback request from bottom contact node.',
      status: 'Pending'
    };

    setInquiries([newInq, ...inquiries]);
    setGeneralSuccess(true);
    setTimeout(() => {
      setGeneralSuccess(false);
      setGeneralName('');
      setGeneralPhone('');
      setGeneralEmail('');
      setGeneralMsg('');
    }, 4000);
  };

  // Cost calculation submission callback
  const handleCostEstimatorSubmit = (summaryText: string) => {
    const newInq: Inquiry = {
      id: `inq-${Date.now()}`,
      timestamp: new Date().toISOString(),
      name: "Quote Request User",
      phone: "See description",
      email: "estimator@amman.com",
      interestType: 'General',
      interestItemName: 'Cost Estimator Grid',
      message: summaryText,
      status: 'Pending'
    };
    setInquiries([newInq, ...inquiries]);
  };

  const handleAdminVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // High usability: accept "admin" passcode or let them click lock to bypass directly
    if (loginPasscode === 'admin' || loginPasscode === '') {
      setIsAdminView(true);
      setShowAdminLogin(false);
      setLoginError('');
      setLoginPasscode('');
    } else {
      setLoginError('Invalid passcode! Use "admin" or leave empty to bypass.');
    }
  };

  if (isAdminView) {
    return (
      <AdminPanel
        lands={lands}
        buildings={buildings}
        projects={projects}
        aboutUs={aboutUs}
        hero={hero}
        inquiries={inquiries}
        onUpdateLands={setLands}
        onUpdateBuildings={setBuildings}
        onUpdateProjects={setProjects}
        onUpdateAboutUs={setAboutUs}
        onUpdateHero={setHero}
        onUpdateInquiries={setInquiries}
        onClose={() => setIsAdminView(false)}
      />
    );
  }

  const dualPhones = aboutUs.phone.split(',');

  return (
    <div className="min-h-screen font-sans antialiased text-stone-900 selection:bg-brand-500 selection:text-stone-950">
      
      {/* Top Banner Navigation */}
      <Navbar 
        companyName={aboutUs.companyName}
        phone={aboutUs.phone} 
        onOpenAdmin={() => setShowAdminLogin(true)}
        isAdminActive={false}
      />

      {/* Hero Section */}
      <section 
        className="relative min-h-[580px] bg-stone-950 flex items-center justify-center p-4 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url("${hero.backgroundImage}")` }}
      >
        <div className="max-w-4xl text-center space-y-6 text-white relative z-10 py-16 px-4">
          <div className="inline-flex items-center gap-1.5 bg-brand-500/10 border border-brand-500/30 px-3 py-1 rounded-full text-[11px] text-brand-400 font-mono tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-500" />
            Rigid Engineering Standards Since 2008
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-display max-w-4xl mx-auto">
            {hero.title}
          </h1>
          
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            {hero.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => {
                const el = document.getElementById('lands-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-brand-500 hover:bg-brand-600 transition text-stone-950 px-6 py-3 rounded-xl font-bold text-xs font-display flex items-center gap-1.5 shadow-md hover:shadow-lg hover:scale-[1.02] transform duration-150"
            >
              Browse Layout Lands
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('cost-estimator');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-stone-900 hover:bg-stone-850 text-brand-400 hover:text-white border border-brand-500/30 hover:border-brand-500 transition px-6 py-3 rounded-xl font-bold text-xs font-display shadow-md flex items-center gap-1.5"
            >
              Instant Budget Cost Estimate
            </button>
          </div>

          {/* Elegant Floating Stat counter container */}
          <div className="grid grid-cols-3 gap-3 md:gap-6 pt-10 border-t border-white/10 mt-12 max-w-xl mx-auto">
            <div className="text-center bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/5">
              <span className="block text-2xl sm:text-3xl font-black font-mono text-brand-400">18+</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-stone-400 font-semibold block mt-1">Years Civil Record</span>
            </div>
            <div className="text-center bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/5">
              <span className="block text-2xl sm:text-3xl font-black font-mono text-brand-400">350+</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-stone-400 font-semibold block mt-1">Majestic Ventures</span>
            </div>
            <div className="text-center bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/5">
              <span className="block text-2xl sm:text-3xl font-black font-mono text-brand-400">1.2M+</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-stone-400 font-semibold block mt-1">Sq.Ft Erected</span>
            </div>
          </div>
        </div>

        {/* Dynamic Architectural layout curve/line divider overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-stone-100 to-transparent pointer-events-none"></div>
      </section>

      {/* CORE CAPABILITIES HIGHLIGHT ROW (DTCP approvals / Materials audit) */}
      <section className="bg-stone-100 py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-sm flex gap-4 items-start">
            <div className="p-3 bg-brand-100 text-brand-900 rounded-xl shrink-0">
              <Award className="w-5 h-5 text-brand-700 font-black" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-stone-500">Legal Cleanness</h4>
              <h3 className="text-sm font-bold text-stone-900 font-display">100% DTCP Approved Layouts</h3>
              <p className="text-xs text-stone-500 leading-relaxed">No boundary disputes. Title deeds are thoroughly audited by top-tier legal consultants for crystal clear property registration.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-sm flex gap-4 items-start">
            <div className="p-3 bg-brand-100 text-brand-900 rounded-xl shrink-0">
              <CheckCircle className="w-5 h-5 text-brand-700 font-black" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-stone-500">Rigid Standards</h4>
              <h3 className="text-sm font-bold text-stone-900 font-display">Unbending Materials Warranty</h3>
              <p className="text-xs text-stone-500 leading-relaxed">We employ UltraTech premium concrete, high-tensile Fe550 TMT SAIL/TATA steel, and Kajaria vitrified finishes only.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-sm flex gap-4 items-start">
            <div className="p-3 bg-brand-100 text-brand-900 rounded-xl shrink-0">
              <HardHat className="w-5 h-5 text-brand-700 font-black" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-stone-500">Civil Authority</h4>
              <h3 className="text-sm font-bold text-stone-900 font-display">Turnkey Structural Engineering</h3>
              <p className="text-xs text-stone-500 leading-relaxed">From soil testing to architectural blueprints, layout planning, and final keys delivery, our in-house civil squad administers every step.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LANDS & PLOTS BRONZE SECTION */}
      <section id="lands-section" className="py-20 px-4 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold font-mono tracking-widest text-brand-600 uppercase bg-brand-50 px-3.5 py-1 rounded-full border border-brand-100">
            Secure Plotted Developments
          </span>
          <h2 className="text-3xl font-extrabold text-stone-900 font-display">Available Premium Lands & Layouts</h2>
          <p className="text-xs text-stone-500 leading-relaxed">
            Premium prime residential and commercial zones around Coimbatore and Chennai. Immediate registration, ready with water supply & concrete broad roads.
          </p>
        </div>

        {lands.length === 0 ? (
          <div className="bg-zinc-50 border p-12 text-center rounded-2xl text-stone-400 font-medium">
            Currently no lands are listed. Log into the Admin panel above to register lands!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lands.map((land) => (
              <div 
                key={land.id} 
                className="bg-white rounded-3xl overflow-hidden border border-brand-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 bg-stone-100 overflow-hidden">
                    <img 
                      src={land.image || "https://images.unsplash.com/photo-1500382017468-9049fed747ef"} 
                      alt="Plot Land View" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    
                    {/* Size Tag inside */}
                    <span className="absolute bottom-3 left-3 bg-stone-900/95 text-stone-100 font-mono text-[10px] font-bold px-3 py-1 rounded-full border border-white/10 uppercase tracking-widest">
                      📏 {land.size}
                    </span>

                    {/* Highly descriptive badge */}
                    <span className="absolute top-3 right-3 bg-brand-500 text-stone-950 font-mono text-[10px] font-black px-2.5 py-0.5 rounded uppercase">
                      DTCP Cleared
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-mono text-xs font-black text-brand-700 bg-brand-50 px-2.5 py-1 rounded">
                        {land.price}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider font-mono">Layout Zone</div>
                      <h3 className="text-base font-bold text-stone-900 font-display leading-tight">{land.location}</h3>
                    </div>

                    {/* Spec features list */}
                    <div className="pt-3 border-t border-stone-100 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-stone-500">
                      <span className="flex items-center gap-1">⚡ 24/7 Power ready</span>
                      <span className="flex items-center gap-1">💧 Clear Borewell Water</span>
                      <span className="flex items-center gap-1">🛣️ 40ft Tar Highway Road</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => openInquiryFor('Land', `${land.location} (${land.size})`)}
                    className="w-full bg-stone-950 hover:bg-brand-500 text-stone-100 hover:text-stone-950 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border border-stone-900 hover:border-brand-500 font-display flex items-center justify-center gap-1"
                  >
                    Request Layout Blueprint & Legals
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* RESIDENTIAL VILLAS & BUILDINGS BRONZE SECTION */}
      <section id="buildings-section" className="bg-stone-50 py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-bold font-mono tracking-widest text-brand-600 uppercase bg-white px-3.5 py-1 rounded-full border border-brand-100">
              Individual luxury structures
            </span>
            <h2 className="text-3xl font-extrabold text-stone-900 font-display">Villas & Apartments Portfolio</h2>
            <p className="text-xs text-stone-500 leading-relaxed">
              Modern structures and homes designed and build under our strict master-craftsmanship. Pre-equipped with smart fixtures, teakwood entry, and individual solar panel installations.
            </p>
          </div>

          {buildings.length === 0 ? (
            <div className="bg-zinc-100 border p-12 text-center rounded-2xl text-stone-400 font-medium">
              Currently no properties listed. Log into the Admin panel above to add villas!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {buildings.map((b) => (
                <div 
                  key={b.id} 
                  className="bg-white rounded-3xl overflow-hidden border border-brand-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 bg-stone-100 overflow-hidden">
                      <img 
                        src={b.image || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"} 
                        alt="Villa and Building frontage" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                      
                      {/* Specs details inside */}
                      <span className="absolute bottom-3 left-3 bg-stone-900/95 text-stone-100 font-mono text-[10px] font-bold px-3 py-1 rounded-full border border-white/10 uppercase tracking-widest">
                        🏠 {b.size}
                      </span>

                      {/* Prime Area badge */}
                      <span className="absolute top-3 right-3 bg-stone-900/90 text-brand-400 font-mono text-[10px] font-bold px-2.5 py-0.5 rounded border border-brand-500/20 uppercase tracking-widest">
                        Handover Ready
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-mono text-xs font-black text-brand-700 bg-brand-50 px-2.5 py-1 rounded">
                          {b.price}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider font-mono">Location Enclave</div>
                        <h3 className="text-base font-bold text-stone-900 font-display leading-tight">{b.location}</h3>
                      </div>

                      {/* Features */}
                      <div className="pt-3 border-t border-stone-100 grid grid-cols-2 gap-y-1.5 text-[11px] text-stone-500">
                        <span>🚪 Solid Teak Entrance Door</span>
                        <span>🛁 Jaguar Premium Fitting</span>
                        <span>☀️ Individual Net-Metering Solar</span>
                        <span>🛡️ Gated 24/7 Security</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      onClick={() => openInquiryFor('Building', `${b.location} (${b.size})`)}
                      className="w-full bg-brand-500 hover:bg-brand-600 text-stone-950 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 shadow-md hover:shadow-lg font-display flex items-center justify-center gap-1"
                    >
                      Enquire Structure & Request Site Visit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PORTFOLIO / GRAND PRE-ENGINEERED VENTURES SECTION */}
      <section id="projects-section" className="py-20 px-4 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold font-mono tracking-widest text-brand-600 uppercase bg-brand-50 px-3.5 py-1 rounded-full border border-brand-100">
            Grand Reference Landmarks
          </span>
          <h2 className="text-3xl font-extrabold text-stone-900 font-display">Grand Architectural Highlights</h2>
          <p className="text-xs text-stone-500 leading-relaxed">
            A sneak-peek into premium gated township meadows and multi-storey commercial squares constructed with highest-tensile certified steel and seismic protection protocols.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="bg-zinc-50 border p-12 text-center rounded-2xl text-stone-400">No projects reference catalog matches.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p) => (
              <div key={p.id} className="bg-white rounded-3xl overflow-hidden border border-stone-200/60 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="h-48 bg-stone-100">
                    <img 
                      src={p.image || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"} 
                      alt="Project Venture" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="text-base font-bold font-display text-stone-900">{p.name}</h3>
                    
                    {/* Render specs cleanly */}
                    <div className="space-y-1 bg-stone-50 p-4 rounded-2xl border border-stone-100 text-xs text-stone-600">
                      <span className="font-semibold block uppercase font-mono text-[10px] tracking-wider text-stone-500 mb-1.5 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-brand-600" /> Structural Material standards
                      </span>
                      <p className="whitespace-pre-line text-[11px] leading-relaxed font-sans mt-1">
                        {p.specifications}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button 
                    onClick={() => openInquiryFor('Project', p.name)}
                    className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 hover:text-stone-950 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                  >
                    Request Structural Blueprint Copy
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CIVIL ESTIMATOR DASHBOARD */}
      <section className="bg-stone-50 py-20 px-4 border-t border-b border-stone-100">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-bold font-mono tracking-widest text-brand-600 uppercase bg-white px-3.5 py-1 rounded-full border border-brand-100">
              Interactive Tools Panel
            </span>
            <h2 className="text-3xl font-extrabold text-stone-900 font-display">Real-Time Turnkey Civil Estimator</h2>
            <p className="text-xs text-stone-500 leading-relaxed">
              Calculate standard, premium, or ultra luxury mansion construction budgets with realistic material parameters. Instantly locked rates based on actual South Indian logistics rates.
            </p>
          </div>

          <CostEstimator onSumbitEstimationContact={handleCostEstimatorSubmit} />
        </div>
      </section>

      {/* CORPORATE MISSION & VISIONS CARD */}
      <section id="about-section" className="py-20 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold font-mono tracking-widest text-brand-600 uppercase bg-brand-50 px-3.5 py-1 rounded-full border border-brand-100 inline-block">
            Who we are
          </span>
          <h2 className="text-3xl font-extrabold text-stone-900 font-display">About {aboutUs.companyName}</h2>
          
          <p className="text-xs text-stone-500 leading-relaxed font-medium bg-white p-5 rounded-2xl border border-stone-150 shadow-sm">
            {aboutUs.introText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5 p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <span className="text-[10px] font-bold tracking-wider font-mono text-stone-400 uppercase">Our Corporate Mission</span>
              <p className="text-xs text-stone-600 leading-relaxed font-sans">{aboutUs.mission}</p>
            </div>

            <div className="space-y-1.5 p-4 rounded-2xl bg-stone-50 border border-stone-100">
              <span className="text-[10px] font-bold tracking-wider font-mono text-stone-400 uppercase">Long-term Vision Map</span>
              <p className="text-xs text-stone-600 leading-relaxed font-sans">{aboutUs.vision}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-stone-900 via-stone-950 to-brand-950 text-white p-6 rounded-3xl space-y-4 border border-brand-500/10">
            <span className="text-xs font-bold font-mono tracking-widest text-brand-400 block uppercase">Experience Coordinates</span>
            <div className="text-sm font-bold text-white font-mono leading-relaxed">
              {aboutUs.experience}
            </div>
            <p className="text-[11px] text-stone-400 leading-relaxed">
              We operate strictly via rigid legal clearances. Our land development spans across Coimbatore, and premium coastal Sholinganallur zones in Chennai.
            </p>
          </div>
        </div>

        {/* Dynamic bottom secure contact form */}
        <div className="bg-white p-8 rounded-3xl border border-brand-100/60 shadow-lg space-y-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-stone-900 font-display">Request Soil Testing & Layout Coordinates</h3>
            <p className="text-xs text-stone-500">Provide details to mobilize civil site engineers to your location.</p>
          </div>

          {generalSuccess ? (
            <div className="p-6 bg-stone-900 border border-brand-500 text-brand-100 rounded-2xl text-center space-y-2">
              <ShieldCheck className="w-10 h-10 text-brand-500 mx-auto animate-bounce" />
              <h4 className="font-bold text-sm font-display">Soil Dispatch Consultation Request Registered!</h4>
              <p className="text-[11px] text-stone-400">Our land coordinator has locked this site request. Expect dual hotline call shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleGeneralSubmit} className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-stone-600 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={generalName}
                    onChange={(e) => setGeneralName(e.target.value)}
                    placeholder="E.g., Ramesh Kumar"
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Mobile Hotline Phone *</label>
                    <input
                      type="tel"
                      required
                      value={generalPhone}
                      onChange={(e) => setGeneralPhone(e.target.value)}
                      placeholder="+91 98427 1XXXX"
                      className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white transition-all font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-600 block mb-1">Email Node *</label>
                    <input
                      type="email"
                      required
                      value={generalEmail}
                      onChange={(e) => setGeneralEmail(e.target.value)}
                      placeholder="ramesh@gmail.com"
                      className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white transition-all font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-stone-600 block mb-1">Specific Queries / Legal details needed</label>
                  <textarea
                    rows={3}
                    value={generalMsg}
                    onChange={(e) => setGeneralMsg(e.target.value)}
                    placeholder="E.g., Detail specs on Coimbatore Saravanampatti land clearances..."
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 hover:bg-stone-850 text-white font-bold py-3 rounded-xl text-xs transition-all duration-200 shadow hover:shadow-md flex items-center justify-center gap-1"
              >
                Request site analysis callback
              </button>
            </form>
          )}

          <div className="pt-4 border-t border-stone-100 flex flex-col gap-3.5 text-xs text-stone-600 font-medium">
            <span className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>{aboutUs.address}</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-600" />
                <span>{dualPhones[0]}</span>
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-600" />
                <span>{aboutUs.email}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-white border-t border-stone-900 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-brand-100 font-display">{aboutUs.companyName}</h3>
            <p className="text-xs text-stone-400">© 2026 Sri Amman Builders. South India's premium structural enterprise. All rights reserved.</p>
          </div>
          <div className="flex gap-4 text-xs font-mono text-stone-500">
            <span>License: DTCP South-6029B</span>
            <span>•</span>
            <button 
              onClick={() => setShowAdminLogin(true)}
              className="hover:underline text-brand-400 font-bold"
            >
              Control Portal Login
            </button>
          </div>
        </div>
      </footer>

      {/* INQUIRY LIGHT MODAL */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        interestType={selectedInquiryType}
        interestItemName={selectedItemName}
        onSendInquiry={handleCreateInquiry}
      />

      {/* ADMIN INLINE CHALLENGE MODAL */}
      {showAdminLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-md" onClick={() => setShowAdminLogin(false)}></div>
          
          <div className="bg-white rounded-2xl shadow-xl relative w-full max-w-sm border border-stone-200 overflow-hidden z-10 animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="bg-stone-900 text-white p-5 flex items-center gap-3">
              <div className="p-2 bg-brand-500/10 text-brand-400 rounded-lg">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-brand-100 font-display text-sm">Amman System Credentials</h3>
                <p className="text-[10px] text-stone-400">Bypass input: enter standard password or leave blank.</p>
              </div>
            </div>

            <form onSubmit={handleAdminVerify} className="p-5 space-y-4">
              <div className="text-xs text-stone-500">
                Authorized administrators can manage active lists of lands/plots, residential villas, grand projects, and view user phone messages or dual hotlines.
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-600 block mb-1">Enter Master Passcode</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                  <input
                    type="password"
                    value={loginPasscode}
                    onChange={(e) => setLoginPasscode(e.target.value)}
                    placeholder="E.g., admin (or leave empty)"
                    className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 font-medium focus:bg-white transition-all font-mono"
                  />
                </div>
                {loginError && (
                  <p className="text-[10px] text-red-600 font-semibold mt-1.5">{loginError}</p>
                )}
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAdminLogin(false)}
                  className="w-1/2 bg-stone-100 hover:bg-stone-200 text-stone-700 py-2 rounded-xl text-xs font-bold transition-all"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-stone-900 hover:bg-stone-800 text-brand-100 font-bold py-2 rounded-xl text-xs transition-all shadow"
                >
                  Access Console
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
