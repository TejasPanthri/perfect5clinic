import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { FAQS } from '../data';

export const FAQs: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section className="relative py-20 bg-white overflow-hidden border-b border-brand-beige-100/60" id="faqs-section">
      {/* Decorative side shape */}
      <div className="absolute top-[20%] left-[-15%] w-[45%] h-[40%] rounded-full bg-brand-gold-100/10 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        {/* Section Heading Center */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest text-brand-gold-500 uppercase block font-sans">
            PATIENT INFORMATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark-900 tracking-tight leading-tight" id="faqs-header">
            Consultation FAQs & <br className="hidden sm:inline" />
            Treatment Specifications
          </h2>
          <p className="text-sm text-brand-dark-700 font-sans font-light max-w-lg mx-auto leading-relaxed" id="faqs-intro">
            Providing clarity before your treatment. If you do not find the exact answers you are seeking, please schedule a custom assessment.
          </p>
        </div>

        {/* Collapsible Accordion Group */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;

            return (
              <div
                key={faq.id}
                className={`bg-brand-beige-50 rounded-2xl border transition-all duration-300 ${isOpen ? 'border-brand-gold-400 ring-1 ring-brand-gold-400/10 shadow-md' : 'border-brand-beige-200 hover:border-brand-gold-300/60'}`}
                id={`faq-accordion-${faq.id}`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-1 focus:ring-brand-gold-400/20 rounded-2xl select-none"
                  aria-expanded={isOpen}
                  id={`faq-btn-${faq.id}`}
                >
                  <span className="font-serif text-base sm:text-lg text-brand-dark-900 font-medium pr-4">
                    {faq.question}
                  </span>
                  <div className={`h-8 w-8 rounded-full bg-white border border-brand-beige-200 flex items-center justify-center text-brand-dark-700/60 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 border-brand-gold-400 bg-brand-gold-100 text-brand-gold-600' : ''}`}>
                    <Icon name="ChevronDown" size={14} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-brand-beige-100/50">
                        <p className="text-xs sm:text-sm text-brand-dark-750 leading-relaxed font-sans font-light">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
};
