import React, { useState } from 'react';
import { SOLAR_PROJECTS } from '../data/solarData';
import { MapPin, Zap, DollarSign, BatteryCharging, Check } from 'lucide-react';

interface ProjectGalleryProps {
  onOpenQuoteModal: () => void;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ onOpenQuoteModal }) => {
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial' | 'battery'>('all');

  const filteredProjects = SOLAR_PROJECTS.filter(project => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <span>Installed In Texas</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
              Recent MINT Solar Projects
            </h2>
            <p className="text-slate-400 text-base">
              Explore recent residential, commercial, and battery backup systems engineered and installed across Ellis County, Dallas, Fort Worth, and North Texas.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {[
              { id: 'all', label: 'All Installs' },
              { id: 'residential', label: 'Residential' },
              { id: 'battery', label: 'Battery Backup' },
              { id: 'commercial', label: 'Commercial' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-emerald-400 text-slate-950'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="bg-slate-900/70 border border-slate-800 rounded-3xl overflow-hidden hover:border-emerald-500/40 transition-all duration-300 group shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-104 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
                  
                  {/* Location badge */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-emerald-300 text-xs font-semibold border border-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{project.location}</span>
                  </div>

                  {/* System size badge */}
                  <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black shadow-lg">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{project.systemSizeKw} kW Array</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition font-display">
                    {project.title}
                  </h3>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-3 gap-3 py-3 border-y border-slate-800 text-xs">
                    <div>
                      <div className="text-slate-400">Panel Count</div>
                      <div className="font-bold text-white mt-0.5">{project.panelCount} Tier-1</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Est. Savings</div>
                      <div className="font-bold text-emerald-400 mt-0.5">${project.annualSavings.toLocaleString()}/yr</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Storage</div>
                      <div className="font-bold text-white mt-0.5 truncate">{project.batteryInfo || 'Grid-Tied'}</div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1.5">
                    {project.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={onOpenQuoteModal}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800/80 hover:bg-emerald-500 hover:text-slate-950 transition border border-slate-700/60 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Get A Similar System Quote</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
