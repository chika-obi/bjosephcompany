import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ExternalLink, X, Maximize2, ChevronLeft, ChevronRight, Search, Share2, Twitter, Facebook, MessageSquare } from 'lucide-react';

const projects = [
  { title: "Symmetric Living POP", category: "Ceiling Design", image: "/pop1.jpeg" },
  { title: "Golden Glow Corridor", category: "Interior Finishing", image: "/pop2.jpeg" },
  { title: "Geometric Masterpiece", category: "POP Artistry", image: "/pop3.jpeg" },
  { title: "Modern Ambient Lounge", category: "Wall Designs", image: "/pop4.jpeg" },
  { title: "Luxury Suite Finishing", category: "Full Finishing", image: "/pop5.jpeg" },
  { title: "Artistic Circular POP", category: "Ceiling Design", image: "/pop6.jpeg" },
  { title: "Refined Texture Walls", category: "Wall Designs", image: "/pop7.jpeg" },
  { title: "Grand Hall Ceiling", category: "POP Artistry", image: "/pop8.jpeg" },
  { title: "Minimalist Loft Finish", category: "Interior Finishing", image: "/pop9.jpeg" },
  { title: "Bespoke Lighting POP", category: "Ceiling Design", image: "/pop10.jpeg" },
  { title: "Elegant Dining Space", category: "Wall Designs", image: "/pop11.jpeg" },
  { title: "Architectural Precision", category: "Full Finishing", image: "/pop12.jpeg" },
  { title: "Royal Living Accents", category: "Interior Finishing", image: "/pop13.jpeg" }
];

