/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SolarCalculator } from './components/SolarCalculator';
import { SolutionsSection } from './components/SolutionsSection';
import { MintDifference } from './components/MintDifference';
import { TexasSolarRights } from './components/TexasSolarRights';
import { ProjectGallery } from './components/ProjectGallery';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { Phone, Sparkles, Sun } from 'lucide-react';
import { COMPANY_INFO } from './data/solarData';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedCalcData, setSelectedCalcData] = useState<{
    monthlyBill: number;
    utilityProvider: string;
    hasBattery: boolean;
    estimatedSavings25Yr: number;
    systemSizeKw: number;
    panelCount: number;
    taxCreditAmount: number;
  } | null>(null);

  const handleOpenQuoteModal = (calcData?: typeof selectedCalcData) => {
    if (calcData) {
      setSelectedCalcData(calcData);
    }
    setIsQuoteModalOpen(true);
  };

  const handleSelectCalculation = (details: {
    monthlyBill: number;
    utilityProvider: string;
    hasBattery: boolean;
    estimatedSavings25Yr: number;
    systemSizeKw: number;
    panelCount: number;
    taxCreditAmount: number;
  }) => {
    setSelectedCalcData(details);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Navigation */}
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />
        <SolarCalculator onSelectCalculation={handleSelectCalculation} />
        <SolutionsSection onOpenQuoteModal={() => handleOpenQuoteModal()} />
        <MintDifference />
        <TexasSolarRights />
        <ProjectGallery onOpenQuoteModal={() => handleOpenQuoteModal()} />
        <Testimonials />
        <FaqSection onOpenQuoteModal={() => handleOpenQuoteModal()} />
      </main>

      {/* Footer */}
      <Footer onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Interactive Free Solar Assessment & Blueprint Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialData={selectedCalcData}
      />

      {/* Floating Action Bar on Mobile / Desktop Quick Contact */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`}
          className="p-3.5 rounded-full bg-slate-900/90 text-emerald-400 border border-emerald-500/40 shadow-xl backdrop-blur-md hover:bg-slate-800 transition active:scale-95 flex items-center justify-center sm:hidden"
          aria-label="Call MINT Solar"
        >
          <Phone className="w-5 h-5" />
        </a>

        <button
          onClick={() => handleOpenQuoteModal()}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-bold text-xs sm:text-sm shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-slate-950" />
          <span>Get Free Solar Blueprint</span>
        </button>
      </div>

    </div>
  );
}
