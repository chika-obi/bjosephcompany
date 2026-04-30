import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  Sparkles, 
  Camera, 
  RefreshCcw, 
  Check,
  ChevronRight,
  Info,
  Maximize2,
  Trash2,
  Paintbrush
} from 'lucide-react';
import { transformSpace } from '../services/visualizerService';

const THEMES = [
  { id: 'gold', name: 'Luxury Gold & White', color: '#D4AF37' },
  { id: 'royal', name: 'Royal Blue & Silver', color: '#1e3a8a' },
  { id: 'minimal', name: 'Modern Charcoal & Ash', color: '#3f3f46' },
  { id: 'earth', name: 'Terracotta & Sage', color: '#365314' },
];

export default function SmartAIVisualizer() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setTransformedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startTransformation = async () => {
    if (!originalImage) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const result = await transformSpace(originalImage, selectedTheme.name);
      setTransformedImage(result);
    } catch (err: any) {
      setError(err.message || "AI was unable to process this image. Please try another photo.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clear = () => {
    setOriginalImage(null);
    setTransformedImage(null);
    setError(null);
  };

  return (
    <div className="w-full space-y-8">
      {!originalImage ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => fileInputRef.current?.click()}
          className="group relative h-[400px] rounded-[3rem] border-2 border-dashed border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-gold/30 transition-all flex flex-col items-center justify-center cursor-pointer p-12 text-center"
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleUpload} 
            className="hidden" 
            accept="image/*" 
          />
          <div className="w-20 h-20 rounded-3xl bg-gold/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Upload className="text-gold w-10 h-10" />
          </div>
          <h3 className="text-2xl font-display font-bold text-white mb-2">Upload Your Room Photo</h3>
          <p className="text-white/40 max-w-sm mb-8">
            Snap a photo of your current space. Our AI will visualize professional B Joseph finishes on your own walls.
          </p>
          <div className="px-6 py-3 bg-white/5 rounded-full text-[10px] font-mono uppercase tracking-widest text-gold/60 border border-white/5 group-hover:border-gold/20 transition-all">
            Supports JPEG, PNG • Max 5MB
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full min-h-[600px]">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-[2.5rem] p-8 space-y-8">
              <div>
                <h4 className="text-white font-bold flex items-center gap-2 uppercase tracking-widest text-xs mb-6">
                  <Sparkles size={16} className="text-gold" />
                  Step 1: Choose Theme
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme)}
                      className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                        selectedTheme.id === theme.id 
                          ? 'bg-gold/10 border-gold text-gold' 
                          : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.color }} />
                        <span className="font-bold text-sm">{theme.name}</span>
                      </div>
                      {selectedTheme.id === theme.id && <Check size={16} />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 space-y-4">
                <button
                  onClick={startTransformation}
                  disabled={isProcessing}
                  className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all shadow-xl ${
                    isProcessing 
                      ? 'bg-white/10 text-white/40 cursor-wait' 
                      : 'gold-gradient text-luxury-black shadow-gold/20 hover:scale-[1.02]'
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <RefreshCcw className="animate-spin" size={20} />
                      AI Analyzing Space...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Generate Vision
                    </>
                  )}
                </button>
                <button 
                  onClick={clear}
                  className="w-full py-4 text-xs font-mono uppercase tracking-widest text-white/30 hover:text-red-400 flex items-center justify-center gap-2 transition-colors"
                >
                  <Trash2 size={14} />
                  Change Photo
                </button>
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center font-medium">
                  {error}
                </div>
              )}
            </div>

            <div className="p-6 bg-gold/5 border border-gold/10 rounded-[2rem] flex items-start gap-4">
              <Info size={20} className="text-gold shrink-0 mt-1" />
              <p className="text-[10px] leading-relaxed text-white/40 font-medium">
                Our AI considers lighting, architectural features, and furniture to provide a hyper-realistic preview of how B Joseph finishes will look in your unique space.
              </p>
            </div>
          </div>

          {/* Visualization Area */}
          <div className="lg:col-span-8 relative">
            <AnimatePresence mode="wait">
              {!transformedImage ? (
                <motion.div 
                  key="original"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full min-h-[500px] rounded-[3rem] overflow-hidden border border-white/10 relative group"
                >
                  <img 
                    src={originalImage} 
                    alt="Original Space" 
                    className="w-full h-full object-cover grayscale opacity-50" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-luxury-black/40 flex flex-col items-center justify-center">
                    <Camera className="w-16 h-16 text-white/10 mb-4" />
                    <span className="text-[10px] uppercase font-mono tracking-widest text-white/40">Ready for Transformation</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="transformed"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full h-full min-h-[500px] rounded-[3rem] overflow-hidden border border-gold/20 shadow-2xl relative group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    <div className="relative border-r border-white/10">
                      <img 
                        src={originalImage} 
                        alt="Before" 
                        className="w-full h-full object-cover brightness-50" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 left-6 px-4 py-2 bg-luxury-black/80 backdrop-blur-md rounded-full text-[10px] font-mono text-white/60 tracking-widest uppercase">
                        Original Space
                      </div>
                    </div>
                    <div className="relative">
                      <img 
                        src={transformedImage} 
                        alt="After" 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 right-6 px-4 py-2 bg-gold text-luxury-black rounded-full text-[10px] font-mono font-black tracking-widest uppercase shadow-lg">
                        B Joseph Transformation
                      </div>
                      
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-gold/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {isProcessing && (
              <div className="absolute inset-0 bg-luxury-black/60 backdrop-blur-sm z-50 flex items-center justify-center rounded-[3rem]">
                <div className="text-center space-y-6">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 rounded-full border-4 border-gold/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-gold animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Paintbrush className="text-gold w-8 h-8 animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <h5 className="text-xl font-display font-bold text-white">Generating Vision...</h5>
                    <p className="text-white/40 text-xs font-mono uppercase tracking-widest mt-2">Designing walls & ceiling features</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
