import React, { useState } from 'react';
import { Menu, X, Landmark, Sliders, ShieldAlert, Phone, MapPin, Building2 } from 'lucide-react';

interface NavbarProps {
  companyName: string;
  phone: string;
  onOpenAdmin: () => void;
  isAdminActive: boolean;
}

export default function Navbar({ companyName, phone, onOpenAdmin, isAdminActive }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const firstPhone = phone.split(',')[0].trim();

  return (
    <nav className="sticky top-0 z-40 bg-stone-950/95 backdrop-blur-md border-b border-stone-900 text-white">
      {/* Mini top notification ribbon */}
      <div className="bg-brand-500 text-stone-950 py-1.5 px-4 text-[11px] font-mono font-semibold flex justify-between items-center select-none uppercase tracking-wider">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 bg-stone-950 rounded-full animate-ping"></span>
          <span>DTCP approved layout plots and rigid RCC framed structural engineering solutions</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="flex items-center gap-1">📞 dual hotline: {firstPhone}</span>
          <span className="flex items-center gap-1">📍 HQ: Dr. Radhakrishnan Rd, Tatabad, Coimbatore</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="p-1.5 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg text-stone-950 font-black leading-none font-display">
              <Landmark className="w-5 h-5 text-stone-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-bold text-base sm:text-lg tracking-tight font-display text-white">
                {companyName}
              </span>
              <span className="text-[9px] font-mono tracking-widest text-brand-500 uppercase block leading-tight">
                premium civic enterprise
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollSection('lands-section')}
              className="text-stone-300 hover:text-brand-400 text-xs font-semibold tracking-wide transition-colors"
            >
              Lands (Plots)
            </button>
            <button
              onClick={() => scrollSection('buildings-section')}
              className="text-stone-300 hover:text-brand-400 text-xs font-semibold tracking-wide transition-colors"
            >
              Villas & Buildings
            </button>
            <button
              onClick={() => scrollSection('projects-section')}
              className="text-stone-300 hover:text-brand-400 text-xs font-semibold tracking-wide transition-colors"
            >
              Projects Portfolio
            </button>
            <button
              onClick={() => scrollSection('about-section')}
              className="text-stone-300 hover:text-brand-400 text-xs font-semibold tracking-wide transition-colors"
            >
              Our History
            </button>
            <button
              onClick={() => scrollSection('cost-estimator')}
              className="bg-stone-900 border border-brand-500/30 hover:border-brand-500 text-brand-400 hover:bg-stone-850 px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5" />
              Civil Cost Estimator
            </button>
            <span className="h-4 w-px bg-stone-800"></span>
            
            <button
              onClick={onOpenAdmin}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-display transition shadow-md flex items-center gap-1.5 ${
                isAdminActive 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                  : 'bg-brand-500 hover:bg-brand-600 text-stone-950 font-bold'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              {isAdminActive ? 'Admin Console' : 'Admin Portal'}
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onOpenAdmin}
              className="bg-brand-500 hover:bg-brand-600 text-stone-950 p-2 rounded-lg text-xs font-bold"
              title="Admin Portal"
            >
              <ShieldAlert className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-300 hover:text-white p-1.5 rounded-lg hover:bg-stone-900 transition"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-stone-950 border-t border-stone-900 px-4 py-3 space-y-2.5">
          <button
            onClick={() => scrollSection('lands-section')}
            className="w-full text-left p-2 hover:bg-stone-900 rounded text-stone-300 hover:text-white text-xs font-medium block"
          >
            Lands & Plots Listing
          </button>
          <button
            onClick={() => scrollSection('buildings-section')}
            className="w-full text-left p-2 hover:bg-stone-900 rounded text-stone-300 hover:text-white text-xs font-medium block"
          >
            Villas & Buildings
          </button>
          <button
            onClick={() => scrollSection('projects-section')}
            className="w-full text-left p-2 hover:bg-stone-900 rounded text-stone-300 hover:text-white text-xs font-medium block"
          >
            Projects Portfolio
          </button>
          <button
            onClick={() => scrollSection('about-section')}
            className="w-full text-left p-2 hover:bg-stone-900 rounded text-stone-300 hover:text-white text-xs font-medium block"
          >
            About Sri Amman Builders
          </button>
          <button
            onClick={() => scrollSection('cost-estimator')}
            className="w-full text-left p-2.5 bg-brand-500/10 hover:bg-brand-500/20 rounded text-brand-400 text-xs font-bold flex items-center gap-2"
          >
            <Sliders className="w-4 h-4" />
            Civil Cost Estimator
          </button>
        </div>
      )}
    </nav>
  );
}
