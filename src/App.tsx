import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';

import ThreeScene from './components/ThreeScene';
import Portfolio from './components/Portfolio';
import RoomVisualizer from './components/RoomVisualizer';
import BudgetEstimator from './components/BudgetEstimator';

import { 
  Paintbrush, 
  Layers, 
  MapPin,
  Construction, 
  ChevronRight, 
  Phone, 
  MessageSquare,
  Sparkles,
  ArrowRight,
  Calculator,
  Pipette,
  X,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Music2 as Tiktok
} from 'lucide-react';
import Navbar from './components/Navbar';
import ServiceCard from './components/ServiceCard';
import ProductCard from './components/ProductCard';
import Testimonials from './components/Testimonials';
import About from './components/About';
import FAQ from './components/FAQ';
import Chatbot from './components/Chatbot';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize Smooth Scroll with safety check
    let lenisInst: any = null;
    
    try {
      const LenisClass = (Lenis as any).default || Lenis;
      if (typeof LenisClass === 'function' || (typeof Lenis === 'function')) {
        const Constructor = typeof LenisClass === 'function' ? LenisClass : Lenis;
        lenisInst = new Constructor({
          duration: 1.5,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
        });

        const raf = (time: number) => {
          if (lenisInst) lenisInst.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    } catch (err) {
      console.warn('Lenis failed to initialize:', err);
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
      if (lenisInst) lenisInst.destroy();
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const services = [
    { 
      title: 'Paint Production', 
      icon: Sparkles, 
      desc: 'Specialized Silk, Matt & Emulsion designs.',
      longDesc: 'Our locally manufactured paints are engineered specifically for the West African climate. High weather resistance, superior coverage, and eco-friendly composition ensure a lasting, premium finish for both interior and exterior surfaces.',
      features: ['Tropical Climate Resistance', 'Custom Color Matching', 'High Opacity Emulsions', 'Eco-friendly Formulations'],
      images: [
        'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=800'
      ]
    },
    { 
      title: 'Pop Ceiling', 
      icon: Construction, 
      desc: 'Premium geometric & modern architectural ceilings.',
      longDesc: 'We create breathtaking overhead masterpieces. From minimalist modern trays to complex geometric POP designs, our craftsmen deliver impeccable precision and integrated lighting solutions that redefine luxury spaces.',
      features: ['Geometric Precision', 'Integrated LED Channels', 'Flawless Joint Finishing', 'Durable Plaster Work'],
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800'
      ]
    },
    { 
      title: 'Screening/Screeding', 
      icon: Pipette, 
      desc: 'Flawless wall preparation for luxury finishes.',
      longDesc: 'The secret to a million-dollar finish is the preparation. Our advanced wall screeding process uses premium putty to create a perfectly flat, glass-smooth canvas, ready for high-end paint application or wallpaper.',
      features: ['Glass-Smooth Finish', 'Structural Crack Repair', 'Moisture-Resistant Base', 'Professional Leveling'],
      images: [
        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800'
      ]
    },
    { 
      title: 'Wall Designs', 
      icon: Layers, 
      desc: 'Thylorean & Gravitex bespoke textures.',
      longDesc: 'Elevate your walls with architectural textures. We specialize in African-inspired Thylorean finishes and durable Gravitex coatings that provide both artistic depth and heavy-duty protection against the elements.',
      features: ['Artistic Texture Application', 'Weatherproof Gravitex', 'Bespoke Pattern Design', 'Long-lasting Durability'],
      images: [
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'
      ]
    },
    { 
      title: 'Painting', 
      icon: Paintbrush, 
      desc: 'Professional interior & exterior application.',
      longDesc: 'Precision painting is our core expertise. We use advanced techniques and our proprietary premium paints to deliver flawless coverage, sharp transitions, and stunning color depth that transforms any structure.',
      features: ['Airless Spray Finishing', 'Dustless Preparation', 'Satin & Silk Specialization', 'Exterior Protection Systems'],
      images: [
        'https://images.unsplash.com/photo-1595844730298-b960ff98fee0?auto=format&fit=crop&q=80&w=800'
      ]
    },
    { 
      title: 'Wallpaper Installations', 
      icon: Layers, 
      desc: 'High-end decorative wall coverings.',
      longDesc: 'For those who desire intricate patterns and luxurious textures, our wallpaper installation team ensures seamless alignment and long-lasting adhesion using specialized tropical-grade adhesives.',
      features: ['Seamless Pattern Matching', 'Tropical Grade Adhesives', 'Vinyl & Fabric Experience', 'Wall Surface Detox'],
      images: [
        'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&q=80&w=800'
      ]
    },
  ];

  const products = [
    'Pop Cement',
    'Silk Paint',
    'Matt Paint',
    'Emulsion Paint',
    'Wall Screeding Putty',
    'Chemicals for Paint Production'
  ];

  return (
    <div className="min-h-screen bg-luxury-black font-sans selection:bg-gold selection:text-luxury-black text-white">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-luxury-black flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mb-12"
            >
              <div className="h-24 w-auto mb-4">
                <img 
                  src="/logo.jpeg" 
                  className="h-full w-auto object-contain mix-blend-screen brightness-125" 
                  alt="B JOSEPH" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -inset-8 bg-gold/10 blur-3xl rounded-full" />
            </motion.div>
            
            <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 bg-gold shadow-[0_0_15px_rgba(212,175,55,0.5)]"
              />
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-[10px] font-mono text-gold-light tracking-[0.6em] uppercase"
            >
              Crafting Excellence
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-40 overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/pop10.jpeg" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 scale-110 pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-luxury-black/60 mix-blend-multiply" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
        </div>

        {/* 3D Scene Background Layer */}
        <div className="absolute inset-0 z-10 opacity-70 mix-blend-screen overflow-hidden">
          <Suspense fallback={<div className="w-full h-full bg-luxury-black/20" />}>
            <ThreeScene />
          </Suspense>
          {/* Subtle Ambient Vignette and Gradients */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-luxury-black via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Hero Content Overlay */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-gold-light">Elite Architectural Solutions</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-[10rem] font-display font-extrabold leading-[0.9] md:leading-[0.8] text-white mb-8 tracking-tighter drop-shadow-2xl">
              B JOSEPH <br />
              <span className="gold-text-gradient">COMPANY LTD</span>
            </h1>
            
            <p className="text-lg md:text-2xl lg:text-3xl text-white/80 font-display mb-8 max-w-2xl mx-auto tracking-tight backdrop-blur-[2px] px-4">
              ELEVATING SPACES THROUGH MASTER CRAFTSMANSHIP
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-10 gap-y-4 mb-12 text-xs md:text-base font-mono text-white/50 bg-black/20 backdrop-blur-md px-6 md:px-8 py-3 md:py-4 rounded-2xl border border-white/5 mx-4">
              <div className="flex items-center gap-2 md:gap-3 group">
                <ChevronRight size={14} className="text-gold group-hover:translate-x-1 transition-transform md:w-[18px] md:h-[18px]" />
                <span>Professional</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3 group">
                <ChevronRight size={14} className="text-gold group-hover:translate-x-1 transition-transform md:w-[18px] md:h-[18px]" />
                <span>Affordable</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3 group">
                <ChevronRight size={14} className="text-gold group-hover:translate-x-1 transition-transform md:w-[18px] md:h-[18px]" />
                <span>Fast Response</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 md:gap-6 mb-20 px-6">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 gold-gradient text-luxury-black font-extrabold rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-gold/30 text-base md:text-lg uppercase tracking-wider"
              >
                Get a Quote
                <ArrowRight size={22} strokeWidth={2.5} className="w-5 h-5 md:w-[22px] md:h-[22px]" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#services"
                onClick={(e) => handleScrollTo(e, '#services')}
                className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 text-white font-extrabold rounded-2xl flex items-center justify-center gap-3 transition-all text-base md:text-lg uppercase tracking-wider"
              >
                View Services
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#estimator"
                onClick={(e) => handleScrollTo(e, '#estimator')}
                className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-gold/10 hover:bg-gold/20 backdrop-blur-xl border border-gold/20 text-gold font-bold rounded-2xl flex items-center justify-center gap-3 transition-all font-mono text-xs md:text-sm uppercase tracking-[0.2em]"
              >
                <Calculator size={20} className="w-4 h-4 md:w-5 md:h-5" />
                Budget Tool
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator with refined styling */}
        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/20 z-20 pointer-events-none"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-mono font-bold">Discover</span>
          <div className="w-[2px] h-16 bg-gradient-to-b from-gold/40 via-gold/10 to-transparent rounded-full shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Craftsmanship</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white flex items-center gap-4">
                <div className="w-12 h-1 bg-gold rounded-full" />
                🛠️ Our Services
              </h2>
            </div>
            <p className="max-w-md text-white/50 text-right">
              From conception to completion, we delivery high-end interior solutions that stand the test of time and trend.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard 
                key={service.title} 
                title={service.title} 
                index={i} 
                icon={service.icon} 
                desc={service.desc}
                onClick={() => setSelectedService(service)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-luxury-black/90 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass-card rounded-[2.5rem] bg-luxury-black border-white/20 p-6 md:p-12 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-gold hover:text-luxury-black transition-all"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8 lg:pt-0">
                <div>
                  <div className="w-20 h-20 rounded-2xl bg-gold/10 flex items-center justify-center mb-8 border border-gold/20 shadow-lg shadow-gold/5">
                    <selectedService.icon className="text-gold w-10 h-10" />
                  </div>
                  
                  <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Detailed Service</span>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                    {selectedService.title}
                  </h2>
                  
                  <p className="text-white/70 text-lg leading-relaxed mb-8">
                    {selectedService.longDesc}
                  </p>

                  <div className="space-y-4 mb-8">
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                      <div className="w-6 h-px bg-gold" />
                      Key Features
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-white/60 text-sm">
                          <CheckCircle2 className="text-gold w-4 h-4 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={`https://wa.me/2348033311751?text=I am interested in your ${selectedService.title} service.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 px-8 py-4 gold-gradient text-luxury-black font-bold rounded-xl shadow-lg shadow-gold/20"
                  >
                    Discuss This Project
                    <ArrowRight size={20} />
                  </motion.a>
                </div>

                <div className="space-y-6">
                  {selectedService.images.map((img, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (i * 0.1) }}
                      className="rounded-3xl overflow-hidden aspect-video border border-white/10 group"
                    >
                      <img 
                        src={img} 
                        alt={selectedService.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                  ))}
                  
                  {selectedService.images.length === 1 && (
                    <div className="aspect-video bg-white/5 rounded-3xl border border-dashed border-white/10 flex items-center justify-center p-8 text-center">
                      <p className="text-white/20 text-xs font-mono uppercase tracking-widest">
                        More project images coming soon
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* About Us Section */}
      <About />

      {/* Portfolio Section */}
      <Portfolio />

      {/* 3D Visualizer Section */}
      <RoomVisualizer />

      {/* Budget Estimator Section */}
      <BudgetEstimator />

      {/* Products Section */}
      <section id="products" className="section-padding rounded-[4rem] mx-4 my-12 relative overflow-hidden group">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
            alt="Production Sacks Background" 
            className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-[20s] ease-linear grayscale group-hover:grayscale-0"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-luxury-black via-luxury-black/60 to-gold/10" />
          
          {/* Architectural Grid Overlay */}
          <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ 
              backgroundImage: `linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }} 
          />

          {/* Floating Ambient Blobs */}
          <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-gold/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute -bottom-1/4 -left-1/4 w-80 h-80 bg-gold/5 blur-[100px] rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="text-gold font-mono text-sm tracking-[0.4em] uppercase mb-4 block">Manufacturing Excellence</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
              Production & <span className="gold-text-gradient">Sales</span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
            <p className="mt-8 text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
              We manufacture premium finishing materials specifically formulated for architectural durability and aesthetic perfection in West African climates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {products.map((product, i) => (
              <ProductCard key={product} name={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Location Section */}
      <section id="location" className="section-padding">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card aspect-video rounded-3xl p-2 relative group overflow-hidden"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.311750529841!2d6.963499974020942!3d4.921319939626505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069cef900000001%3A0xc39a9c279a02298e!2sRumuosi%2C%20Port%20Harcourt!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                className="w-full h-full rounded-2xl border-0 grayscale hover:grayscale-0 transition-all duration-700" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              
              {/* Overlay hint */}
              <div className="absolute bottom-6 right-6 z-10 bg-luxury-black/80 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <MapPin size={14} className="text-gold" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">Showroom & Production</span>
              </div>
            </motion.div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 flex items-center gap-4">
              <MapPin className="text-gold" />
              Location
            </h2>
            <div className="space-y-6">
              <div className="glass-card p-8 rounded-2xl">
                <p className="text-2xl font-display text-white/90 leading-relaxed">
                  No. 9 Ucher Street,<br />
                  Rumuosi, Port Harcourt,<br />
                  <span className="text-gold font-bold">Rivers State</span>
                </p>
                <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Mail size={18} className="text-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/30 uppercase font-mono tracking-widest block">Email Address</span>
                    <a href="mailto:bjosephcompany@gmail.com" className="text-white hover:text-gold transition-colors font-mono font-bold">
                      bjosephcompany@gmail.com
                    </a>
                  </div>
                </div>
              </div>
              <p className="text-white/50 leading-relaxed font-light">
                Visit our showroom and production center in Rumuosi to witness the premium quality of our paints and finishing materials. Professional consultation available on-site.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gradient-to-b from-transparent to-gold/5 relative overflow-hidden">
        <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-gold/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 flex items-center justify-center gap-4">
            <Phone className="text-gold" />
            Call / WhatsApp
          </h2>
          <p className="text-white/60 mb-12 max-w-xl mx-auto">
            Ready to transform your space? Reach out to our expert team for inquiries, quotes, or professional advice.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl group hover:border-gold/50 transition-all bg-gold/5"
            >
              <div className="w-12 h-12 bg-gold text-luxury-black rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-gold/40">
                <Mail size={24} strokeWidth={2.5} />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-gold mb-2 font-mono font-bold">Email Us</p>
              <a 
                href="mailto:bjosephcompany@gmail.com"
                className="text-lg font-mono font-bold text-white hover:text-gold transition-colors break-all"
              >
                bjosephcompany@gmail.com
              </a>
            </motion.div>

            {['08033311751', '08119629004', '08166732390'].map((num, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (i + 1) * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-8 rounded-2xl group hover:border-gold/50 transition-all active:scale-95 flex flex-col justify-between"
              >
                <div className="w-full">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                    <Phone className="text-gold" size={24} />
                  </div>
                  <p className="text-xl font-mono font-bold text-white/90 mb-6">
                    {num}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <a 
                    href={`tel:${num}`}
                    className="py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <Phone size={14} />
                    Call Now
                  </a>
                  <a 
                    href={`https://wa.me/234${num.replace(/^0/, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageSquare size={14} />
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="p-8 border border-white/5 rounded-[2rem] bg-luxury-black/50"
          >
            <h3 className="text-xl italic font-serif text-gold-light mb-4 text-center">
              "Excellence in every stroke, precision in every layer."
            </h3>
            <p className="text-white/40 text-sm font-mono text-center">
              © {new Date().getFullYear()}. All rights reserved.
            </p>
          </motion.div>
        </div>
      </section>

      <footer className="pt-20 pb-12 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <div className="flex flex-col items-center group">
              <div className="relative w-64 h-auto mb-4 transition-all duration-500 group-hover:scale-105">
                <div className="absolute inset-0 bg-gold/5 blur-3xl rounded-full opacity-50 transition-opacity duration-700" />
                <img 
                  src="/logo.jpeg" 
                  alt="B Joseph Logo" 
                  className="relative z-10 w-full h-auto mix-blend-screen opacity-90 brightness-110 contrast-125" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <p className="text-white/30 text-xs font-mono uppercase tracking-[0.3em] text-center">
                Premium Interior Craftsmanship
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-white/60">
              <a href="#" onClick={(e) => handleScrollTo(e, '#')} className="hover:text-gold transition-colors">Home</a>
              <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-gold transition-colors">Services</a>
              <a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="hover:text-gold transition-colors">About</a>
              <a href="#portfolio" onClick={(e) => handleScrollTo(e, '#portfolio')} className="hover:text-gold transition-colors">Portfolio</a>
              <a href="#products" onClick={(e) => handleScrollTo(e, '#products')} className="hover:text-gold transition-colors">Products</a>
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href="mailto:bjosephcompany@gmail.com"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all group"
                title="bjosephcompany@gmail.com"
              >
                <Mail size={18} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://tiktok.com/@bjosephcompany" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-luxury-black transition-all"
                title="Follow us on TikTok"
              >
                <Tiktok size={18} />
              </a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-[10px] font-mono tracking-widest uppercase">
              RC No. 9373135 | Licensed Interior Finishers
            </p>
            <p className="text-white/20 text-xs font-mono">
              © {new Date().getFullYear()}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* AI Chatbot Area */}
      <Chatbot />

      <ScrollToTop />

      {/* Decorative floating styles */}
      <style>{`
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes reverse-spin-slow {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-reverse-spin-slow {
          animation: reverse-spin-slow 15s linear infinite;
        }
        .animate-scan {
          animation: scan 4s linear infinite;
        }
      `}</style>
    </div>
  );
}
