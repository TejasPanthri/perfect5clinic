import { Treatment, Feature } from './types';

export const TREATMENTS: Treatment[] = [
  // Skin Treatments
  {
    id: 'acne-treatment',
    name: 'Acne Treatment',
    category: 'skin',
    description: 'Advanced medical therapies targeting active acne, regulating sebum production, and preventing scarring for long-term clarity.',
    benefits: ['Reduces active inflammation', 'Clears deeply clogged pores', 'Prevents future breakouts', 'Minimizes post-acne blemishes'],
    duration: '45 - 60 Mins',
    iconName: 'Sparkles'
  },
  {
    id: 'pigmentation-treatment',
    name: 'Pigmentation Treatment',
    category: 'skin',
    description: 'Precision pigment-shattering laser protocols and customized peels designed to lift dark patches, melasma, and sun damage.',
    benefits: ['Fades dark spots and sunspots', 'Corrects hormonal melasma', 'Restores uniform skin tone', 'Enriches natural radiance'],
    duration: '60 Mins',
    iconName: 'Sun'
  },
  {
    id: 'anti-aging-solutions',
    name: 'Anti-Aging Solutions',
    category: 'skin',
    description: 'Comprehensive restorative therapies blending clinical skin-boosters, peptides, and advanced technology to firm sagging contours.',
    benefits: ['Smooths fine lines and wrinkles', 'Restores youthful skin bounce', 'Boosts natural collagen synthesis', 'Imbues an instant, natural lift'],
    duration: '75 Mins',
    iconName: 'ShieldAlert'
  },
  {
    id: 'skin-rejuvenation',
    name: 'Skin Rejuvenation',
    category: 'skin',
    description: 'Microneedling and premium mesotherapy cocktails designed to accelerate cell turnover and repair dull, stressed skin.',
    benefits: ['Refines rough, uneven texture', 'Reduces appearance of pores', 'Stimulates deep cellular healing', 'Delivers a luminous dewy finish'],
    duration: '60 Mins',
    iconName: 'HeartHandshake'
  },
  {
    id: 'chemical-peels',
    name: 'Chemical Peels',
    category: 'skin',
    description: 'Medical-grade designer chemical peels crafted to gently exfoliate specific outer epidermis layers and reveal fresh skin cells.',
    benefits: ['Exfoliates dead, dull skin cells', 'Fades shallow acne scars', 'Brightens overall skin tone', 'Implements cellular renewal'],
    duration: '30 Mins',
    iconName: 'Layers'
  },
  {
    id: 'laser-treatments',
    name: 'Laser Treatments',
    category: 'skin',
    description: 'Non-invasive state-of-the-art laser resurfacing and tone-matching to address texture anomalies, veins, and persistent redness.',
    benefits: ['Targets precise vascular redness', 'Smooths uneven skin texture', 'Non-invasive with rapid recovery', 'Promotes structured skin repair'],
    duration: '45 - 75 Mins',
    iconName: 'Zap'
  },

  // Hair Treatments
  {
    id: 'hair-fall-management',
    name: 'Hair Fall Management',
    category: 'hair',
    description: 'A holistic diagnostic and clinical approach to stop hair shedding, address mineral deficiencies, and reinforce hair root strength.',
    benefits: ['Significantly reduces shedding', 'Fortifies hair shafts from root', 'Improves scalp micro-circulation', 'Nourishes follicles with peptides'],
    duration: '45 Mins',
    iconName: 'Activity'
  },
  {
    id: 'prp-therapy',
    name: 'PRP Therapy (Platelet-Rich Plasma)',
    category: 'hair',
    description: 'Premium autologous biological concentration therapy utilizing active growth factors from your own plasma to wake dormant follicles.',
    benefits: ['Stimulates natural hair density', 'Increases follicle diameter', 'Accelerates cellular regrowth', '100% biocompatible & safe treatment'],
    duration: '60 Mins',
    iconName: 'Droplet'
  },
  {
    id: 'hair-regrowth-solutions',
    name: 'Hair Regrowth Solutions',
    category: 'hair',
    description: 'Customized therapeutic drug and nutrient delivery protocols combined with low-level laser therapy to foster visible and thick strands.',
    benefits: ['Reverses hair follicle miniaturization', 'Accelerates active growing cycle', 'Transforms peach fuzz into strong hair', 'Painless & clinic-certified'],
    duration: '45 Mins',
    iconName: 'TrendingUp'
  },
  {
    id: 'scalp-treatments',
    name: 'Scalp Treatments',
    category: 'hair',
    description: 'Deep hydration, therapeutic detox, and dandruff-eradicating scalp therapies that create the absolute optimal biome for hair growth.',
    benefits: ['Eliminates dry scalp irritation', 'Deeply cleanses chemical build-ups', 'Maintains optimal scalp pH balance', 'Calms redness & scale flaking'],
    duration: '50 Mins',
    iconName: 'CheckCircle'
  },

  // Aesthetic Treatments
  {
    id: 'botox',
    name: 'Botox & Dysport',
    category: 'aesthetic',
    description: 'Masterfully placed premium neuromodulators to relax active muscle-induced wrinkles for a soft, rested, and entirely natural look.',
    benefits: ['Smooths forehead & frown lines', 'Elongates crows feet wrinkles', 'Delivers subtle pre-emptive aging care', 'Creates an elegant, rested appearance'],
    duration: '30 Mins',
    iconName: 'Fingerprint'
  },
  {
    id: 'fillers',
    name: 'Dermal Fillers',
    category: 'aesthetic',
    description: 'Hyaluronic acid injections placed with micro-precision to restore natural mid-face volume, refine jawlines, and plump lips beautifully.',
    benefits: ['Plumps thinned out lips', 'Sculpts cheeks and jawline contour', 'Restores lost undereye support', 'Provides instant, natural results'],
    duration: '45 Mins',
    iconName: 'Award'
  },
  {
    id: 'skin-tightening',
    name: 'Skin Tightening',
    category: 'aesthetic',
    description: 'High-intensity focused ultrasound (HIFU) or RF energy targeting deep structural layers of collagen for a non-surgical face and neck lift.',
    benefits: ['Lifts saggy jowls and neck skin', 'Redefines sharp facial contours', 'Stimulates native collagen for up to 6 months', 'Virtually zero downtime'],
    duration: '60 - 90 Mins',
    iconName: 'Shield'
  },
  {
    id: 'facial-contouring',
    name: 'Facial Contouring',
    category: 'aesthetic',
    description: 'A customized, bespoke master plan combining chin filler, lipolysis, or Botox masseter reduction to create a sleek, structured silhouette.',
    benefits: ['Harmonizes relative facial ratios', 'Provides non-surgical profile refinement', 'Sleek, v-shaped jawline effect', 'Bespoke design for your specific face structure'],
    duration: '60 Mins',
    iconName: 'User'
  },
  {
    id: 'hydrafacial',
    name: 'Signature Hydrafacial®',
    category: 'aesthetic',
    description: 'The ultimate multi-step mechanical facial that deeply cleanses, extracts impurities, and infuses customized serums rich in antioxidants.',
    benefits: ['Exfoliates and resurfaces instantly', 'Removes blackheads with vacuum extraction', 'Infuses deep, glowing hydration', 'Perfect before any major event'],
    duration: '45 Mins',
    iconName: 'Wind'
  },
  {
    id: 'advanced-facial-treatments',
    name: 'Advanced Facial Treatments',
    category: 'aesthetic',
    description: 'Exclusive clinical facial concepts featuring carbon-laser peel, chilled oxygen therapy, and medical-grade masks tailored on the day.',
    benefits: ['Bespoke active ingredients targeted to you', 'Soothes inflammation & irritation', 'Improves skin luminosity', 'Pure luxury experience and comfort'],
    duration: '75 Mins',
    iconName: 'Stars'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'expert-dermatology-care',
    title: 'Expert Dermatology Care',
    description: 'Our certified medical dermatologists hold decades of clinical experience in both procedural artistry and critical skin disease management.',
    iconName: 'UserCheck'
  },
  {
    id: 'advanced-technology',
    title: 'Advanced Technology',
    description: 'We invest strictly in FDA-approved, industry-leading lasers and medical systems to guarantee highly predictable, safe, and superior outcomes.',
    iconName: 'Cpu'
  },
  {
    id: 'personalized-treatment-plans',
    title: 'Personalized Treatment Plans',
    description: 'No template treatments. We thoroughly analyze your skin type, genetic predisposition, and timeline to curate a customized pathway.',
    iconName: 'Bookmark'
  },
  {
    id: 'safe-ethical-procedures',
    title: 'Safe & Ethical Procedures',
    description: 'We hold our work to strict ethical medical standards. We prioritize preserving your unique natural expressions, never over-treating.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'modern-treatment-protocols',
    title: 'Modern Treatment Protocols',
    description: 'Continuous research keeps us at the forefront of science. Our protocols integrate global breakthroughs in skin-sciences and cell biology.',
    iconName: 'Layers'
  },
  {
    id: 'comfortable-patient-experience',
    title: 'Comfortable Patient Experience',
    description: 'Enjoy a serene, spa-like luxury clinic designed to relax you. We offer premium numbing protocols and absolute visual privacy during treatments.',
    iconName: 'Smile'
  }
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Pooja Sharma',
    treatment: 'Pigmentation & Laser Toning (Rajouri Garden)',
    text: 'Extremely satisfied with the results at Perfect 5 Clinic Rajouri Garden! My pigmentation and melasma have cleared up significantly after 4 sessions of laser toning. The doctors here are highly qualified and thoroughly analyze your skin before starting any treatment. Highly recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: 'test-2',
    name: 'Karan Malhotra',
    treatment: 'PRP Hair Therapy (Pitampura)',
    text: 'I visited their Pitampura branch for severe hair fall. The PRP treatment has been an absolute game changer. I can see a visible reduction in hair thinning, and new hair growth is very prominent. The entire clinical process was completely seamless and painless.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: 'test-3',
    name: 'Sneha Kapoor',
    treatment: 'Hydrafacial & Skin Rejuvenation (Lajpat Nagar)',
    text: 'The Signature Hydrafacial at the Lajpat Nagar branch is brilliant. The staff is professional, the clinic is extremely hygienic, and they customized the serum infusion based on my exact skin type. Instant, beautiful glow that lasted for weeks! Will definitely visit again.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: 'test-4',
    name: 'Deepak Verma',
    treatment: 'Acne Scar Treatment (Noida)',
    text: 'Perfect 5 Clinic in Noida has done wonders for my stubborn acne scars. The dermatologists and clinical staff are extremely skilled. They suggested a custom combination of microneedling and lasers, and my skin texture has improved by almost 80%. Highly ethical medical care.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120&h=120'
  }
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'What happens during my initial consultation?',
    answer: 'Your first session is a dedicated 30-minute diagnostic consultation where a senior dermatologist performs a comprehensive visual analysis of your skin or hair. We discuss your medical history, current routine, goals, and map out a structured, step-by-step treatment pathway tailored to your lifestyle.'
  },
  {
    id: 'faq-2',
    question: 'How many sessions of laser or PRP treatments will I need?',
    answer: 'Treatment timelines can vary. Typically, skin rejuvenation and laser treatments show excellent results in 3 to 5 sessions spaced 4 weeks apart. Hair revitalization and PRP protocols usually require 4 to 6 foundational sessions. We calibrate this continuously as your skin adapts.'
  },
  {
    id: 'faq-3',
    question: 'Is there any downtime after aesthetic treatments like chemical peels or Botox?',
    answer: 'Botox and dermal fillers have minor to zero downtime, enabling you to resume your day immediately. Active medical peels might cause mild skin peeling and redness for 2 to 4 days, which is totally normal and easily managed with our custom-formulated recovery creams.'
  },
  {
    id: 'faq-4',
    question: 'Are there payment plans or packages available?',
    answer: 'Yes. We provide bespoke treatment packages that offer pre-scheduled sessions at optimized rates, helping you maintain consistency. Our patient care team can outline custom payment plan details tailored to your chosen clinical pathway.'
  }
];
