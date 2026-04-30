import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  index: number;
  icon: LucideIcon;
  desc?: string;
  onClick?: () => void;
}

export default function ServiceCard({ title, index, icon: Icon, desc, onClick }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: index * 0.1 
      }}
      viewport={{ once: true, margin: "-10%" }}
      whileHover={{ 
        y: -12,
        scale: 1.02,
        transition: { type: "spring", stiffness: 400, damping: 10 }
      }}
      onClick={onClick}
      className="glass-card group p-8 rounded-[2rem] flex flex-col items-start gap-4 transition-all duration-500 hover:border-gold/30 cursor-pointer overflow-hidden relative shadow-lg hover:shadow-gold/5"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gold/5 border border-gold/10 flex items-center justify-center group-hover:bg-gold/10 transition-colors duration-500">
          <Icon className="text-gold w-7 h-7" />
        </div>
      </div>

      <div className="relative z-10 space-y-4">
        <h3 className="text-2xl font-display font-bold group-hover:text-gold transition-colors duration-500">
          {title}
        </h3>
        <p className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-2 uppercase font-mono tracking-tighter">
          {desc || `Elite architectural ${title.toLowerCase()} finishing.`}
        </p>
        <div className="pt-4 flex items-center gap-2 text-gold font-bold text-[10px] uppercase tracking-[0.3em] group-hover:gap-4 transition-all duration-500">
          <span>Master Service</span>
          <div className="w-6 h-[1px] bg-gold/20 group-hover:bg-gold group-hover:w-12 transition-all duration-500" />
        </div>
      </div>
    </motion.div>
  );
}
