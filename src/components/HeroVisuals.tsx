import { motion } from 'framer-motion';

export default function HeroVisuals() {
  const particles = Array.from({ length: 30 });

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Dynamic Ambient Blobs */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full"
      />
      
      <motion.div 
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -80, 0],
          y: [0, 40, 0],
        }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-gold/10 blur-[150px] rounded-full"
      />

      {/* Floating Sparkles/Particles */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gold/20 rounded-full"
          initial={{ 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%`,
            opacity: 0,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            top: ['105%', '-5%'],
            opacity: [0, 0.4, 0],
            x: [0, (Math.random() - 0.5) * 100, 0]
          }}
          transition={{ 
            duration: Math.random() * 15 + 15, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * -30 // Pre-spread them
          }}
        />
      ))}

      {/* Subtle Scanning Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} 
      />
    </div>
  );
}
