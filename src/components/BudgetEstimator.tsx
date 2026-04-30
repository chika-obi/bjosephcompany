import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, 
  Ruler, 
  Paintbrush, 
  Construction, 
  Layers, 
  ArrowRight,
  Info,
  DollarSign,
  TrendingUp,
  ChevronDown,
  RotateCcw
} from 'lucide-react';

interface ServiceOption {
  id: string;
  name: string;
  unit: string;
  basePrice: number;
  icon: any;
  options?: { name: string; multiplier: number }[];
}

const SERVICES: ServiceOption[] = [
  { 
    id: 'painting', 
    name: 'Luxury Painting', 
    unit: 'sqm', 
    basePrice: 600, 
    icon: Paintbrush,
    options: [
      { name: 'Emulsion (Matte)', multiplier: 1 },
      { name: 'Satin/Silk (Premium)', multiplier: 1.8 },
      { name: 'Gloss Finish', multiplier: 2.2 }
    ]
  },
  { 
    id: 'pop', 
    name: 'POP Ceiling', 
    unit: 'sqm', 
    basePrice: 5500, 
    icon: Construction,
    options: [
      { name: 'Modern Tray', multiplier: 1 },
      { name: 'Geometric Design', multiplier: 1.3 },
      { name: 'L-Box Hidden LED', multiplier: 1.5 }
    ]
  },
  { 
    id: 'screeding', 
    name: 'Wall Screeding', 
    unit: 'sqm', 
    basePrice: 850, 
    icon: Layers,
    options: [
      { name: 'Standard Smooth', multiplier: 1 },
      { name: 'High-Gloss Glass', multiplier: 1.4 }
    ]
  },
  { 
    id: 'wallpaper', 
    name: 'Wallpaper', 
    unit: 'roll', 
    basePrice: 12000, 
    icon: Layers,
    options: [
      { name: 'Luxury Vinyl', multiplier: 1 },
      { name: 'Fabric Textured', multiplier: 1.6 },
      { name: '3D Embossed', multiplier: 2 }
    ]
  }
];

