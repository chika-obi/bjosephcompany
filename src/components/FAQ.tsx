import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What areas in Nigeria do you cover?",
    answer: "While we are headquartered in Port Harcourt, Rivers State, we undertake premium interior finishing projects across all major cities in Nigeria, including Lagos, Abuja, and Owerri."
  },
  {
    question: "How do you determine project pricing?",
    answer: "Pricing is based on the scope of work, material selection, and site dimensions. We provide detailed, transparent quotations after an initial site inspection or review of your architectural plans."
  },
  {
    question: "What is the typical timeline for a POP ceiling project?",
    answer: "A standard residential POP ceiling project usually takes between 5 to 14 days, depending on the complexity of the designs and the total square footage. We prioritize both speed and precision."
  },
  {
    question: "Do you manufacture your own paint?",
    answer: "Yes, B JOSEPH COMPANY LTD manufactures high-quality Silk, Matt, and Emulsion paints specifically formulated for durability and weather resistance in the West African climate."
  },
  {
    question: "Can I request a custom wall texture or design?",
    answer: "Absolutely! We specialize in bespoke Thylorean and Gravitex wall designs. Our artists can create custom textures and patterns tailored to your unique interior vision."
  },
  {
    question: "Do you offer warranties on your finishing work?",
    answer: "Yes, we stand by our craftsmanship. All our projects come with a standard quality guarantee. The specific duration and terms depend on the service provided."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding relative overflow-hidden bg-luxury-black">
      {/* Background motif */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none grayscale contrast-200">
        <img 
          src="/pop10.jpeg" 
          alt="Architectural Motif" 
          className="w-full h-full object-cover scale-150 rotate-12"
          referrerPolicy="no-referrer"
        />
      </div>
      {/* Background glow */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block underline decoration-gold/30 underline-offset-8">Information Center</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white flex items-center justify-center gap-4">
            <HelpCircle className="text-gold" />
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === i ? 'bg-white/5 border-gold/30 shadow-lg' : 'bg-white/[0.02] border-white/5 hover:border-white/10'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
              >
                <span className={`text-lg font-display font-medium transition-colors ${openIndex === i ? 'text-gold' : 'text-white/80'}`}>
                  {faq.question}
                </span>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                  openIndex === i ? 'border-gold text-gold rotate-0' : 'border-white/10 text-white/40 rotate-90'
                }`}>
                  {openIndex === i ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-white/60 leading-relaxed font-light">
                      <div className="w-full h-px bg-white/5 mb-6" />
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12 p-6 glass-card rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-white/50 text-sm">
            Still have questions? Our team is ready to assist you.
          </p>
          <a 
            href="#contact" 
            className="text-gold font-bold text-sm tracking-widest uppercase flex items-center gap-2 hover:gap-3 transition-all"
          >
            Contact Support <span className="text-lg">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
