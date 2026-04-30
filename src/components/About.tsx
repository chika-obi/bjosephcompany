import { motion } from 'framer-motion';
import { Award, History, Target, CheckCircle2, ShieldCheck, User } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: History,
      title: "Corporate Identity",
      content: "B JOSEPH COMPANIES LTD (RC: 9373135) is a legally registered entity incorporated under the Companies and Allied Matters Act 2020. Our specialized focus is on high-end interior finishing and paint production."
    },
    {
      icon: Target,
      title: "Our Mission",
      content: "To provide innovative, cost-effective, and high-quality interior finishing solutions that transform living and workspaces into masterpieces of comfort and style."
    },
    {
      icon: Award,
      title: "Professional Standards",
      content: "We maintain elite standards in POP ceiling installations, advanced wall screeding, and premium paint production specifically engineered for the West African climate."
    }
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background accents & Images */}
      <div className="absolute top-0 right-0 w-[600px] h-full pointer-events-none opacity-5">
        <img 
          src="/pop10.jpeg" 
          alt="Architectural Accent" 
          className="w-full h-full object-cover blur-[2px]"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">The B Joseph Legacy</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              A Culture of Excellence & <span className="gold-text-gradient">Precision Finishing</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Based in Port Harcourt, B JOSEPH COMPANY LTD has established itself as a premier destination for interior transformation. We aren't just contractors; we are craftsmen dedicated to the art of luxury finishing.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 glass-card rounded-2xl border-l-4 border-l-gold">
                <ShieldCheck className="text-gold w-10 h-10 shrink-0" />
                <div>
                  <h4 className="text-white font-bold">Fully Certified</h4>
                  <p className="text-xs text-white/50">RC No. 9373135 | Incorporated Feb 2026</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Quality Assurance', 'Timely Delivery', 'Innovative Designs', 'Expert Craftsmen'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 className="text-gold w-5 h-5 font-bold" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 w-full lg:w-auto relative"
          >
            <div className="relative h-[500px] md:h-[600px]">
              {/* Decorative Accent */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-display font-black text-white/[0.02] select-none pointer-events-none">
                B J
              </div>

              {/* Main Corporate Image */}
              <motion.div 
                whileHover={{ scale: 1.02, zIndex: 50 }}
                className="absolute top-0 left-0 w-[65%] z-20 group"
              >
                <div className="absolute -inset-4 bg-gold/5 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative glass-card rounded-3xl overflow-hidden aspect-[4/5] border border-white/10 shadow-2xl">
                  <img 
                    src="/md.jpeg" 
                    alt="Managing Director - Corporate"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6">
                    <p className="text-gold font-mono text-xs uppercase tracking-[0.2em] mb-1">Established</p>
                    <h4 className="text-white font-display font-bold text-xl uppercase italic">The Visionary</h4>
                  </div>
                </div>
              </motion.div>

              {/* Field Action Image */}
              <motion.div 
                whileHover={{ scale: 1.05, zIndex: 50 }}
                initial={{ y: 60 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="absolute bottom-0 left-0 w-[55%] z-30 group"
              >
                <div className="absolute -inset-4 bg-gold/10 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative glass-card rounded-3xl overflow-hidden aspect-[4/5] border-2 border-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <img 
                    src="/guy_installing_pop.jpeg" 
                    alt="Managing Director on Site"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gold/10 mix-blend-overlay group-hover:opacity-0 transition-opacity" />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6">
                    <p className="text-gold font-mono text-[8px] uppercase tracking-[0.2em] mb-1">In Action</p>
                    <h4 className="text-white font-display font-bold text-lg uppercase italic">The Craftsman</h4>
                  </div>
                </div>
              </motion.div>

              {/* New Painting Image */}
              <motion.div 
                whileHover={{ scale: 1.05, zIndex: 50 }}
                initial={{ x: 60, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="absolute top-1/2 right-0 w-[50%] -translate-y-1/2 z-40 group"
              >
                <div className="absolute -inset-4 bg-gold/5 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative glass-card rounded-3xl overflow-hidden aspect-square border border-white/20 shadow-2xl">
                  <img 
                    src="/painting.jpeg" 
                    alt="Professional Painting Work"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-gold font-mono text-[8px] uppercase tracking-[0.2em] mb-0.5">Artistry</p>
                    <h4 className="text-white font-display font-bold text-sm uppercase italic">The Finish</h4>
                  </div>
                </div>
              </motion.div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-10 right-10 w-24 h-24 rounded-full border border-gold/20 flex items-center justify-center p-2 z-10 opacity-20 lg:opacity-40"
              >
                <div className="w-full h-full rounded-full border border-dashed border-gold/40 animate-pulse flex items-center justify-center">
                  <span className="text-[8px] text-gold font-mono uppercase tracking-tighter text-center">Quality • Precision • Luxury</span>
                </div>
              </motion.div>
            </div>
            
            <div className="mt-12 lg:mt-8 space-y-2">
              <h3 className="text-3xl font-display font-bold text-white tracking-tight">Expert Leadership</h3>
              <p className="text-gold font-medium italic text-lg leading-relaxed max-w-md">
                "We don't just build ceilings; we engineer architectural experiences that define premium luxury."
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl group hover:border-gold/30 transition-all"
            >
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <item.icon className="text-gold w-7 h-7" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Numbers/Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/5 bg-luxury-gray/20 rounded-[2rem] px-8"
        >
          {[
            { label: 'Corporate Entity', value: 'RC 9373135' },
            { label: 'Projects Completed', value: '250+' },
            { label: 'Happy Clients', value: '180+' },
            { label: 'Paint Colors', value: '500+' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-xl md:text-3xl font-display font-bold text-gold mb-2">{stat.value}</div>
              <div className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-white/40">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
