import React from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import clinicInterior from '../assets/images/clinic_interior_luxury_1781632461038.jpg';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreClick }) => {
  const stats = [
    { value: '5k+', label: 'Happy Patients', subtitle: 'Restored Confidence', icon: 'Smile' },
    { value: 'FDA', label: 'Advanced Tech', subtitle: 'Certified Systems', icon: 'Cpu' },
    { value: '100%', label: 'Expert Care', subtitle: 'Board Dermatologists', icon: 'UserCheck' },
    { value: 'Bespoke', label: 'Tailored Plans', subtitle: 'Personalized Journeys', icon: 'Stars' }
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center bg-brand-beige-50 overflow-hidden py-12 md:py-20 border-b border-brand-beige-100/60" id="hero-section">
      {/* Decorative background glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-blush-100/60 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-brand-gold-100/50 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8 select-none">
            {/* Top Micro-Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-gold-100/60 border border-brand-gold-200/50 text-brand-gold-600 font-sans text-xs tracking-widest uppercase font-medium"
              id="hero-micro-badge"
            >
              <Icon name="Sparkle" className="text-brand-gold-500 animate-pulse" size={12} />
              <span>Perfect 5 Standard of Care</span>
            </motion.div>

            {/* Editorial Header */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-serif text-brand-dark-900 leading-[1.1] tracking-tight"
                id="hero-headline"
              >
                Reveal Your Best Skin <br className="hidden sm:inline" />
                With <span className="font-serif italic text-brand-gold-500 font-normal">Expert Dermatology</span> & Aesthetic Care
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-brand-dark-700 font-sans font-light text-base sm:text-lg max-w-xl leading-relaxed"
                id="hero-subheadline"
              >
                Advanced skin, hair and aesthetic treatments tailored to help you look and feel your absolute best. Guided by science, driven by clinical artistry.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md"
              id="hero-cta-group"
            >
              <button
                onClick={onBookClick}
                className="flex-1 py-4 px-8 rounded-full bg-brand-dark-900 hover:bg-brand-dark-800 text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-brand-dark-900/10 active:scale-[0.98] border border-transparent"
                id="hero-book-btn"
              >
                Book Consultation
              </button>
              <button
                onClick={onExploreClick}
                className="flex-1 py-4 px-8 rounded-full bg-white hover:bg-brand-beige-50/50 text-brand-dark-900 font-semibold text-xs uppercase tracking-widest border border-brand-beige-200 transition-all duration-300 active:scale-[0.98]"
                id="hero-view-treatments-btn"
              >
                View Treatments
              </button>
            </motion.div>

            {/* Micro Trust Points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 pt-2 border-t border-brand-beige-100/60 max-w-lg text-[11px] font-mono text-brand-dark-700/60 uppercase tracking-wider"
              id="hero-trust-badges"
            >
              <div className="flex items-center gap-1.5">
                <Icon name="CheckCircle" className="text-brand-gold-500" size={14} />
                <span>FDA-Approved Tech</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Icon name="UserCheck" className="text-brand-gold-500" size={14} />
                <span>Certified Board Doctors</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Icon name="ShieldCheck" className="text-brand-gold-500" size={14} />
                <span>Premium Sterile Safety</span>
              </div>
            </motion.div>
          </div>

          {/* Right Image Frame Column */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Background elements */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-gold-200/20 to-brand-blush-100/40 rounded-[3rem] blur-xl pointer-events-none" />

            {/* Glowing ring frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-[4/5] w-full max-w-[420px] rounded-[2.5rem] bg-white border border-brand-beige-100 shadow-2xl overflow-hidden p-3"
              id="hero-image-frame"
            >
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden grayscale-[15%] hover:grayscale-0 transition-all duration-700">
                <img
                  src={clinicInterior}
                  alt="Perfect 5 Luxury Clinic Interior"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  id="hero-clinic-img"
                />
                
                {/* Visual Glassmorphic Accent Badge embedded */}
                <div className="absolute bottom-4 left-4 right-4 backdrop-blur-md bg-white/70 border border-white/40 p-4 rounded-2xl flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-brand-dark-900 rounded-full flex items-center justify-center text-brand-gold-300">
                      <Icon name="Sparkles" size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-dark-900">PRESTIGE CLINIC</h4>
                      <p className="text-[10px] text-brand-dark-700/80">Tailored Patient Excellence</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono bg-brand-gold-100 text-brand-gold-600 px-2 py-0.5 rounded font-bold uppercase">
                    RATED 4.9★
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Static Cards Footer Grid */}
        <div className="mt-16 sm:mt-24 border-t border-brand-beige-100/60 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative bg-white/40 hover:bg-white p-5 rounded-2xl border border-brand-beige-100/50 hover:border-brand-gold-200/40 hover:shadow-xl hover:shadow-brand-gold-100/10 transition-all duration-300 flex items-start gap-4"
                id={`stat-card-${idx}`}
              >
                <div className="h-10 w-10 shrink-0 bg-brand-beige-100 group-hover:bg-brand-gold-100 text-brand-dark-700/60 group-hover:text-brand-gold-600 rounded-xl flex items-center justify-center transition-colors">
                  <Icon name={stat.icon} size={18} />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif text-brand-dark-900 tracking-tight font-medium">
                    {stat.value}
                  </h3>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-dark-800 mt-1">
                    {stat.label}
                  </h4>
                  <p className="text-[10px] font-mono text-brand-dark-700/50 uppercase tracking-widest mt-0.5">
                    {stat.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
