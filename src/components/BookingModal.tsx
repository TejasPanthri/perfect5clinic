import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from './Icon';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTreatmentId?: string;
}

interface LocationItem {
  name: string;
  phone: string;
  url: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose
}) => {
  const locations: LocationItem[] = [
    { name: 'Rajouri Garden', phone: '98182 60570', url: 'https://wa.me/+919818260570' },
    { name: 'Pitampura', phone: '85954 59382', url: 'https://wa.me/+918595459382' },
    { name: 'Lajpat Nagar', phone: '98110 86055', url: 'https://wa.me/+919811086055' },
    { name: 'Patel Nagar', phone: '78271 11317', url: 'https://wa.me/+917827111317' },
    { name: 'Noida', phone: '93540 15154', url: 'https://wa.me/+919354015154' },
    { name: 'Dwarka', phone: '88105 36116', url: 'https://wa.me/+918810536116' },
    { name: 'Nirman Vihar', phone: '88106 05876', url: 'https://wa.me/+918810605876' },
    { name: 'Hyderabad', phone: '98998 41155', url: 'https://wa.me/+919899841155' },
    { name: 'Indirapuram', phone: '89203 20275', url: 'https://wa.me/+918920320275' },
    { name: 'Bangalore', phone: '83840 84493', url: 'https://wa.me/+918384084493' },
    { name: 'Jaipur', phone: '92171 55383', url: 'https://wa.me/+919217155383' },
  ];

  const handleLocationClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark-900/60 backdrop-blur-md"
            id="booking-backdrop"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="relative w-full max-w-2xl overflow-hidden bg-white shadow-2xl rounded-3xl border border-brand-beige-200 flex flex-col max-h-[85vh]"
            id="booking-modal-card"
          >
            {/* Elegant Header Graphic */}
            <div className="h-2 bg-gradient-to-r from-brand-beige-200 via-brand-gold-500 to-brand-beige-200 w-full" />

            <div className="p-6 md:p-8 flex items-center justify-between border-b border-brand-beige-200 bg-brand-beige-100/40">
              <div>
                <span className="text-xs font-semibold tracking-wider text-brand-gold-500 uppercase font-sans">
                  Select Clinic Location
                </span>
                <h3 className="text-2xl font-serif font-semibold text-brand-dark-900 mt-1">
                  Connect with Our Skin Expert
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 transition-colors rounded-full text-brand-dark-700/60 hover:text-brand-dark-900 hover:bg-brand-beige-200/50"
                id="close-booking-btn"
                aria-label="Close dialog"
              >
                <Icon name="X" size={18} />
              </button>
            </div>

            {/* Scrollable Content Container */}
            <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-6">
              <p className="text-sm text-brand-dark-700 font-sans leading-relaxed">
                Choose your preferred Perfect 5 Clinic branch to initiate your premium skincare consultation. 
                You will be seamlessly connected to our representative on WhatsApp for immediate support.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {locations.map((loc) => (
                  <button
                    key={loc.name}
                    onClick={() => handleLocationClick(loc.url)}
                    className="group text-left p-4 rounded-xl border border-brand-beige-200 bg-white hover:bg-brand-gold-100 hover:border-brand-gold-400/30 transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <span className="text-sm font-sans font-bold text-brand-dark-900 tracking-wide uppercase block group-hover:text-brand-gold-500 transition-colors">
                        {loc.name}
                      </span>
                      <span className="text-xs font-mono text-brand-dark-700/80 flex items-center gap-1.5">
                        <Icon name="Phone" className="text-brand-dark-700/40 group-hover:text-brand-gold-500 transition-colors" size={12} />
                        {loc.phone}
                      </span>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-brand-beige-100 flex items-center justify-center text-brand-gold-500 group-hover:bg-brand-gold-500 group-hover:text-white transition-all duration-300">
                      <Icon name="ChevronRight" size={16} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-brand-beige-100/30 border-t border-brand-beige-200 text-center">
              <span className="text-[11px] font-mono text-brand-dark-700/50 uppercase tracking-wider flex items-center justify-center gap-1.5">
                <Icon name="ShieldCheck" className="text-brand-gold-500 animate-pulse" size={12} />
                Secure WhatsApp Clinical Consultation Redirect
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
