import React, { useState, useMemo } from 'react';
import { Calculator, HelpCircle, HardHat, ShieldCheck, CheckSquare, Sparkles } from 'lucide-react';

interface CostEstimatorProps {
  onSumbitEstimationContact: (summary: string) => void;
}

export default function CostEstimator({ onSumbitEstimationContact }: CostEstimatorProps) {
  const [area, setArea] = useState<number>(1800);
  const [packageType, setPackageType] = useState<'standard' | 'premium' | 'luxury'>('premium');
  const [location, setLocation] = useState<'coimbatore' | 'chennai'>('coimbatore');
  const [flooring, setFlooring] = useState<'vitrified' | 'granite' | 'marble'>('granite');
  const [solarEnabled, setSolarEnabled] = useState<boolean>(false);
  const [smartHomeEnabled, setSmartHomeEnabled] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Estimation constants based on real South India building standards of Sri Amman Builders
  const packages = {
    standard: {
      name: 'Standard Civil Package',
      rate: 1750, // Rs per sq.ft
      steel: 'Jindal Panther / Fe500 standard',
      cement: 'Maha / Chettinad Cement grade',
      tiles: 'Kajaria Standard Ceramic',
      bath: 'Parryware Standard range',
      mainDoor: 'Padauk Wood sturdy entry'
    },
    premium: {
      name: 'Amman Royal Premium G + 2 Package',
      rate: 2200, // Rs per sq.ft
      steel: 'SAIL Premium High-Yield Steel TMT',
      cement: 'UltraTech High-Grade / ACC Gold concrete',
      tiles: 'Kajaria Double-Charged Vitrified (800x800)',
      bath: 'Jaguar / Hindware Premium single-lever hardware',
      mainDoor: 'Rich Premium Teak Wood main entrance'
    },
    luxury: {
      name: 'Amman Elite Ultra Luxury Manor',
      rate: 2850, // Rs per sq.ft
      steel: 'TATA Tiscon 550SD Premium Grade',
      cement: 'L&T premium / UltraTech weather-shield cement',
      tiles: 'Premium Italian Marble or Large Satin Slabs',
      bath: 'Kohler / Grohe premium thermostatic fittings',
      mainDoor: 'Heavy Teak Wood carved double entry doors with biometric digital lock'
    }
  };

  const calculatedCost = useMemo(() => {
    let ratePerSqft = packages[packageType].rate;
    
    // Flooring adjustment
    if (flooring === 'granite') ratePerSqft += 80;
    if (flooring === 'marble') ratePerSqft += 220;
    
    // Location adjustment (Chennai is denser and labor cost and permissions are slightly higher)
    const locationMultiplier = location === 'chennai' ? 1.12 : 1.0;
    
    let baseCost = area * ratePerSqft * locationMultiplier;
    
    // Additional features
    if (solarEnabled) baseCost += 180000; // 3kW Solar grid
    if (smartHomeEnabled) baseCost += 120000; // Complete automation system

    return Math.round(baseCost);
  }, [area, packageType, location, flooring, solarEnabled, smartHomeEnabled]);

  // Cost breakdowns percentage
  const breakdowns = [
    { name: 'CC/RCC Frame structure (Foundation, Pillar Steel & Concrete)', percentage: 42, color: 'bg-stone-800' },
    { name: 'Brickwork masonry & Interior/Exterior Plastering', percentage: 16, color: 'bg-stone-600' },
    { name: 'Teak Main door & Engineered UPVC Windows', percentage: 12, color: 'bg-amber-700' },
    { name: 'Flooring, Cladding & Tiling (including skirting)', percentage: 10, color: 'bg-brand-500' },
    { name: 'Plumbing, Water sumps and Sanitary Fixtures', percentage: 10, color: 'bg-amber-600' },
    { name: 'Concealed Finolex wiring + Modular switches', percentage: 10, color: 'bg-yellow-600' }
  ];

  const formattedTotalCost = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(calculatedCost);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const summaryText = `Estimator Inquiry: Package: ${packages[packageType].name}, Size: ${area}sq.ft, Location: ${location.toUpperCase()}, Total: ${formattedTotalCost}. Customer: ${name}, Phone: ${phone}`;
    onSumbitEstimationContact(summaryText);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
    }, 4000);
  };

  return (
    <div id="cost-estimator" className="bg-white rounded-3xl shadow-xl overflow-hidden border border-brand-100 max-w-5xl mx-auto">
      <div className="bg-gradient-to-r from-stone-950 via-stone-900 to-brand-900 p-8 text-white relative">
        <div className="absolute top-4 right-4 text-brand-500 flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest bg-stone-900/60 px-3 py-1 rounded-full border border-brand-500/30">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-500" />
          Live Estimation Engine
        </div>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-brand-500/20 text-brand-500 rounded-xl border border-brand-500/30">
            <Calculator className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-brand-100 font-display">Civil Construction Cost Estimator</h3>
            <p className="text-stone-400 text-sm mt-1">
              Select your specifications for real-time pricing breakdowns based on current South Indian material rates.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-stone-100">
        {/* Input Parameters panel */}
        <div className="p-8 space-y-6">
          <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-stone-500 mb-2">Configure Specifications</h4>
          
          {/* Area Slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-medium text-stone-700 flex items-center gap-1">
                Total Built-up Area
                <span className="text-xs font-normal text-stone-400">(Sq. Feet)</span>
              </label>
              <span className="bg-stone-100 font-mono text-xs font-bold text-stone-800 px-2 py-0.5 rounded">
                {area.toLocaleString()} Sq.Ft
              </span>
            </div>
            <input
              type="range"
              min="600"
              max="12000"
              step="100"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-1">
              <span>600 Sq.Ft (Standard Plot)</span>
              <span>12,000 Sq.Ft (Mega Manor)</span>
            </div>
          </div>

          {/* Civil Quality Package */}
          <div>
            <label className="text-sm font-medium text-stone-700 block mb-2">Civil Quality Package</label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(packages) as Array<keyof typeof packages>).map((pkgKey) => (
                <button
                  type="button"
                  key={pkgKey}
                  onClick={() => setPackageType(pkgKey)}
                  className={`p-3 text-left rounded-xl border transition-all duration-200 text-xs flex flex-col justify-between h-24 ${
                    packageType === pkgKey
                      ? 'border-brand-500 bg-brand-50/50 text-stone-900 ring-2 ring-brand-500/10'
                      : 'border-stone-200 hover:border-brand-500/30 text-stone-600 bg-white'
                  }`}
                >
                  <span className="font-bold block capitalize font-display">{pkgKey}</span>
                  <span className="text-[10px] text-stone-400 block line-clamp-2 mt-1">
                    {packages[pkgKey].steel.split(' ')[0]} + {packages[pkgKey].cement.split(' ')[0]}
                  </span>
                  <span className="font-mono mt-2 font-bold text-brand-700">
                    ₹{packages[pkgKey].rate}/sq.ft
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Building Site Location */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-stone-700 block mb-1.5">Site Location Zone</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value as 'coimbatore' | 'chennai')}
                className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 font-medium"
              >
                <option value="coimbatore">Coimbatore Region (Base Rate)</option>
                <option value="chennai">Chennai Municipal Area (+12% Density)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-stone-700 block mb-1.5">Flooring Finished Premium</label>
              <select
                value={flooring}
                onChange={(e) => setFlooring(e.target.value as 'vitrified' | 'granite' | 'marble')}
                className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 font-medium"
              >
                <option value="vitrified">Kajaria Vitrified Slabs</option>
                <option value="granite">Elite Polished Granite (+₹80/sq.ft)</option>
                <option value="marble">Royal Italian Marble (+₹220/sq.ft)</option>
              </select>
            </div>
          </div>

          {/* Premium Add-ons toggle */}
          <div>
            <label className="text-sm font-medium text-stone-700 block mb-2">Sustainable & Smart Options</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 rounded-xl border border-stone-100 hover:bg-stone-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={solarEnabled}
                  onChange={(e) => setSolarEnabled(e.target.checked)}
                  className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4 accent-brand-500"
                />
                <div className="text-xs">
                  <span className="font-bold text-stone-800 block">Deploy 3kW Grid Solar Solution (+₹1,80,000)</span>
                  <span className="text-stone-400 block">Includes premium mono-crystalline panels and structural mount.</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-xl border border-stone-100 hover:bg-stone-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={smartHomeEnabled}
                  onChange={(e) => setSmartHomeEnabled(e.target.checked)}
                  className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4 accent-brand-500"
                />
                <div className="text-xs">
                  <span className="font-bold text-stone-800 block">Integrated Smart Home Hub (+₹1,20,000)</span>
                  <span className="text-stone-400 block">Biometric smart-locks, automated scene-control, energy sensors.</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Real-time output breakdown & lead submission */}
        <div className="p-8 bg-stone-50/50 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-stone-500 mb-4">Estimated Budget Summary</h4>
            
            <div className="bg-white p-5 rounded-2xl border border-brand-100/50 shadow-sm mb-6 text-center">
              <span className="text-xs font-semibold text-stone-400 tracking-wide uppercase block">Total Turnkey Handover Estimate</span>
              <div className="text-3xl font-bold text-stone-900 mt-1 font-display tracking-tight text-brand-700">
                {formattedTotalCost}
              </div>
              <div className="text-[10px] font-mono text-stone-400 mt-1 bg-stone-50 rounded px-2.5 py-1 inline-block">
                ~ ₹{Math.round(calculatedCost / area).toLocaleString()} per Sq.Ft construction cost
              </div>
            </div>

            {/* Custom visual breakdown representation */}
            <div className="space-y-3 mb-6">
              <div className="text-[11px] font-bold text-stone-600 uppercase tracking-widest block font-mono">Structural Component Allocation</div>
              <div className="space-y-2.5">
                {breakdowns.map((b) => {
                  const val = Math.round(calculatedCost * (b.percentage / 100));
                  return (
                    <div key={b.name} className="text-xs">
                      <div className="flex justify-between text-stone-600 text-[10px] font-medium mb-1">
                        <span className="truncate max-w-[240px]">{b.name}</span>
                        <span className="font-mono font-bold text-stone-800 whitespace-nowrap">{formatCurrency(val)} ({b.percentage}%)</span>
                      </div>
                      <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full ${b.color}`} style={{ width: `${b.percentage}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Technical Highlights box */}
            <div className="bg-stone-100/60 p-4 rounded-xl text-xs text-stone-600 space-y-2.5 border border-stone-200/50 mb-7">
              <span className="font-bold text-stone-800 block uppercase font-mono text-[10px] tracking-wider flex items-center gap-1">
                <HardHat className="w-3.5 h-3.5 text-brand-600" />
                Material Guarantee Standards
              </span>
              <ul className="space-y-1 text-[11px] list-disc pl-4 text-stone-500">
                <li>Steel: <span className="font-semibold text-stone-700">{packages[packageType].steel}</span></li>
                <li>Cement Code: <span className="font-semibold text-stone-700">{packages[packageType].cement}</span></li>
                <li>Tiling Grade: <span className="font-semibold text-stone-700">{packages[packageType].tiles}</span></li>
                <li>Plumbing Fittings: <span className="font-semibold text-stone-700">{packages[packageType].bath}</span></li>
              </ul>
            </div>
          </div>

          {/* Quick Lead Capture */}
          <div className="mt-4 pt-4 border-t border-stone-200">
            {submitted ? (
              <div className="bg-stone-900 border border-brand-500 text-brand-100 p-4 rounded-xl text-center flex flex-col items-center justify-center gap-2">
                <ShieldCheck className="w-8 h-8 text-brand-500 animate-bounce" />
                <span className="text-sm font-bold font-display">Estimator Quote Locked!</span>
                <span className="text-[11px] text-stone-400">Our senior engineering dispatcher will contact you within 2 working hours.</span>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3">
                <div className="text-xs font-bold text-stone-800 block">Lock this quote with our Structural Engineers</div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-white border border-stone-200 text-xs px-3 py-2 rounded-lg w-full"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone (e.g., +91...)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-white border border-stone-200 text-xs px-3 py-2 rounded-lg w-full"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-stone-900 hover:bg-stone-850 text-white hover:text-brand-100 py-2 rounded-lg text-xs font-bold transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-1.5"
                >
                  <CheckSquare className="w-3.5 h-3.5" />
                  Request Professional Soil & Site Survey Call
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
