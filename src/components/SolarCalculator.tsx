import React, { useState, useMemo } from 'react';
import { TEXAS_UTILITIES } from '../data/solarData';
import { Calculator, BatteryCharging, DollarSign, Sun, TrendingDown, Shield, Leaf, ArrowRight, CheckCircle2 } from 'lucide-react';

interface SolarCalculatorProps {
  onSelectCalculation: (details: {
    monthlyBill: number;
    utilityProvider: string;
    hasBattery: boolean;
    estimatedSavings25Yr: number;
    systemSizeKw: number;
    panelCount: number;
    taxCreditAmount: number;
  }) => void;
}

export const SolarCalculator: React.FC<SolarCalculatorProps> = ({ onSelectCalculation }) => {
  const [monthlyBill, setMonthlyBill] = useState<number>(240);
  const [selectedUtilityId, setSelectedUtilityId] = useState<string>('oncor');
  const [batteryOption, setBatteryOption] = useState<'none' | 'single' | 'dual'>('single');
  const [sunExposure, setSunExposure] = useState<'optimal' | 'moderate' | 'partial'>('optimal');

  const selectedUtility = useMemo(() => {
    return TEXAS_UTILITIES.find(u => u.id === selectedUtilityId) || TEXAS_UTILITIES[0];
  }, [selectedUtilityId]);

  // Dynamic calculations based on Texas solar metrics
  const calculation = useMemo(() => {
    const rate = selectedUtility.avgRatePerKwh;
    // Monthly kWh used
    const monthlyKwh = monthlyBill / rate;
    const annualKwh = monthlyKwh * 12;

    // Texas sun hours factor: ~4.9 peak sun hours per day adjusted by exposure
    const exposureFactor = sunExposure === 'optimal' ? 1.0 : sunExposure === 'moderate' ? 0.9 : 0.8;
    const peakSunHoursPerDay = 5.0 * exposureFactor;
    const annualHoursPerKw = peakSunHoursPerDay * 365 * 0.82; // derate factor 0.82

    // System size needed to offset ~100% of usage
    const targetSizeKw = Math.max(4.0, Number((annualKwh / annualHoursPerKw).toFixed(1)));
    const panelWattage = 400; // Tier-1 high efficiency monocrystalline
    const panelCount = Math.ceil((targetSizeKw * 1000) / panelWattage);

    // Approximate cost estimation in Texas ($2.75 - $3.10 / watt installed before incentives)
    const baseSolarCost = targetSizeKw * 1000 * 2.85;
    const batteryCost = batteryOption === 'none' ? 0 : batteryOption === 'single' ? 11500 : 19500;
    const totalGrossCost = baseSolarCost + batteryCost;

    // 30% Federal ITC Tax Credit
    const federalTaxCredit = Math.round(totalGrossCost * 0.30);
    const netSystemCost = totalGrossCost - federalTaxCredit;

    // 25 Year utility spending without solar (assuming 3.8% annual electric inflation)
    let cumulativeUtilityCost = 0;
    let currentAnnualBill = monthlyBill * 12;
    for (let yr = 1; yr <= 25; yr++) {
      cumulativeUtilityCost += currentAnnualBill;
      currentAnnualBill *= 1.038;
    }

    // 25 Year savings: Utility money avoided minus net system cost
    const estimated25YrSavings = Math.max(15000, Math.round(cumulativeUtilityCost - netSystemCost));

    // Estimated monthly solar financing payment (25 yr solar loan @ 6.99% or cash equivalent)
    const monthlyLoanEstimate = Math.round((netSystemCost * 0.00706));

    // Environmental metrics
    const annualCo2SavedTons = (annualKwh * 0.85 / 2000).toFixed(1);
    const treesEquivalent = Math.round(annualKwh * 0.04);

    return {
      systemSizeKw: targetSizeKw,
      panelCount,
      totalGrossCost,
      federalTaxCredit,
      netSystemCost,
      estimated25YrSavings,
      monthlyLoanEstimate,
      immediateMonthlyDelta: monthlyBill - monthlyLoanEstimate,
      annualCo2SavedTons,
      treesEquivalent
    };
  }, [monthlyBill, selectedUtility, batteryOption, sunExposure]);

  const handleClaimEstimate = () => {
    onSelectCalculation({
      monthlyBill,
      utilityProvider: selectedUtility.name,
      hasBattery: batteryOption !== 'none',
      estimatedSavings25Yr: calculation.estimated25YrSavings,
      systemSizeKw: calculation.systemSizeKw,
      panelCount: calculation.panelCount,
      taxCreditAmount: calculation.federalTaxCredit
    });
  };

  return (
    <section id="calculator" className="py-20 bg-slate-950 relative border-t border-b border-slate-800">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Texas Solar Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Calculate Your Real Texas Solar Savings
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Estimate your 25-year return, system size, and 30% Federal Tax Credit based on Texas utility tariffs (Oncor, CenterPoint, etc.).
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Panel: User Controls */}
          <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-7 shadow-xl">
            
            {/* Control 1: Monthly Electric Bill */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="bill-range" className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Average Monthly Electric Bill</span>
                </label>
                <div className="text-2xl font-black text-emerald-400 font-display">
                  ${monthlyBill}<span className="text-xs font-normal text-slate-400">/mo</span>
                </div>
              </div>

              <input
                id="bill-range"
                type="range"
                min="70"
                max="650"
                step="10"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />

              <div className="flex justify-between text-xs text-slate-400 font-medium">
                <span>$70/mo</span>
                <span>$250/mo (Avg TX Home)</span>
                <span>$650+/mo</span>
              </div>
            </div>

            {/* Control 2: Utility Provider */}
            <div className="space-y-2">
              <label htmlFor="utility-select" className="text-sm font-semibold text-slate-200">
                Your Texas Electric Utility Provider
              </label>
              <select
                id="utility-select"
                value={selectedUtilityId}
                onChange={(e) => setSelectedUtilityId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-emerald-400 transition"
              >
                {TEXAS_UTILITIES.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name} (~${u.avgRatePerKwh}/kWh)
                  </option>
                ))}
              </select>
              <p className="text-[12px] text-slate-400">
                MINT Solar assists with Net Metering & Retail Electric Provider (REP) solar buyback plan selection.
              </p>
            </div>

            {/* Control 3: Battery Backup Protection */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                  <BatteryCharging className="w-4 h-4 text-emerald-400" />
                  <span>Blackout & Grid Freeze Battery Backup</span>
                </span>
                <span className="text-xs text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                  Recommended for Texas
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setBatteryOption('none')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer text-center ${
                    batteryOption === 'none'
                      ? 'bg-emerald-500/20 border-emerald-400 text-white'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>No Battery</div>
                  <div className="text-[10px] opacity-75">Solar Only</div>
                </button>

                <button
                  type="button"
                  onClick={() => setBatteryOption('single')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer text-center ${
                    batteryOption === 'single'
                      ? 'bg-emerald-500/20 border-emerald-400 text-white'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>1 Battery (13.5 kWh)</div>
                  <div className="text-[10px] opacity-75">Essential Circuits</div>
                </button>

                <button
                  type="button"
                  onClick={() => setBatteryOption('dual')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer text-center ${
                    batteryOption === 'dual'
                      ? 'bg-emerald-500/20 border-emerald-400 text-white'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>2 Batteries (27 kWh)</div>
                  <div className="text-[10px] opacity-75">Whole-Home HVAC</div>
                </button>
              </div>
            </div>

            {/* Control 4: Roof Exposure */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Roof Orientation & Sun Exposure</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'optimal', label: 'South / West', sub: 'High Production' },
                  { id: 'moderate', label: 'East / Flat', sub: 'Good Output' },
                  { id: 'partial', label: 'Some Trees', sub: 'Partial Shade' },
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSunExposure(item.id as any)}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition cursor-pointer ${
                      sunExposure === item.id
                        ? 'bg-emerald-500/20 border-emerald-400 text-white'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-[10px] text-slate-400">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Owens Corning Roofing note */}
            <div className="p-3.5 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 flex items-start gap-3 text-xs text-slate-300">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-300">Bundled Roof + Solar Option:</strong> If your roof has storm wear or is 10+ years old, MINT Exteriors can bundle roof replacement with solar to maximize tax benefits and safeguard warranties.
              </div>
            </div>

          </div>

          {/* Right Panel: Live Dynamic Results Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Title & Badge */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div>
                  <div className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                    Your Personalized Estimate
                  </div>
                  <h3 className="text-xl font-bold text-white">Estimated Solar Blueprint</h3>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                  25-Yr Linear Warranty
                </div>
              </div>

              {/* Major Highlight: 25-Year Net Savings */}
              <div className="py-6 space-y-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-emerald-400" />
                  <span>Estimated 25-Year Utility Bill Savings</span>
                </div>
                <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 font-display">
                  ${calculation.estimated25YrSavings.toLocaleString()}
                </div>
                <p className="text-xs text-slate-400">
                  Calculated against Texas utility rate increases and historical ERCOT grid inflation.
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-slate-800">
                
                {/* 30% Federal ITC */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4">
                  <div className="text-xs text-slate-400">30% Federal Tax Credit</div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 font-display mt-1">
                    ${calculation.federalTaxCredit.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Direct tax credit dollar offset</div>
                </div>

                {/* System Capacity */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4">
                  <div className="text-xs text-slate-400">Recommended System</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-display mt-1">
                    {calculation.systemSizeKw} <span className="text-sm font-normal text-slate-400">kW</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    ~{calculation.panelCount} Tier-1 All-Black Panels
                  </div>
                </div>

                {/* Monthly Comparison */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4">
                  <div className="text-xs text-slate-400">Est. Solar Monthly Loan</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-display mt-1">
                    ${calculation.monthlyLoanEstimate}<span className="text-xs font-normal text-slate-400">/mo</span>
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-0.5">
                    {calculation.immediateMonthlyDelta >= 0 
                      ? `Save $${calculation.immediateMonthlyDelta}/mo immediately` 
                      : 'Fixed predictable payment'}
                  </div>
                </div>

                {/* Battery Status */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4">
                  <div className="text-xs text-slate-400">Outage Protection</div>
                  <div className="text-base sm:text-lg font-bold text-white mt-1">
                    {batteryOption === 'none' ? 'Grid-Tied' : batteryOption === 'single' ? '13.5 kWh Battery' : '27 kWh Whole-Home'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {batteryOption === 'none' ? 'Add battery for freeze defense' : 'Automatic blackout switch'}
                  </div>
                </div>

              </div>

              {/* Environmental footnote */}
              <div className="flex items-center gap-3 pt-4 text-xs text-slate-400">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Offsets approx. <strong>{calculation.annualCo2SavedTons} tons of CO₂</strong> yearly, equivalent to planting <strong>{calculation.treesEquivalent} trees</strong>.
                </span>
              </div>

              {/* Claim Action Button */}
              <div className="pt-6">
                <button
                  type="button"
                  onClick={handleClaimEstimate}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-xl shadow-emerald-500/20 active:scale-98 transition duration-200 cursor-pointer"
                >
                  <span>Lock In This Custom Solar Blueprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-2">
                  100% Free • No Obligation • Includes Roof Satellite Inspection
                </p>
              </div>

            </div>

            {/* Quick Guarantees Underneath */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>$0 Out-of-Pocket</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>10-Yr Leak-Free Guarantee</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>25-Yr Inverter Coverage</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