export default function Portfolio() {
  const [curr, setCurr] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showShare, setShowShare] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const next = () => setCurr((prev) => (prev + 1) % projects.length);
  const prev = () => setCurr((prev) => (prev - 1 + projects.length) % projects.length);

  // Auto-play effect
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlay, curr]);

  const handleShare = (platform: 'twitter' | 'facebook' | 'whatsapp') => {
    const idx = selectedIdx !== null ? selectedIdx : curr;
    const project = projects[idx];
    const shareText = `Check out this amazing ${project.category} work: "${project.title}" by B JOSEPH COMPANY LTD`;
    const shareUrl = window.location.href;
    
    let url = '';
    switch (platform) {
      case 'twitter': url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`; break;
      case 'facebook': url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`; break;
      case 'whatsapp': url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`; break;
    }
    window.open(url, '_blank', 'noreferrer');
  };

  return (
    <section id="portfolio" className="py-32 bg-luxury-black relative overflow-hidden">
      {/* Enhanced Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 blur-[180px] rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold/5 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <span className="text-gold font-mono text-xs md:text-sm tracking-[0.6em] uppercase block mb-4">Elite Selection</span>
            <h2 className="text-4xl md:text-7xl font-display font-bold text-white tracking-tighter">
              Gallery of <span className="gold-text-gradient">Excellence</span>
            </h2>
          </motion.div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <button 
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/40 font-mono text-[9px] md:text-[10px] uppercase tracking-widest hover:border-gold hover:text-gold transition-all"
            >
              <div className={`w-1 md:w-1.5 h-1 md:h-1.5 rounded-full ${isAutoPlay ? 'bg-gold animate-pulse' : 'bg-white/20'}`} />
              Auto Play: {isAutoPlay ? 'ON' : 'OFF'}
            </button>
            <div className="hidden md:block w-32 h-0.5 bg-white/5 relative">
              <motion.div 
                key={curr}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 6, ease: "linear" }}
                className="absolute inset-0 bg-gold"
              />
            </div>
          </div>
        </div>

        <div className="relative group perspective-1000">
          <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden border border-white/5 shadow-2xl bg-luxury-gray/10">
            <AnimatePresence mode="wait" custom={curr}>
              <motion.div
                key={curr}
                initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 cursor-zoom-in"
                onClick={() => setSelectedIdx(curr)}
                onMouseEnter={() => setIsAutoPlay(false)}
                onMouseLeave={() => setIsAutoPlay(true)}
              >
                <img 
                  src={projects[curr].image} 
                  alt={projects[curr].title}
                  className="w-full h-full object-cover brightness-75 group-hover:brightness-90 group-hover:scale-105 transition-all duration-[30s] ease-linear"
                  referrerPolicy="no-referrer"
                />
                
                {/* Parallax Content Layer */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-20 pointer-events-none bg-gradient-to-t from-luxury-black/90 via-luxury-black/20 to-transparent">
                  <motion.div
                    initial={{ opacity: 0, y: 40, x: -20 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="max-w-2xl"
                  >
                    <div className="flex items-center gap-3 md:gap-4 mb-2 md:mb-4">
                      <span className="text-gold font-mono text-[10px] md:text-sm tracking-[0.5em] uppercase">
                        {projects[curr].category}
                      </span>
                      <div className="h-[1px] w-8 md:w-12 bg-gold/30" />
                      <span className="text-white/30 font-mono text-[8px] md:text-[10px]">#{String(curr + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-2xl md:text-7xl font-display font-bold text-white mb-4 md:mb-8 tracking-tight drop-shadow-2xl">
                      {projects[curr].title}
                    </h3>
                    
                    <div className="flex items-center gap-4 md:gap-8">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-gold/40 flex items-center justify-center text-gold backdrop-blur-md pointer-events-auto cursor-pointer group/btn hover:bg-gold hover:text-luxury-black transition-all"
                      >
                        <Maximize2 size={20} className="md:w-6 md:h-6" />
                      </motion.div>
                      <div className="text-white/40 space-y-0.5 md:space-y-1">
                        <p className="text-[8px] md:text-[10px] font-mono uppercase tracking-[0.2em]">Premium Finishing</p>
                        <p className="text-[10px] md:text-xs font-light italic">Built by B JOSEPH</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Luxury Controls */}
          <div className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 z-30">
            <button 
              onClick={prev}
              className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-luxury-black/60 backdrop-blur-2xl border border-white/10 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all shadow-3xl group active:scale-90"
            >
              <ChevronLeft size={24} className="md:w-11 md:h-11 group-hover:-translate-x-2 transition-transform" />
            </button>
          </div>
          <div className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 z-30">
            <button 
              onClick={next}
              className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-luxury-black/60 backdrop-blur-2xl border border-white/10 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all shadow-3xl group active:scale-90"
            >
              <ChevronRight size={24} className="md:w-11 md:h-11 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>

        {/* Dynamic Image Thumbnails */}
        <div className="mt-16 flex justify-center gap-4 px-4 overflow-x-auto pb-10 scrollbar-hide">
          {projects.map((proj, i) => (
            <button
              key={i}
              onClick={() => setCurr(i)}
              className={`relative flex-shrink-0 w-24 h-16 rounded-2xl overflow-hidden transition-all duration-500 border-2 ${
                i === curr ? 'border-gold w-32 scale-110 shadow-lg shadow-gold/20' : 'border-transparent opacity-40 hover:opacity-100 grayscale hover:grayscale-0'
              }`}
            >
              <img src={proj.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt={proj.title} />
              {i === curr && (
                <div className="absolute inset-0 bg-gold/10 mix-blend-overlay" />
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-8">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="group relative px-20 py-6 overflow-hidden rounded-2xl bg-luxury-black border border-gold/50"
          >
            <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10 text-gold group-hover:text-luxury-black font-bold tracking-[0.3em] uppercase text-sm transition-colors">
              Request Custom Design
            </span>
          </motion.a>
        </div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[210] flex items-center justify-center p-4 md:p-12 bg-luxury-black/95 backdrop-blur-xl"
            onClick={() => setSelectedIdx(null)}
          >
            <div className="absolute top-6 right-6 z-[220] flex gap-3">
              {/* Share Toggle */}
              <div className="relative">
                <button 
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                    showShare 
                      ? 'bg-gold text-luxury-black border-gold' 
                      : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                  }`}
                  onClick={(e) => { e.stopPropagation(); setShowShare(!showShare); }}
                >
                  <Share2 size={20} />
                </button>

                <AnimatePresence>
                  {showShare && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      className="absolute top-14 right-0 glass-card p-2 rounded-2xl flex flex-col gap-2 min-w-[160px] shadow-2xl border-white/20"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button 
                        onClick={() => handleShare('whatsapp')}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-emerald-500/10 text-emerald-400 rounded-xl transition-colors text-sm font-bold"
                      >
                        <MessageSquare size={18} />
                        WhatsApp
                      </button>
                      <button 
                        onClick={() => handleShare('twitter')}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-sky-500/10 text-sky-400 rounded-xl transition-colors text-sm font-bold"
                      >
                        <Twitter size={18} />
                        Twitter (X)
                      </button>
                      <button 
                        onClick={() => handleShare('facebook')}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-blue-500/10 text-blue-400 rounded-xl transition-colors text-sm font-bold"
                      >
                        <Facebook size={18} />
                        Facebook
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Close Button */}
              <button 
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-red-500 hover:text-white hover:border-red-500 transition-all shadow-lg"
                onClick={() => { setSelectedIdx(null); setShowShare(false); }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation Buttons */}
            <button 
              className="absolute left-6 z-[220] w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all hidden md:flex"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft size={32} />
            </button>
            <button 
              className="absolute right-6 z-[220] w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all hidden md:flex"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight size={32} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[70vh] md:h-[80vh] rounded-3xl overflow-hidden border border-white/10">
                <motion.img 
                  key={selectedIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  src={projects[selectedIdx].image} 
                  alt={projects[selectedIdx].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Info Overlay */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <span className="text-gold font-mono text-xs uppercase tracking-widest block mb-1">
                  {projects[selectedIdx].category}
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
                  {projects[selectedIdx].title}
                </h3>
                <p className="text-white/40 text-sm mt-2 font-mono">
                  {selectedIdx + 1} / {projects.length}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
