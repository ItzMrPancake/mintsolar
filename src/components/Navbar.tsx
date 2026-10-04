import React, { useState } from 'react';
import { Sun, Phone, Menu, X, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-emerald-950/80 border-b border-emerald-800/40 text-xs py-1.5 px-4 text-emerald-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              30% Federal ITC
            </span>
            <span className="hidden sm:inline">Save thousands on Texas solar + battery installations with the 2026 30% Tax Credit!</span>
            <span className="sm:hidden">30% Federal Tax Credit Active</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Owens Corning Preferred</span>
            </div>
            <a 
              href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
              className="hidden md:flex items-center gap-1 hover:text-emerald-300 font-semibold transition"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
                <Sun className="w-6 h-6 text-slate-950 animate-[spin_12s_linear_infinite]" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-300 rounded-full border-2 border-slate-950" />
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black tracking-tight text-white font-display">
                    MINT<span className="text-emerald-400">SOLAR</span>
                  </span>
                  <span className="hidden sm:inline-block text-[10px] tracking-wider uppercase font-semibold text-emerald-400/80 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/50">
                    TEXAS
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium tracking-tight">
                  Leave your property in <span className="text-emerald-300 font-semibold">MINT</span> condition
                </p>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
              <a href="#services" className="hover:text-emerald-400 transition-colors">Solutions</a>
              <a href="#calculator" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                <span>Savings Calculator</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </a>
              <a href="#mint-difference" className="hover:text-emerald-400 transition-colors">The MINT Difference</a>
              <a href="#texas-rights" className="hover:text-emerald-400 transition-colors">Texas Solar Rights</a>
              <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
              <a href="#faqs" className="hover:text-emerald-400 transition-colors">FAQs</a>
            </nav>

            {/* Header Right Action */}
            <div className="hidden sm:flex items-center gap-4">
              <a 
                href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                className="flex flex-col text-right group"
              >
                <span className="text-[11px] text-slate-400 group-hover:text-slate-300">Talk to a Texas Expert</span>
                <span className="text-sm font-bold text-white group-hover:text-emerald-400 flex items-center justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  {COMPANY_INFO.phone}
                </span>
              </a>

              <button
                onClick={onOpenQuoteModal}
                className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 transition-all shadow-md shadow-emerald-500/25 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Free Solar Assessment</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={onOpenQuoteModal}
                className="sm:hidden px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-400 text-slate-950"
              >
                Free Quote
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
            >
              Solar Solutions & Battery
            </a>
            <a 
              href="#calculator" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-emerald-400 hover:text-emerald-300"
            >
              Solar Savings Calculator
            </a>
            <a 
              href="#mint-difference" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
            >
              The MINT Difference & Roofing
            </a>
            <a 
              href="#texas-rights" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
            >
              Texas Solar Rights Law
            </a>
            <a 
              href="#projects" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
            >
              Recent Installations
            </a>
            <a 
              href="#faqs" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
            >
              FAQs
            </a>

            <div className="pt-3 border-t border-slate-800/80 space-y-3">
              <a 
                href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                className="flex items-center gap-2 text-emerald-400 font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full py-3 px-4 rounded-xl font-semibold text-center text-slate-950 bg-emerald-400 hover:bg-emerald-300 flex items-center justify-center gap-2"
              >
                <span>Request Free Solar Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
