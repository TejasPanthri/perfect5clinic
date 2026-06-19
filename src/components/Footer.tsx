import React from 'react';
import { Icon } from './Icon';

interface Location {
  name: string;
  phone: string;
}

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const locations: Location[] = [
    { name: 'Rajouri Garden', phone: '9818260570' },
    { name: 'Pitampura', phone: '8595459382' },
    { name: 'Lajpat Nagar', phone: '9811086055' },
    { name: 'Patel Nagar', phone: '7827111317' },
    { name: 'Noida', phone: '9354015154' },
    { name: 'Dwarka', phone: '8810536116' },
    { name: 'Nirman Vihar', phone: '8810605876' },
    { name: 'Hyderabad', phone: '9899841155' },
    { name: 'Indirapuram', phone: '8920320275' },
    { name: 'Bangalore', phone: '8384084493' },
    { name: 'Jaipur', phone: '9217155383' },
  ];

  return (
    <footer className="bg-brand-beige-100 text-brand-dark-900 pt-16 pb-10 border-t border-brand-beige-200/80 relative z-10" id="app-footer">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-brand-beige-200/60">
          
          {/* Clinic Brand & About */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-brand-gold-500 rounded-xl flex items-center justify-center text-white shadow-sm shadow-brand-gold-500/10">
                <span className="font-serif text-xl font-bold tracking-tighter">P5</span>
              </div>
              <div>
                <span className="font-serif text-xl font-semibold tracking-wide text-brand-gold-500 block leading-tight">
                  Perfect 5 Clinic
                </span>
                <span className="text-[9px] font-mono tracking-widest text-brand-dark-700/60 uppercase font-bold block mt-0.5">
                  Dermatology & Aesthetics
                </span>
              </div>
            </div>

            <p className="text-sm text-brand-dark-700 max-w-md leading-relaxed font-sans font-light">
              Perfect 5 Clinic delivers clinical precision married with luxury cosmetic philosophies. 
              Our medical team custom designs pathways around your unique biology. Achieve your healthiest, 
              most radiant look under expert supervision.
            </p>
          </div>

          {/* Locations & Phone Contact Directory */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <Icon name="MapPin" className="text-brand-gold-500" size={18} />
              <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-gold-500 font-sans">
                Our Locations & Contact Directory
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {locations.map((loc) => {
                const formattedPhone = loc.phone.match(/.{1,5}/g)?.join(' ') || loc.phone;
                return (
                  <a
                    key={loc.name}
                    href={`tel:+91${loc.phone}`}
                    className="group flex flex-col p-3.5 rounded-xl border border-brand-beige-200 bg-white hover:bg-brand-gold-100/60 hover:border-brand-gold-400/30 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <span className="text-xs font-mono font-bold text-brand-dark-800 tracking-wider group-hover:text-brand-gold-500 transition-colors">
                      {loc.name.toUpperCase()}
                    </span>
                    <span className="text-xs font-sans text-brand-dark-700/80 group-hover:text-brand-dark-900 mt-1 font-semibold flex items-center gap-1">
                      <Icon name="Phone" className="text-brand-dark-700/40 group-hover:text-brand-gold-500 transition-colors" size={11} />
                      {formattedPhone}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Dynamic elegant copybar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-brand-dark-700/50 uppercase tracking-widest gap-4">
          <div>
            © {currentYear} Perfect 5 Clinic. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1 text-[10px] text-brand-dark-700/40">
            <span>Premium Skincare Companion</span>
            <Icon name="Stars" className="text-brand-gold-500" size={10} />
          </div>
        </div>

      </div>
    </footer>
  );
};
