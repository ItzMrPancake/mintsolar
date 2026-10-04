import React, { useState } from 'react';
import { Scale, Zap, ShieldAlert, BadgePercent, ChevronRight, HelpCircle } from 'lucide-react';

export const TexasSolarRights: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const rights = [
    {
      title: 'Texas Property Code § 202.010 (The Texas Solar Rights Law)',
      icon: Scale,
      summary: 'Texas state law strictly forbids HOAs and POAs from prohibiting property owners from installing solar energy systems.',
      details: 'Enacted to safeguard homeowner property rights, Texas Property Code § 202.010 ensures that Homeowners Associations cannot ban solar panels or impose aesthetic guidelines that decrease the system\'s energy production by more than 10%. MINT Solar supplies all engineering drawings, single-line schematics, and HOA compliance packets to make approval effortless.'
    },
    {
      title: 'Texas Deregulated Energy & 1-to-1 Solar Buyback',
      icon: Zap,
      summary: 'Sell excess electricity generated during sunny Texas days back to the grid for retail electric credits.',
      details: 'In deregulated transmission zones (Oncor, CenterPoint, TNMP, AEP), homeowners can pick among competitive Retail Electric Providers (REPs) offering solar buyback tariffs (such as Rhythm, Octopus Energy, TXU, and Chariot). During peak daylight hours, your excess kilowatt-hours flow to the grid and earn monetary bill credits.'
    },
    {
      title: 'ERCOT Grid Volatility & The Freeze Protection Imperative',
      icon: ShieldAlert,
      summary: 'Why battery storage has become essential infrastructure for North and Central Texas homes.',
      details: 'From catastrophic winter freeze events to record 105°F+ summer heat waves that strain the ERCOT grid, Texas homeowners frequently experience grid alerts and local substation outages. A MINT Solar array paired with battery backup ensures seamless electricity when public power fails.'
    },
    {
      title: '30% Federal Solar Investment Tax Credit (ITC)',
      icon: BadgePercent,
      summary: 'Deduct 30% of the entire solar and energy storage equipment cost directly from your federal tax liability.',
      details: 'The Federal Clean Energy Credit allows homeowners to take 30% of total project costs—including solar modules, inverters, racking, battery storage, and required roof preparation—as a direct dollar-for-dollar tax credit. Unused credits can even roll forward into subsequent tax years.'
    }
  ];

  return (
    <section id="texas-rights" className="py-20 bg-slate-900/60 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5" />
            <span>Texas Regulatory & Incentive Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Your Rights as a Texas Solar Owner
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Understand how Texas state statutes protect your right to go solar, how net metering buyback credits function, and how to maximize tax incentives.
          </p>
        </div>

        {/* Accordion / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rights.map((item, index) => {
            const Icon = item.icon;
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden cursor-pointer ${
                  isOpen 
                    ? 'bg-slate-950 border-emerald-500/60 shadow-xl shadow-emerald-950/40' 
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
                onClick={() => setActiveFaq(isOpen ? null : index)}
              >
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-white font-display">
                        {item.title}
                      </h3>
                    </div>
                    <div className={`p-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 transition-transform ${isOpen ? 'rotate-90 text-emerald-400' : ''}`}>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 font-medium">
                    {item.summary}
                  </p>

                  {isOpen && (
                    <div className="pt-4 border-t border-slate-800 text-xs sm:text-sm text-slate-400 leading-relaxed space-y-2 animate-in fade-in duration-200">
                      <p>{item.details}</p>
                      <div className="flex items-center gap-2 text-xs text-emerald-400 pt-2 font-semibold">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>MINT Solar handles all permitting, utility interconnects, and HOA paperwork for you.</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
