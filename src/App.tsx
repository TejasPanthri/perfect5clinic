import { useState } from 'react';
import { motion } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Treatments } from './components/Treatments';
import { WhyChoose } from './components/WhyChoose';
import { FAQs } from './components/FAQs';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { TESTIMONIALS } from './data';
import { Icon } from './components/Icon';

export default function App() {
  const [bookingModalState, setBookingModalState] = useState<{ isOpen: boolean; treatmentId?: string }>({
    isOpen: false,
    treatmentId: undefined
  });

  const openBookingModal = (treatmentId?: string) => {
    setBookingModalState({ isOpen: true, treatmentId });
  };

  const closeBookingModal = () => {
    setBookingModalState({ isOpen: false, treatmentId: undefined });
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-brand-beige-50 selection:bg-brand-gold-100 selection:text-brand-dark-900 overflow-x-hidden antialiased font-sans">
      {/* Premium Header */}
      <Header
        onBookClick={() => openBookingModal()}
      />

      {/* Main Sections Stack */}
      <main>
        {/* Unit 1: Hero Section */}
        <Hero
          onBookClick={() => openBookingModal()}
          onExploreClick={() => scrollToSection('#treatments-section')}
        />

        {/* Unit 2: About Clinic Section */}
        <About />

        {/* Unit 3: Premium Treatments Directory */}
        <Treatments onBookTreatment={(tid) => openBookingModal(tid)} />

        {/* Unit 4: Why Choose Us Feature Cards */}
        <WhyChoose />

        {/* Beautiful Dynamic Testimonials Sub-Unit */}
        <section className="relative py-20 bg-brand-beige-50/10 overflow-hidden border-b border-brand-beige-100/60" id="testimonials-section">
          {/* Subtle soft blush backgrounds */}
          <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-blush-100/30 blur-[120px] pointer-events-none" />

          <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 select-none">
              <span className="text-xs font-semibold tracking-widest text-brand-gold-500 uppercase block font-sans">
                PATIENT EXPERIENCES
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark-900 tracking-tight leading-tight">
                Perfect 5 Clinical Outcomes
              </h2>
              <p className="text-sm text-brand-dark-700 font-sans font-light max-w-md mx-auto leading-relaxed">
                Nothing communicates integrity better than tracked clinical transformations. Read our patient reviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="bg-white p-6 sm:p-8 rounded-2xl border border-brand-beige-200/80 shadow-md flex flex-col justify-between hover:shadow-xl hover:shadow-brand-gold-100/5 hover:border-brand-gold-200/40 transition-all duration-300"
                  id={`testimonial-card-${test.id}`}
                >
                  <div className="space-y-4">
                    {/* Stars ratings */}
                    <div className="flex gap-1 text-brand-gold-400">
                      {[...Array(test.rating)].map((_, sIdx) => (
                        <Icon key={sIdx} name="Star" size={13} className="fill-brand-gold-400 text-brand-gold-400" />
                      ))}
                    </div>
                    
                    <p className="text-xs sm:text-sm text-brand-dark-800 leading-relaxed font-sans font-light italic">
                      " {test.text} "
                    </p>
                  </div>

                  <div className="flex items-center gap-3 mt-8 pt-4 border-t border-brand-beige-100/60">
                    <div>
                      <h4 className="text-xs font-serif font-bold text-brand-dark-900">{test.name}</h4>
                      <p className="text-[10px] font-mono uppercase tracking-widest text-brand-gold-600 font-semibold mt-0.5">{test.treatment}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Unit 5: Static Patient FAQs Accordeon */}
        <FAQs />
      </main>

      {/* Primary Footer Block */}
      <Footer />

      {/* Global Seamless Booking Consultation Modal Component */}
      <BookingModal
        isOpen={bookingModalState.isOpen}
        onClose={closeBookingModal}
        initialTreatmentId={bookingModalState.treatmentId}
      />
    </div>
  );
}
