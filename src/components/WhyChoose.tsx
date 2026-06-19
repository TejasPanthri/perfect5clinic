import React from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { FEATURES } from '../data';

export const WhyChoose: React.FC = () => {
  return (
    <section className="relative py-20 bg-white overflow-hidden border-b border-brand-beige-100/60" id="why-choose-section">
      {/* Dynamic blurred accent circle */}
      <div className="absolute top-[-15%] right-[-10%] w-[45%] h-[40%] rounded-full bg-brand-blush-50 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-15%] w-[40%] h-[40%] rounded-full bg-brand-gold-100/20 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Heading Centered */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest text-brand-gold-500 uppercase block font-sans">
            CLINICAL DISTINCTION
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark-900 tracking-tight leading-tight" id="why-choose-header">
            Setting the Sovereign Standard in <br className="hidden sm:inline" />
            Modern Medical Aesthetics
          </h2>
          <p className="text-sm text-brand-dark-700 font-sans font-light max-w-xl mx-auto leading-relaxed" id="why-choose-intro">
            We operate at the intersection of medical integrity and aesthetic excellence. Discover how we elevate your treatment experience.
          </p>
        </div>

        {/* Feature Grid with Bento-ish elements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feat, idx) => {
            // Distribute different icons to visual elements
            let featIcon = 'UserCheck';
            switch (feat.id) {
              case 'expert-dermatology-care':
                featIcon = 'UserCheck';
                break;
              case 'advanced-technology':
                featIcon = 'Cpu';
                break;
              case 'personalized-treatment-plans':
                featIcon = 'Bookmark';
                break;
              case 'safe-ethical-procedures':
                featIcon = 'ShieldCheck';
                break;
              case 'modern-treatment-protocols':
                featIcon = 'Layers';
                break;
              case 'comfortable-patient-experience':
                featIcon = 'Smile';
                break;
              default:
                featIcon = 'CheckCircle';
            }

            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative bg-brand-beige-50 hover:bg-white p-7 sm:p-8 rounded-2xl border border-brand-beige-200/85 hover:border-brand-gold-300/40 hover:shadow-2xl hover:shadow-brand-gold-100/10 transition-all duration-300 flex flex-col justify-between"
                id={`feature-card-${feat.id}`}
              >
                <div className="space-y-6">
                  {/* Icon and Accent circle */}
                  <div className="relative h-12 w-12 rounded-2xl bg-brand-gold-100/40 group-hover:bg-brand-gold-100 flex items-center justify-center text-brand-gold-500 transition-colors">
                    <Icon name={featIcon} size={22} />
                    <div className="absolute inset-0 bg-brand-gold-400/10 rounded-2xl scale-0 group-hover:scale-110 transition-transform duration-300 -z-10" />
                  </div>

                  {/* Copywriting */}
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-serif font-medium text-brand-dark-900 group-hover:text-brand-gold-500 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-brand-dark-700/95 leading-relaxed font-sans font-light">
                      {feat.description}
                    </p>
                  </div>
                </div>

                {/* Bottom decorative anchor highlight */}
                <div className="mt-8 flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-wider text-brand-dark-700/40 group-hover:text-brand-gold-600 uppercase transition-colors">
                  <span>METICULOUS STANDARD</span>
                  <div className="h-px bg-brand-beige-200 group-hover:bg-brand-gold-300 flex-1 transition-colors" />
                  <Icon name="Sparkle" size={8} className="text-brand-gold-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic conversion trust prompt at the bottom of the section */}
        <div className="mt-16 text-center select-none">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 bg-brand-beige-50/70 border border-brand-beige-200/80 rounded-2xl max-w-3xl mx-auto shadow-sm">
            <div className="flex -space-x-2 my-1">
              {[
                'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=80&h=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=80&h=80',
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=80&h=80'
              ].map((imgUrl, idx) => (
                <img
                  key={idx}
                  src={imgUrl}
                  alt="Happy Patient"
                  className="h-8 w-8 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="text-xs text-brand-dark-750 font-sans leading-relaxed text-left max-w-md">
              Join more than <strong>5,000+ happy patients</strong> who achieved skin clarification, hair regrowth, and premium profile refinements.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
