import React from 'react';
import { Shield, Sparkles, CheckCircle2, ArrowRight, Zap, Calculator, Award, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-20 lg:pt-14 lg:pb-28">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-500/15 via-teal-500/5 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline and Call-to-actions */}
          <div className="lg:col-span-7 space-y-7">
            {/* Pill tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-medium">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Texas Premier Solar & Roofing Specialists</span>
              <span className="text-emerald-500/60">•</span>
              <span className="text-slate-300 font-normal">Waxahachie & DFW</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-display">
              Power Your Texas Home. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
                Protect Your Roof.
              </span> <br />
              Always In <span className="underline decoration-emerald-500 decoration-wavy decoration-2">MINT</span> Condition.
            </h1>

            {/* Supporting paragraph */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
              Say goodbye to volatile electric bills and ERCOT grid anxiety. MINT Solar combines tier-1 high-efficiency solar panels, whole-home battery backup, and Owens Corning certified roofing integrity — backed by our industry-leading 25–30 year warranty.
            </p>

            {/* Value checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span><strong>$0 Down</strong> financing with instant savings</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span><strong>30% Federal ITC</strong> tax credit guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span><strong>Owens Corning</strong> certified roofing guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span><strong>Texas Solar Rights Law</strong> HOA approval</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl font-bold text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-xl shadow-emerald-500/25 active:scale-98 cursor-pointer"
              >
                <span>Get Free Solar & Roof Estimate</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-base text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 transition-all cursor-pointer"
              >
                <Calculator className="w-5 h-5 text-emerald-400" />
                <span>Calculate Your Savings</span>
              </a>
            </div>

            {/* Local Trust Badges */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <div>
                  <div className="font-bold text-slate-200">BBB Accredited A+</div>
                  <div>Zero Compromise Quality</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="font-bold text-slate-200">25–30 Year Warranty</div>
                  <div>Panels, Inverters & Workmanship</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-teal-400" />
                <div>
                  <div className="font-bold text-slate-200">MINT Exteriors Sister Co.</div>
                  <div>Full Roof Integrity Guaranteed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with Real Generated Asset */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl shadow-emerald-950/50 group bg-slate-900">
              {/* Actual Generated Image with fallback */}
              <img
                src="/src/assets/images/mint_solar_hero_1791082084283.jpg"
                alt="Modern Texas home equipped with sleek black MINT Solar panels"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] transform group-hover:scale-102 transition duration-700"
              />

              {/* Gradient Overlay for card contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Floating Stat Badge 1: Top Right */}
              <div className="absolute top-4 right-4 bg-slate-950/85 backdrop-blur-md border border-emerald-500/40 rounded-xl p-3 shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Summer Peak Offset</div>
                  <div className="text-sm font-extrabold text-white">Up to 100% Net Zero</div>
                </div>
              </div>

              {/* Floating Stat Badge 2: Bottom Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-4">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Real MINT Installation</span>
                  </span>
                  <span>Waxahachie, TX</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <div className="text-base font-bold text-white">
                    Premium All-Black Monocrystalline
                  </div>
                  <div className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    25-Yr Inverter
                  </div>
                </div>
                <p className="text-xs text-slate-300 mt-1 line-clamp-1">
                  11.2 kW Array with seamless roof flashing and zero penetrations to living spaces.
                </p>
              </div>
            </div>

            {/* Ambient decorative halo */}
            <div className="absolute -bottom-6 -right-6 -z-10 w-full h-full rounded-3xl bg-gradient-to-tr from-emerald-600/20 to-teal-500/10 blur-xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
};
