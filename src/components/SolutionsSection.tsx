import React, { useState } from 'react';
import { Home, Building2, BatteryCharging, Hammer, ShieldAlert, Sparkles, Check, ArrowRight, Zap } from 'lucide-react';

interface SolutionsSectionProps {
  onOpenQuoteModal: () => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onOpenQuoteModal }) => {
  const [activeTab, setActiveTab] = useState<'residential' | 'commercial' | 'battery' | 'roofing' | 'services'>('residential');

  const solutions = {
    residential: {
      title: 'Residential Solar Systems',
      subtitle: 'Tailored specifically for Texas homes to neutralize high summer electric bills.',
      image: '/src/assets/images/mint_solar_hero_1791082084283.jpg',
      badge: 'Most Popular',
      stats: [
        { label: 'Power Warranty', value: '25–30 Years' },
        { label: 'Workmanship', value: '10 Years' },
        { label: 'Avg. Bill Drop', value: '80–100%' },
        { label: 'Tax Credit', value: '30% Federal ITC' },
      ],
      description: 'MINT Solar installs tier-1 monocrystalline black-on-black panels designed for maximum heat tolerance and efficiency in blazing Texas summers. We design every system from satellite roof scans to maximize aesthetic symmetry, curb appeal, and year-round energy harvest.',
      features: [
        'Tier-1 all-black panels with high temperature coefficients for extreme Texas heat',
        'Advanced microinverter architecture: each panel operates independently for maximum yield',
        '24/7 mobile app to track energy production, grid export, and real-time usage',
        'Zero out-of-pocket financing with fixed monthly payments lower than typical utility costs',
        'Turnkey permitting with your local Texas municipality and electric utility (Oncor, CenterPoint, etc.)'
      ]
    },
    commercial: {
      title: 'Commercial Solar & Carports',
      subtitle: 'Turn unused rooftops and parking spaces into cash-flow-generating clean energy assets.',
      image: '/src/assets/images/commercial_solar_1791082094793.jpg',
      badge: 'High ROI & Tax Depreciation',
      stats: [
        { label: 'Payback Period', value: '3–5 Years' },
        { label: 'Tax Write-off', value: 'MACRS + Section 179' },
        { label: 'Federal ITC', value: '30% Credit' },
        { label: 'Demand Offset', value: 'Peak Shaving' },
      ],
      description: 'Commercial facilities, warehouses, churches, and agricultural buildings face brutal peak-demand electrical charges in Texas. MINT Solar engineers commercial-grade rooftop arrays and solar parking canopies that protect vehicles from hail while slashing operating expenditures.',
      features: [
        'Commercial solar arrays for flat roofs, metal standing seam roofs, and solar shade carports',
        'Massive tax shields: Combine the 30% Federal ITC with 1-Year Bonus Depreciation (MACRS)',
        'Significant reduction of costly ERCOT peak transmission and demand penalties',
        'Engineered structural stamps and comprehensive commercial electrical load analysis',
        'Commercial PPA, operating lease, or capital loan financing structures'
      ]
    },
    battery: {
      title: 'Whole-Home Battery Storage',
      subtitle: 'Instant automatic backup when the Texas grid freezes or suffers summer outages.',
      image: '/src/assets/images/battery_storage_1791082103736.jpg',
      badge: 'ERCOT Grid Defense',
      stats: [
        { label: 'Switchover Time', value: '< 20 Milliseconds' },
        { label: 'Battery Chemistry', value: 'Safe Lithium Iron (LFP)' },
        { label: 'App Control', value: 'Storm Watch Mode' },
        { label: 'Warranty', value: '10–15 Years' },
      ],
      description: 'Texas weather is unpredictable — from sub-zero winter grid freezes to severe thunderstorm lines. Our battery backup installations (including Tesla Powerwall 3 and Enphase IQ Battery 5P) store surplus solar power generated during the day to keep your AC, refrigerator, lights, and medical devices powered through any blackout.',
      features: [
        'Instantaneous automatic transfer: your lights won’t even flicker when the grid drops',
        'Smart Storm Watch technology automatically pre-charges batteries ahead of severe Texas storms',
        'Scalable storage capacity from 13.5 kWh to 40+ kWh for complete multi-day whole-home resilience',
        'Solar self-consumption mode to dodge peak Time-of-Use utility rate spikes',
        'Clean wall-mounted installation that maintains a tidy, organized garage space'
      ]
    },
    roofing: {
      title: 'Integrated Roofing + Solar Synergy',
      subtitle: 'The MINT Exteriors advantage: Owens Corning Preferred roofing and solar under one contract.',
      image: '/src/assets/images/roof_solar_install_1791082113665.jpg',
      badge: 'Unique Sister Co. Guarantee',
      stats: [
        { label: 'Owens Corning', value: 'Preferred Partner' },
        { label: 'Leak Guarantee', value: '100% Penetration Safe' },
        { label: 'Bundle Financing', value: 'Single Payment' },
        { label: 'Roof Lifespan', value: '30–50 Years' },
      ],
      description: 'Never let an unvetted solar contractor compromise your roof. Through our sister company, MINT Exteriors, we inspect, repair, or replace your roof shingles or metal decking before solar installation. Your roof warranty and solar warranties stay completely protected with one responsible team.',
      features: [
        'Pre-install structural roof integrity and decking moisture inspection',
        'Owens Corning Duration® architectural shingles built to resist 130 mph winds and hail',
        'Patented leak-proof mounting hardware with watertight flashing boots and marine-grade sealant',
        'Potential tax credit optimization: Certain roof work required for solar may qualify under ITC guidance',
        'One single contractor to call for both roof maintenance and solar performance'
      ]
    },
    services: {
      title: 'Solar Removal & Reinstall (R&R) + Care',
      subtitle: 'Expert detachment, storm damage restoration, and system optimization.',
      image: '/src/assets/images/roof_solar_install_1791082113665.jpg',
      badge: 'Certified Technicians',
      stats: [
        { label: 'Safe Detach', value: '1–2 Days' },
        { label: 'Secure Storage', value: 'Safe On-Site / Warehouse' },
        { label: 'Insurance Work', value: 'Itemized Hail Claims' },
        { label: 'Re-commission', value: 'Full Power Test' },
      ],
      description: 'Need your roof replaced following a Texas hailstorm? Already have solar panels installed by another company that went out of business? MINT Solar provides certified Solar Removal & Reinstallation (R&R) services, inverter swaps, and panel cleaning so your system stays at peak production.',
      features: [
        'Safe de-energization, detachment, labeling, and secure storage of solar modules during roof jobs',
        'Comprehensive insurance claim assistance for storm and hail roof replacements with solar',
        'Inverter replacements (SolarEdge, Enphase, SMA, Growatt, Fronius)',
        'MINT system health checkup: thermal imaging scan to detect micro-cracks or shading hotspots',
        'Critter guard installation to prevent pigeons and squirrels from nesting under panels'
      ]
    }
  };

  const current = solutions[activeTab];

  return (
    <section id="services" className="py-20 bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Turnkey Solar & Energy Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Engineered for Texas Weather & Texas Homes
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From single-family homes to large commercial facilities, MINT Solar provides comprehensive clean energy and roofing services under one roof.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-8 gap-2 no-scrollbar">
          {[
            { id: 'residential', label: 'Residential Solar', icon: Home },
            { id: 'battery', label: 'Battery Backup', icon: BatteryCharging },
            { id: 'roofing', label: 'Roofing + Solar Bundle', icon: Hammer },
            { id: 'commercial', label: 'Commercial & Carports', icon: Building2 },
            { id: 'services', label: 'Solar R&R & Care', icon: ShieldAlert },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 scale-102'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-emerald-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Solution Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{current.badge}</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                  {current.title}
                </h3>
                <p className="text-emerald-400 text-sm sm:text-base font-medium mt-1">
                  {current.subtitle}
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {current.description}
              </p>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-slate-800">
                {current.stats.map((s, idx) => (
                  <div key={idx} className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                    <div className="text-[11px] text-slate-400">{s.label}</div>
                    <div className="text-base font-extrabold text-white mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2.5">
                {current.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenQuoteModal}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-md shadow-emerald-500/20 active:scale-95 transition cursor-pointer"
                >
                  <span>Request Custom Proposal for {current.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right Image Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl group bg-slate-900">
                <img
                  src={current.image}
                  alt={current.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-103 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    MINT Standard Guarantee
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Installed by certified in-house crews. Zero subcontractors. Left in pristine condition.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