export default function BudgetEstimator() {
  const [dimensions, setDimensions] = useState({ length: 4, width: 4, height: 3 });
  const [selectedServices, setSelectedServices] = useState<string[]>(['painting']);
  const [serviceSettings, setServiceSettings] = useState<Record<string, number>>({});

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const updateSetting = (serviceId: string, multiplierIndex: number) => {
    setServiceSettings(prev => ({ ...prev, [serviceId]: multiplierIndex }));
  };

  const totals = useMemo(() => {
    const wallArea = 2 * (dimensions.length + dimensions.width) * dimensions.height;
    const ceilingArea = dimensions.length * dimensions.width;
    
    let subtotal = 0;
    const breakdown = SERVICE_CALCULATIONS();

    function SERVICE_CALCULATIONS() {
      return SERVICES.filter(s => selectedServices.includes(s.id)).map(service => {
        const area = service.id === 'pop' ? ceilingArea : wallArea;
        const multiplier = service.options?.[serviceSettings[service.id] || 0]?.multiplier || 1;
        const cost = area * service.basePrice * multiplier;
        subtotal += cost;
        return {
          ...service,
          area,
          cost,
          optionName: service.options?.[serviceSettings[service.id] || 0]?.name || 'Standard'
        };
      });
    }

    return { subtotal, breakdown };
  }, [dimensions, selectedServices, serviceSettings]);

  const reset = () => {
    setDimensions({ length: 4, width: 4, height: 3 });
    setSelectedServices(['painting']);
    setServiceSettings({});
  };

  return (
    <section id="estimator" className="section-padding bg-luxury-black relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/[0.03] blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Inputs Column */}
          <div className="flex-1 space-y-8">
            <div>
              <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Smart Pricing</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                Budget <span className="gold-text-gradient">Estimator</span>
              </h2>
              <p className="text-white/50 text-lg max-w-sm">
                Get an instant estimate for your professional interior finishing. Tailored to your room's unique dimensions.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-8 space-y-8">
              {/* Room Dimensions */}
              <div className="space-y-6">
                <h4 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-xs">
                  <Ruler size={16} className="text-gold" />
                  1. Room Dimensions (Meters)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                  {Object.entries(dimensions).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <label className="text-[10px] text-white/40 uppercase font-mono tracking-widest">{key}</label>
                      <input 
                        type="number"
                        value={value}
                        onChange={(e) => setDimensions(prev => ({ ...prev, [key]: Number(e.target.value) }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors font-mono"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Selection */}
              <div className="space-y-6">
                <h4 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-xs">
                  <Calculator size={16} className="text-gold" />
                  2. Select Services
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                        selectedServices.includes(service.id)
                          ? 'bg-gold/10 border-gold/50 text-gold shadow-lg shadow-gold/5'
                          : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'
                      }`}
                    >
                      <service.icon size={20} />
                      <span className="font-bold text-sm tracking-tight">{service.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Options */}
              <AnimatePresence>
                {selectedServices.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 pt-6 border-t border-white/5"
                  >
                    <h4 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-xs">
                      <TrendingUp size={16} className="text-gold" />
                      3. Custom Finishes
                    </h4>
                    <div className="space-y-4">
                      {SERVICES.filter(s => selectedServices.includes(s.id)).map((service) => (
                        <div key={service.id} className="space-y-2">
                          <label className="text-[10px] text-white/40 uppercase font-mono">{service.name} Style</label>
                          <select 
                            value={serviceSettings[service.id] || 0}
                            onChange={(e) => updateSetting(service.id, Number(e.target.value))}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                          >
                            {service.options?.map((opt, i) => (
                              <option key={i} value={i} className="bg-luxury-black">{opt.name}</option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                onClick={reset}
                className="w-full py-4 border border-white/10 rounded-xl text-white/30 hover:text-white transition-all text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <RotateCcw size={14} />
                Reset Calculation
              </button>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:w-[450px]">
            <div className="sticky top-24 bg-gold rounded-[2.5rem] p-8 md:p-12 text-luxury-black shadow-2xl shadow-gold/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-3xl -translate-y-16 translate-x-16 rounded-full" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-[0.2em] bg-luxury-black/10 px-3 py-1 rounded-full">Estimated Total</span>
                  <DollarSign size={20} />
                </div>
                
                <div className="mb-12">
                  <div className="text-4xl sm:text-5xl md:text-6xl font-display font-bold break-all leading-tight">
                    ₦{totals.subtotal.toLocaleString()}
                  </div>
                  <p className="text-[9px] md:text-[10px] mt-4 font-mono font-bold opacity-60 uppercase tracking-widest leading-relaxed">
                    *Estimated landing cost in Port Harcourt
                  </p>
                </div>

                <div className="space-y-6 mb-12">
                  <h5 className="text-xs font-mono font-bold uppercase tracking-widest border-b border-luxury-black/10 pb-2">Cost Breakdown</h5>
                  {totals.breakdown.length === 0 ? (
                    <p className="text-sm opacity-60 italic">Please select at least one service above to see the calculation.</p>
                  ) : (
                    <div className="space-y-4">
                      {totals.breakdown.map((item) => (
                        <div key={item.id} className="flex justify-between items-start">
                          <div>
                            <div className="font-bold text-sm">{item.name}</div>
                            <div className="text-[10px] opacity-60 font-mono">{item.optionName} • {Math.round(item.area)}{item.unit}</div>
                          </div>
                          <div className="font-display font-bold">₦{item.cost.toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <a 
                  href={`https://wa.me/2348033311751?text=Hello B Joseph Team, I used your Budget Estimator and got a total of ₦${totals.subtotal.toLocaleString()}. Here is my breakdown: ${totals.breakdown.map(b => b.name + ' (' + b.optionName + ')').join(', ')}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-5 bg-luxury-black text-gold rounded-2xl flex items-center justify-center gap-3 font-bold group shadow-xl shadow-black/20 hover:scale-[1.02] transition-transform"
                >
                  Confirm This Quote
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>

                <div className="mt-8 flex items-start gap-3 bg-luxury-black/5 p-4 rounded-xl">
                  <Info size={16} className="shrink-0 mt-0.5 opacity-60" />
                  <p className="text-[10px] leading-relaxed opacity-60 font-medium">
                    This estimate includes premium local materials and expert local labour. Final quote may vary slightly based on actual wall inspection and intricate pattern requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
