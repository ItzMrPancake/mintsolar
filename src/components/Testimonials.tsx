import React from 'react';
import { TESTIMONIALS } from '../data/solarData';
import { Star, ShieldCheck, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900/60 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
            Real Texas Homeowners. Real MINT Results.
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Read what our neighbors in Waxahachie, Fort Worth, Midlothian, and Dallas have to say about their experience with MINT Solar.
          </p>

          {/* Quick Rating Badge */}
          <div className="inline-flex items-center gap-4 bg-slate-950 px-5 py-2.5 rounded-2xl border border-slate-800 shadow-md">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-xs text-slate-300 font-semibold">
              <span className="text-white font-bold">4.9 / 5.0 Rating</span> • BBB Accredited A+
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map(t => (
            <div
              key={t.id}
              className="bg-slate-950 border border-slate-800/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl hover:border-emerald-500/30 transition flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Top Row: Stars and Quote icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-emerald-500/20" />
                </div>

                {/* System pill */}
                <div className="inline-block text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">
                  {t.system}
                </div>

                {/* Quote Text */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    <span>{t.name}</span>
                    {t.verified && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/50">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified Owner
                      </span>
                    )}
                  </div>
                  <div className="text-slate-400">{t.city}</div>
                </div>
                <div className="text-slate-500 font-medium">{t.date}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
