import React from 'react';
import { ShieldCheck, Sparkles, Award, UserCheck, Wrench, FileCheck, Layers, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

export const MintDifference: React.FC = () => {
  return (
    <section id="mint-difference" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>The MINT Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Why Texas Homeowners Choose <span className="text-emerald-400">MINT Solar</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            We built MINT Solar to fix everything wrong with the solar industry: no aggressive door-to-door sales pressure, no rookie subcontractors, and zero roof damage.
          </p>
        </div>

        {/* Comparison: Ordinary Solar Companies vs. MINT Solar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Ordinary Solar Companies */}
          <div className="bg-rose-950/20 border border-rose-900/40 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3 text-rose-400 font-bold text-lg">
              <div className="w-9 h-9 rounded-xl bg-rose-950 border border-rose-800/80 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
              </div>
              <span>The Typical Solar Experience</span>
            </div>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-rose-500 font-bold mt-0.5">✕</span>
                <span><strong>Voids Your Roof Warranty:</strong> Drills indiscriminately into older shingles with no roofing background, leading to costly leaks after the first heavy Texas storm.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-500 font-bold mt-0.5">✕</span>
                <span><strong>Outsourced Subcontractors:</strong> Sales reps outsource your install to random 3rd party crews. When something breaks, everyone points fingers.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-500 font-bold mt-0.5">✕</span>
                <span><strong>Opaque Pricing & High-Pressure Pitch:</strong> Long 3-hour kitchen table presentations with confusing escalating interest rate gimmicks.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-500 font-bold mt-0.5">✕</span>
                <span><strong>Messy Property:</strong> Debris, zip-tie clippings, and metal shavings left scattered across lawns and flower beds.</span>
              </li>
            </ul>
          </div>

          {/* MINT Solar */}
          <div className="bg-gradient-to-b from-emerald-950/40 to-slate-900/90 border-2 border-emerald-500/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl shadow-emerald-950/40">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-emerald-400 font-bold text-lg">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-emerald-400" />
                </div>
                <span>The MINT Solar Experience</span>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-300 border border-emerald-500/30">
                MINT Condition Promise
              </span>
            </div>

            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Owens Corning Preferred Synergy:</strong> Powered by MINT Exteriors roofing professionals. We guarantee your roof decking is 100% sound, watertight, and covered under warranty.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>100% In-House Accountable Crews:</strong> Local Texas technicians handle design, city permitting, installation, and final utility sign-off.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Triple 25–30 Year Warranty:</strong> 25–30 year production warranty, 25-year inverter warranty, and 10-year roof penetration workmanship guarantee.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Pristine Property Cleanliness:</strong> Magnetic sweeps for screws, zero trash left behind, leaving your lawn and home in pristine MINT condition.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-display">Roofing First Philosophy</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              As an Owens Corning Preferred Contractor through MINT Exteriors, we never put solar over failing shingles. Bundle a new roof and solar into one low payment.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-display">25–30 Year Protection</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tier-1 solar modules backed by linear performance guarantees. If a microinverter or panel dips below specification, it is repaired or replaced at no cost.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-display">Texas Law & HOA Support</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We leverage Texas Property Code § 202.010 to legally protect your solar installation rights. We draft HOA submittals and utility interconnects.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-emerald-500/40 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-display">Family-First Care</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Headquartered right in Waxahachie, Texas. You get a dedicated local project manager’s direct cell phone number from site assessment to power activation.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
