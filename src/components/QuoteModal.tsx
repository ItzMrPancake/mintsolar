import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, Sun, Shield, Sparkles, Building, Home, BatteryCharging, Zap } from 'lucide-react';
import { TEXAS_UTILITIES, COMPANY_INFO } from '../data/solarData';
import { QuoteFormData } from '../types/solar';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    monthlyBill?: number;
    utilityProvider?: string;
    hasBattery?: boolean;
    estimatedSavings25Yr?: number;
    systemSizeKw?: number;
    panelCount?: number;
    taxCreditAmount?: number;
  } | null;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, initialData }) => {
  const [step, setStep] = useState<number>(1);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [formData, setFormData] = useState<QuoteFormData>({
    propertyType: 'residential',
    streetAddress: '',
    zipCode: '',
    monthlyBill: 240,
    utilityProvider: 'oncor',
    roofAge: '5-15',
    needsRoofAssessment: true,
    batteryBackup: 'yes-essentials',
    fullName: '',
    email: '',
    phone: '',
    notes: ''
  });

  // Populate from calculator if passed
  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        monthlyBill: initialData.monthlyBill || prev.monthlyBill,
        utilityProvider: initialData.utilityProvider || prev.utilityProvider,
        batteryBackup: initialData.hasBattery ? 'yes-essentials' : 'solar-only'
      }));
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="space-y-1 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Step {step} of 4
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs text-slate-400">Free Texas Solar & Roof Proposal</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white font-display">
                {step === 1 && 'Where is your property located?'}
                {step === 2 && 'Your Electric Usage & Utility'}
                {step === 3 && 'Roof Status & Battery Backup'}
                {step === 4 && 'Where should we send your blueprint?'}
              </h3>
            </div>

            {/* Step Progress Bar */}
            <div className="w-full bg-slate-800 h-1.5 rounded-full mb-8 overflow-hidden">
              <div 
                className="bg-emerald-400 h-full transition-all duration-300 rounded-full"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>

            {/* Form */}
            <form onSubmit={handleNext} className="space-y-6">
              
              {/* Step 1: Location & Property Type */}
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Property Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, propertyType: 'residential' })}
                        className={`flex items-center justify-center gap-2.5 p-3.5 rounded-2xl border text-sm font-semibold transition cursor-pointer ${
                          formData.propertyType === 'residential'
                            ? 'bg-emerald-500/20 border-emerald-400 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <Home className="w-4 h-4 text-emerald-400" />
                        <span>Single Family Home</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, propertyType: 'commercial' })}
                        className={`flex items-center justify-center gap-2.5 p-3.5 rounded-2xl border text-sm font-semibold transition cursor-pointer ${
                          formData.propertyType === 'commercial'
                            ? 'bg-emerald-500/20 border-emerald-400 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <Building className="w-4 h-4 text-emerald-400" />
                        <span>Commercial Facility</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Street Address
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 104 Meadow View Lane"
                      value={formData.streetAddress}
                      onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                    <p className="text-[11px] text-slate-400 mt-1">
                      Used to render 3D satellite roof plane angles and shade models.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Texas Zip Code
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 75165 (Waxahachie) or 76102 (Fort Worth)"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Bill & Utility */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-semibold text-slate-300">
                        Average Monthly Electric Bill
                      </label>
                      <span className="text-lg font-black text-emerald-400 font-display">
                        ${formData.monthlyBill}/mo
                      </span>
                    </div>
                    <input
                      type="range"
                      min="60"
                      max="700"
                      step="10"
                      value={formData.monthlyBill}
                      onChange={(e) => setFormData({ ...formData, monthlyBill: Number(e.target.value) })}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                      <span>$60</span>
                      <span>$250</span>
                      <span>$700+</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Electric Utility Provider
                    </label>
                    <select
                      value={formData.utilityProvider}
                      onChange={(e) => setFormData({ ...formData, utilityProvider: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400"
                    >
                      {TEXAS_UTILITIES.map(u => (
                        <option key={u.id} value={u.name}>{u.name}</option>
                      ))}
                      <option value="Other / Co-op">Other Texas Utility / Co-op</option>
                    </select>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                    <Zap className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Texas offers retail electric deregulation with buyback credits. We design your system to maximize credits during peak daytime generation.
                    </span>
                  </div>
                </div>
              )}

              {/* Step 3: Roof Age & Battery */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Approximate Roof Age
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        { id: 'under-5', label: 'Under 5 Years' },
                        { id: '5-15', label: '5 to 15 Years' },
                        { id: 'over-15', label: '15+ Years (Older)' },
                        { id: 'unsure', label: 'Not Sure / Needs Check' },
                      ].map(r => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, roofAge: r.id as any })}
                          className={`p-3 rounded-xl border text-center font-medium transition cursor-pointer ${
                            formData.roofAge === r.id
                              ? 'bg-emerald-500/20 border-emerald-400 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/50 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs text-slate-200">
                      <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Include Free Owens Corning Roof Inspection with Solar Assessment</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formData.needsRoofAssessment}
                      onChange={(e) => setFormData({ ...formData, needsRoofAssessment: e.target.checked })}
                      className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Battery Storage (Grid Outage & Winter Freeze Defense)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      {[
                        { id: 'yes-essentials', label: 'Essential Circuits', sub: 'Lights, Fridge, Internet' },
                        { id: 'yes-whole-home', label: 'Whole-Home Power', sub: 'Includes HVAC / AC' },
                        { id: 'solar-only', label: 'Solar Only', sub: 'Standard Grid Tied' },
                      ].map(b => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, batteryBackup: b.id as any })}
                          className={`p-3 rounded-xl border text-left font-medium transition cursor-pointer ${
                            formData.batteryBackup === b.id
                              ? 'bg-emerald-500/20 border-emerald-400 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className="font-semibold text-white">{b.label}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{b.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact Information */}
              {step === 4 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Smith"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Phone Number (For Proposal Verification)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. (214) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Email Address (Where to send 3D Blueprint PDF)
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
                    <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>We respect your privacy. No spam. You deal strictly with our local Texas team.</span>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : <div />}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-lg shadow-emerald-500/20 active:scale-95 transition cursor-pointer ml-auto"
                >
                  <span>{step === 4 ? 'Generate My Free Blueprint' : 'Continue'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/10">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                Assessment Request Confirmed
              </span>
              <h3 className="text-2xl font-extrabold text-white font-display">
                Thank You, {formData.fullName || 'Neighbor'}!
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Your preliminary solar assessment for <strong>{formData.streetAddress || 'your property'}</strong> is being compiled using our high-resolution Texas solar irradiance models.
              </p>
            </div>

            {/* Simulated Blueprint Card */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 text-left text-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 font-bold text-white">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  MINT Blueprint Preview
                </span>
                <span className="text-slate-400">Waxahachie Branch</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-slate-300">
                <div>
                  <span className="text-slate-500 block">Estimated System</span>
                  <span className="font-semibold text-white">
                    {initialData?.systemSizeKw || (formData.monthlyBill > 250 ? '11.4 kW' : '8.6 kW')} Tier-1 All-Black
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">30% Federal ITC</span>
                  <span className="font-semibold text-emerald-400">
                    ${initialData?.taxCreditAmount?.toLocaleString() || '7,200+'} Tax Credit
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Roof Integrity</span>
                  <span className="font-semibold text-white">
                    {formData.needsRoofAssessment ? 'Owens Corning Inspection Included' : 'Standard Flush Mounting'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Grid Outage Defense</span>
                  <span className="font-semibold text-white">
                    {formData.batteryBackup === 'solar-only' ? 'Grid-Tied' : 'Smart Battery Included'}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400">
              One of our local Ellis County advisors will follow up shortly at <strong>{formData.phone || formData.email}</strong>. If you need urgent assistance, call us directly at <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} className="text-emerald-400 underline">{COMPANY_INFO.phone}</a>.
            </p>

            <button
              onClick={resetAndClose}
              className="px-8 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition cursor-pointer"
            >
              Done & Return to Site
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
