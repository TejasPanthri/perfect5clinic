import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { TREATMENTS } from '../data';
import { Treatment } from '../types';

interface TreatmentsProps {
  onBookTreatment: (treatmentId: string) => void;
}

export const Treatments: React.FC<TreatmentsProps> = ({ onBookTreatment }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'skin' | 'hair' | 'aesthetic'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTreatmentId, setExpandedTreatmentId] = useState<string | null>(null);

  const tabs = [
    { id: 'all', label: 'All Services', count: TREATMENTS.length, icon: 'Stars' },
    { id: 'skin', label: 'Skin Science', count: TREATMENTS.filter(t => t.category === 'skin').length, icon: 'Sparkles' },
    { id: 'hair', label: 'Hair Vitality', count: TREATMENTS.filter(t => t.category === 'hair').length, icon: 'TrendingUp' },
    { id: 'aesthetic', label: 'Aesthetic Artistry', count: TREATMENTS.filter(t => t.category === 'aesthetic').length, icon: 'Award' }
  ];

  // Filter logic
  const filteredTreatments = useMemo(() => {
    return TREATMENTS.filter((t) => {
      const matchesTab = activeTab === 'all' || t.category === activeTab;
      const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.benefits.some(b => b.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedTreatmentId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative py-20 bg-brand-beige-50/30 overflow-hidden border-b border-brand-beige-100/60" id="treatments-section">
      {/* Absolute decorative glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-gold-100/30 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Editorial Heading Centered */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest text-brand-gold-500 uppercase block font-sans">
            TREATMENT DIRECTORY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark-900 tracking-tight leading-tight" id="treatments-header">
            Bespoke Treatments Tailored to <br className="hidden sm:inline" />
            Your Precise Cellular Biology
          </h2>
          <p className="text-sm text-brand-dark-700 font-sans font-light max-w-xl mx-auto leading-relaxed" id="treatments-intro">
            Explore our state-of-the-art clinical offerings. Customize your consultation or select a structured path below to begin your alignment.
          </p>

          {/* Premium Search input bar */}
          <div className="max-w-md mx-auto pt-4 relative select-none">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark-700/40">
              <Icon name="Stars" size={16} />
            </span>
            <input
              type="text"
              placeholder="Search treatments (e.g. PRP, Botox, Acne)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3.5 rounded-full border border-brand-beige-200 focus:outline-none focus:border-brand-gold-400 focus:ring-1 focus:ring-brand-gold-400/40 bg-white shadow-sm transition-all text-xs font-sans text-brand-dark-900"
              id="treatment-search-bar"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-brand-beige-100 text-brand-dark-700/50 hover:text-brand-dark-900 transition-colors"
                id="clear-search-btn"
                aria-label="Clear searches"
              >
                <Icon name="X" size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 sm:mb-16 max-w-2xl mx-auto select-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setExpandedTreatmentId(null);
              }}
              className={`flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all ${activeTab === tab.id ? 'bg-brand-dark-900 text-white border-brand-dark-900 shadow-md' : 'bg-white text-brand-dark-700/80 border-brand-beige-200 hover:border-brand-gold-300 hover:text-brand-dark-900'}`}
              id={`treatment-tab-${tab.id}`}
            >
              <Icon name={tab.icon} className={activeTab === tab.id ? 'text-brand-gold-300' : 'text-brand-dark-700/40'} size={13} />
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none ${activeTab === tab.id ? 'bg-brand-gold-400 text-brand-dark-900' : 'bg-brand-beige-100 text-brand-dark-700/60'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Treatment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((treatment, index) => {
              const isExpanded = expandedTreatmentId === treatment.id;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={treatment.id}
                  className={`group relative flex flex-col justify-between bg-white rounded-2xl border transition-all duration-300 p-6 md:p-8 hover:shadow-2xl hover:shadow-brand-gold-100/20 ${isExpanded ? 'border-brand-gold-400 ring-1 ring-brand-gold-400/20' : 'border-brand-beige-200/80 hover:border-brand-gold-300/60'}`}
                  id={`treatment-card-${treatment.id}`}
                >
                  <div>
                    {/* Header Row: Icon and Tag */}
                    <div className="flex items-center justify-between pointer-events-none select-none">
                      <div className="h-11 w-11 rounded-xl bg-brand-gold-100/50 group-hover:bg-brand-gold-100 text-brand-gold-500 flex items-center justify-center transition-colors">
                        <Icon name={treatment.iconName} size={20} />
                      </div>
                      <span className="text-[9px] font-mono font-bold tracking-widest text-brand-dark-700/50 group-hover:text-brand-gold-600 uppercase transition-colors">
                        {treatment.category === 'skin' ? 'Skin' : treatment.category === 'hair' ? 'Hair' : 'Aesthetic'}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="mt-6 space-y-2">
                      <h3 className="text-xl font-serif font-medium text-brand-dark-900 group-hover:text-brand-gold-500 transition-colors">
                        {treatment.name}
                      </h3>
                      <p className="text-xs text-brand-dark-700/90 leading-relaxed font-sans font-light">
                        {treatment.description}
                      </p>
                    </div>

                    {/* Expandable Treatment Benefits Drawer */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden mt-5 pt-4 border-t border-brand-beige-100 space-y-4"
                          id={`treatment-expanded-${treatment.id}`}
                        >
                          <div className="space-y-2.5">
                            <span className="text-[9px] font-mono uppercase tracking-widest text-brand-dark-800 font-bold block">
                              KEY TREATMENT BENEFITS:
                            </span>
                            <div className="grid grid-cols-1 gap-2">
                              {treatment.benefits.map((benefit, bIdx) => (
                                <div key={bIdx} className="flex items-start gap-2 text-xs">
                                  <div className="h-4 w-4 rounded-full bg-brand-gold-100 text-brand-gold-600 flex items-center justify-center shrink-0 mt-0.5">
                                    <Icon name="Check" size={10} />
                                  </div>
                                  <span className="text-brand-dark-700 font-light font-sans">{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 bg-brand-beige-50/50 p-3 rounded-xl border border-brand-beige-100 text-center text-xs font-sans">
                            <div>
                              <span className="text-[10px] font-mono text-brand-dark-700/50 uppercase block tracking-wider">
                                SESSION TIME
                              </span>
                              <span className="font-semibold text-brand-dark-800 mt-0.5 block">
                                {treatment.duration}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-brand-dark-700/50 uppercase block tracking-wider">
                                RECOMMENDED
                              </span>
                              <span className="font-semibold text-brand-dark-800 mt-0.5 block">
                                3 - 5 Sessions
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center justify-between gap-3 mt-8 pt-4 border-t border-brand-beige-100/50">
                    <button
                      onClick={() => toggleExpand(treatment.id)}
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-dark-700/70 hover:text-brand-dark-900 group-hover:text-brand-dark-900 transition-colors py-2 focus:outline-none"
                      id={`treatment-expand-btn-${treatment.id}`}
                    >
                      <span className="font-sans">{isExpanded ? 'Show Less' : 'Learn More'}</span>
                      <Icon name="ChevronDown" className={`transition-transform duration-300 ${isExpanded ? 'rotate-180 text-brand-gold-400' : 'text-brand-dark-700/30 group-hover:text-brand-dark-900/60'}`} size={12} />
                    </button>

                    <button
                      onClick={() => onBookTreatment(treatment.id)}
                      className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all ${isExpanded ? 'bg-brand-gold-400 hover:bg-brand-gold-500 text-brand-dark-900 shadow-md' : 'bg-brand-beige-100/60 hover:bg-brand-dark-900 hover:text-white text-brand-dark-800'}`}
                      id={`treatment-book-btn-${treatment.id}`}
                    >
                      <span>Book</span>
                      <Icon name="ArrowRight" size={10} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty search fallback */}
        {filteredTreatments.length === 0 && (
          <div className="text-center py-16 space-y-4">
            <div className="mx-auto h-12 w-12 bg-brand-beige-100 text-brand-dark-700/40 rounded-full flex items-center justify-center">
              <Icon name="Info" size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-serif text-brand-dark-800">No matching treatments found</h4>
              <p className="text-sm text-brand-dark-700/80 font-sans font-light max-w-sm mx-auto">
                No active clinical plans matched "{searchQuery}". Try modifying your keyword or explore all services.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
              className="px-5 py-2.5 bg-brand-dark-900 text-white hover:bg-brand-dark-800 rounded-full text-xs font-semibold uppercase tracking-widest font-sans"
              id="reset-filter-btn"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
