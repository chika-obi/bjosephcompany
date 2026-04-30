import { motion } from 'framer-motion';

interface ProductCardProps {
  name: string;
  index: number;
}

const productImages: Record<string, string> = {
  'Pop Cement': '/POP.png',
  'Silk Paint': '/silkPaint.jpeg',
  'Matt Paint': 'data:image/jpeg;base64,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',
  'Emulsion Paint': 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=800',
  'Wall Screeding Putty': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqFOUy2QLM0mGK1lS_EYMfD1m_OZEKLIE3xQ&s',
  'Chemicals for Paint Production': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUDQVoE5S07fsTYvPtrv9ip6dp7WIlaEGO6g&s'
};

export default function ProductCard({ name, index }: ProductCardProps) {
  const bgImage = productImages[name] || 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=800';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative overflow-hidden rounded-[2rem] border border-white/5 group h-80 flex flex-col justify-end p-8 bg-luxury-gray/50 shadow-2xl"
    >
      {/* Product Image Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"
        />
        <img 
          src={bgImage} 
          alt={name} 
          className="w-full h-full object-cover transition-all duration-1000 opacity-40 group-hover:opacity-100 group-hover:scale-110 saturate-[0.8] group-hover:saturate-100"
          referrerPolicy="no-referrer"
        />
        {/* Refined Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent z-20 group-hover:via-luxury-black/20 transition-all duration-700 underline-offset-8" />
      </div>
      
      <div className="relative z-30 transform transition-transform duration-500 group-hover:translate-x-2">
        <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-2 group-hover:translate-y-0">
          <div className="w-6 h-[1px] bg-gold" />
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-gold-light">Premium Selection</span>
        </div>
        <h4 className="text-2xl font-display font-extrabold text-white group-hover:text-gold transition-colors leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          {name}
        </h4>
        <div className="w-16 h-1 mt-4 bg-gradient-to-r from-gold via-gold-light to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left rounded-full" />
      </div>

      {/* Decorative Corner Element */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
}
