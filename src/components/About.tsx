import React from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import doctorConsult from '../assets/images/doctor_consultation_1781632475672.jpg';

export const About: React.FC = () => {
  const values = [
    {
      title: 'Our Clinic Philosophy',
      description: 'We believe skin is the elegant mirror of systemic health. Our philosophy centers on natural symmetry, medical transparency, and long-term health preservation rather than fast, invasive compromises.',
      icon: 'ShieldCheck'
    },
    {
      title: 'Personalized Clinical Care',
      description: 'Your genetics, ethnicity, lifestyle, and climate dictate your skin behavior. Every prescription and treatment at Perfect 5 Clinic begins with a microscopic assessment and a personalized pathway.',
      icon: 'Bookmark'
    },
    {
      title: 'Advanced Dermatology Solutions',
      description: 'Equipped with the finest FDA-approved technologies and pharmaceutical breakthroughs, we combine scientific evidence with medical artistry for predictable, glowing outcomes.',
      icon: 'Cpu'
    },
    {
      title: 'Patient-Centric Approach',
      description: 'We treat people, not just skin. From initial step-by-step diagnostic sessions to detailed recovery plans, we ensure maximum client comfort, absolute privacy, and meticulous follow-ups.',
      icon: 'UserCheck'
    }
  ];

  const badges = [
    { number: '15+', label: 'Years Experience', desc: 'Board Certified' },
    { number: '99.8%', label: 'Clinical Efficacy', desc: 'Tracked Outcomes' },
    { number: '100%', label: 'Bespoke Plans', desc: 'No Generic Routines' }
  ];

  return (
    <section className="relative py-20 bg-brand-beige-50 overflow-hidden border-b border-brand-beige-100/60" id="about-section">
      {/* Background soft blush shape */}
      <div className="absolute top-[20%] left-[-15%] w-[45%] h-[40%] rounded-full bg-brand-blush-100/40 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Overlapping Images & Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-brand-gold-100/30 rounded-[2.5rem] blur-lg pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden border border-brand-beige-200 bg-white p-3 shadow-xl"
              id="about-visual-frame"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden grayscale-[20%] hover:grayscale-0 transition-all duration-700">
                <img
                  src={doctorConsult}
                  alt="Dermatologist consultation in action"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  id="about-consult-img"
                />
              </div>

              {/* Float Shield Badge */}
              <div className="absolute top-8 left-8 bg-brand-dark-900 border border-brand-dark-700 p-3.5 rounded-2xl text-white shadow-xl flex items-center gap-3">
                <div className="h-9 w-9 bg-brand-gold-400 rounded-lg flex items-center justify-center text-brand-dark-900 shrink-0">
                  <Icon name="Award" size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-medium tracking-wider text-brand-gold-300">ISO CERTIFIED</h4>
                  <p className="text-[10px] text-white/70">Clinical Gold Standards</p>
                </div>
              </div>
            </motion.div>

            {/* Overplaced absolute floating experience card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              whileInView={{ scale: 1, opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 sm:-right-8 bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl p-6 border border-brand-beige-100/80 max-w-xs"
              id="about-floating-achievement"
            >
              <span className="text-[10px] font-mono tracking-widest text-brand-gold-600 uppercase block font-semibold">
                PATIENT ASSURANCE
              </span>
              <p className="text-xs text-brand-dark-700 leading-relaxed italic mt-2">
                "We do not strive for extreme alterations. We unlock each patient's healthiest, most brilliant skin state with ethical precision."
              </p>
              <div className="flex items-center gap-2 mt-3.5 pt-3.5 border-t border-brand-beige-100">
                <div className="h-6 w-6 rounded-full bg-brand-gold-100 flex items-center justify-center text-brand-gold-600">
                  <Icon name="Check" size={12} />
                </div>
                <span className="text-[10px] font-semibold text-brand-dark-900 uppercase tracking-wider font-sans">
                  The Perfect 5 Code
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Copywriting & Value Grid */}
          <div className="lg:col-span-7 space-y-10">
            {/* Header Description */}
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-widest text-brand-gold-500 uppercase block font-sans">
                SOVEREIGN DERMATOLOGY
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark-900 tracking-tight leading-tight" id="about-header">
                Artistry. Integrity. <br className="hidden sm:inline" />
                Advanced Aesthetic Intelligence.
              </h2>
              <p className="text-brand-dark-700 font-sans font-light text-sm sm:text-base leading-relaxed max-w-2xl" id="about-intro-txt">
                At Perfect 5 Clinic, we combine academic medical dermatology with cosmetic artistry. Founded by leading clinical professionals, our mission is to eliminate superficial templates and offer state-of-the-art protocols configured around your personal tissue profile.
              </p>
            </div>

            {/* Grid of Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-brand-beige-100/60">
              {values.map((val, idx) => (
                <div key={idx} className="space-y-3" id={`about-value-block-${idx}`}>
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-lg bg-brand-beige-100 flex items-center justify-center text-brand-gold-500">
                      <Icon name={val.icon} size={15} />
                    </div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-dark-900 font-sans">
                      {val.title}
                    </h3>
                  </div>
                  <p className="text-xs text-brand-dark-700 leading-relaxed font-sans font-light">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Micro Achievement badging grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 mt-4 border-t border-brand-beige-100/60">
              {badges.map((badge, idx) => (
                <div key={idx} className="bg-brand-beige-50/50 hover:bg-white p-3.5 rounded-xl border border-brand-beige-100/50 hover:border-brand-gold-200/50 hover:shadow-lg hover:shadow-brand-gold-100/5 transition-all duration-300 text-center" id={`about-badge-${idx}`}>
                  <span className="text-xl sm:text-2xl font-serif font-semibold text-brand-gold-500 block">
                    {badge.number}
                  </span>
                  <span className="text-[10px] font-semibold text-brand-dark-800 uppercase tracking-widest block mt-1 leading-tight font-sans">
                    {badge.label}
                  </span>
                  <span className="text-[9px] font-mono text-brand-dark-700/50 uppercase tracking-widest block mt-0.5">
                    {badge.desc}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
