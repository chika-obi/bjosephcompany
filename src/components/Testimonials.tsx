import { motion } from 'framer-motion';
import { Quote, Star, CheckCircle2, User } from 'lucide-react';

const testimonials = [
  {
    name: "Engr. David Okon",
    role: "Property Developer",
    project: "Modern Mansion Residency",
    service: "Full POP & Painting",
    img: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&q=80&w=200",
    content: "B Joseph Company delivered beyond my expectations on the Pop Ceiling project. Their attention to detail and professional finish is unmatched in Port Harcourt. They are my first choice for all luxury developments.",
    stars: 5
  },
  {
    name: "Dr. Amaka Williams",
    role: "Executive Homeowner",
    project: "Golf Estate Villa",
    service: "Silk Paint & Screeding",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200",
    content: "The quality of their Matt and Silk paints is incredible. My house looks brand new after 2 years. The screeding is so smooth it feels like glass. Highly professional team.",
    stars: 5
  },
  {
    name: "Arc. Ibrahim Musa",
    role: "Senior Architect",
    project: "Federal Secretariat Annexe",
    service: "Large-Scale Industrial Paint",
    img: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=200",
    content: "Working with B Joseph on the wall design was a breeze. They understand architectural requirements and execute with precision. Their production capacity for mass chemicals is impressive.",
    stars: 5
  },
  {
    name: "Chief Peter Obi",
    role: "Business Mogul",
    project: "Corporate HQ Office",
    service: "Geometric POP Design",
    img: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=200",
    content: "The geometric POP patterns they installed in our boardroom are a conversation starter. Clean lines, perfect levels, and impeccable lighting integration. Truly world-class.",
    stars: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden bg-luxury-black">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-luxury-gray/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-gold/[0.03] blur-[100px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Client Feedback</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
              Crafting <span className="gold-text-gradient">Trust</span> Through <br />
              Superior Execution
            </h2>
          </div>
          <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl">
            <div className="flex -space-x-3">
              {testimonials.map((t, i) => (
                <img key={i} src={t.img} alt={t.name} className="w-10 h-10 rounded-full border-2 border-luxury-black object-cover" />
              ))}
            </div>
            <div className="text-sm font-bold text-white/80">
              <span className="text-gold">500+</span> Satisfied Clients
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card group p-10 rounded-[3rem] relative overflow-hidden flex flex-col h-full border border-white/5 hover:border-gold/30 transition-all duration-500 shadow-2xl hover:shadow-gold/10"
            >
              <Quote className="absolute top-8 right-10 text-gold/10 w-16 h-16 pointer-events-none group-hover:text-gold/20 transition-colors" />
              
              {/* Project Tag */}
              <div className="flex items-center gap-2 mb-8">
                <span className="px-3 py-1 bg-gold/10 border border-gold/20 rounded-full text-[10px] uppercase font-bold tracking-widest text-gold">
                  {testimonial.service}
                </span>
                <span className="text-white/20 text-[10px] uppercase tracking-widest font-mono">
                  {testimonial.project}
                </span>
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} className="text-gold fill-gold w-3.5 h-3.5" />
                ))}
              </div>

              <p className="text-lg md:text-xl text-white/90 font-display leading-relaxed mb-10 flex-grow relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-5 border-t border-white/5 pt-8 mt-auto">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gold/20 rounded-full blur group-hover:bg-gold/40 transition-all opacity-0 group-hover:opacity-100" />
                  <img 
                    src={testimonial.img} 
                    alt={testimonial.name}
                    className="relative w-14 h-14 rounded-full object-cover border border-gold/20 grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-gold transition-colors">
                    {testimonial.name}
                  </h4>
                  <div className="flex items-center gap-2 text-white/40 font-mono text-xs uppercase tracking-widest mt-1">
                    <CheckCircle2 size={12} className="text-gold" />
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 text-white/30 hover:text-gold transition-all font-mono text-xs uppercase tracking-[0.3em] group"
          >
            Become our next success story
            <div className="w-12 h-px bg-white/10 group-hover:bg-gold group-hover:w-20 transition-all" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
