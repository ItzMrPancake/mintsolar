import React from 'react';
import { Sun, Phone, Mail, MapPin, ShieldCheck, Clock, ArrowUp, Heart } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

interface FooterProps {
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs sm:text-sm">
      {/* Pre-footer Callout */}
      <div className="border-b border-slate-800/80 bg-gradient-to-r from-emerald-950/40 via-slate-950 to-teal-950/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                Ready to Leave Your Home in <span className="text-emerald-400">MINT</span> Condition?
              </h3>
              <p className="text-slate-400 text-sm mt-1 max-w-xl">
                Get a custom Texas solar & roof blueprint designed with 3D satellite imagery. No high-pressure sales reps.
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`}
                className="px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-emerald-500/50 text-white font-semibold text-xs sm:text-sm transition flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>
              <button
                onClick={onOpenQuoteModal}
                className="px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                Claim Free Proposal
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 font-black shadow-md shadow-emerald-500/20">
                <Sun className="w-5 h-5 text-slate-950" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-white font-display">
                  MINT<span className="text-emerald-400">SOLAR</span>
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              MINT Solar is a Texas clean energy company and sister subsidiary of MINT Exteriors, an Owens Corning Preferred Contractor. We install premium residential & commercial solar arrays, battery backup storage, and bundled roofing solutions.
            </p>

            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Owens Corning Preferred Partner • BBB Accredited A+</span>
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">Solutions</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-emerald-400 transition">Residential Solar</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition">Whole-Home Battery Storage</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition">Commercial & Carports</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition">Roofing + Solar Bundle</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition">Solar Detach & Reinstall (R&R)</a></li>
              <li><a href="#calculator" className="hover:text-emerald-400 transition">Texas Solar Savings Calculator</a></li>
            </ul>
          </div>

          {/* Column 3: Texas Resources */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">Texas Resources</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#texas-rights" className="hover:text-emerald-400 transition">Texas Solar Rights Law (HOA)</a></li>
              <li><a href="#texas-rights" className="hover:text-emerald-400 transition">ERCOT Grid & Outage Defense</a></li>
              <li><a href="#texas-rights" className="hover:text-emerald-400 transition">30% Federal ITC Tax Credit</a></li>
              <li><a href="#texas-rights" className="hover:text-emerald-400 transition">Net Metering & REP Buyback</a></li>
              <li><a href="#mint-difference" className="hover:text-emerald-400 transition">Owens Corning Roof Synergy</a></li>
              <li><a href="#faqs" className="hover:text-emerald-400 transition">Solar FAQs</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">Contact & Office</div>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} className="hover:text-white font-semibold text-emerald-300">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                <a href={`tel:${COMPANY_INFO.altPhone.replace(/[^0-9]/g, '')}`} className="hover:text-white">
                  Alt: {COMPANY_INFO.altPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-400 pt-1">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{COMPANY_INFO.hours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Service Areas Ribbon */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-xs">
          <div className="font-semibold text-slate-300 mb-2">Texas Service Communities:</div>
          <div className="flex flex-wrap gap-2 text-slate-400">
            {COMPANY_INFO.serviceAreas.map((area, idx) => (
              <span key={idx} className="bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} MINT Solar LLC. All Rights Reserved. Affiliated with MINT Exteriors.
          </div>
          <div className="flex items-center gap-4">
            <span>Official mintsolar.com portal</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
