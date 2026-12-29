import { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  PerspectiveCamera, 
  OrbitControls, 
  Stage, 
  MeshDistortMaterial, 
  RoundedBox,
  Text,
  Float,
  ContactShadows
} from '@react-three/drei';
import ProceduralEnvironment from './ProceduralEnvironment';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Paintbrush, 
  Layout, 
  Layers, 
  Check, 
  RotateCcw,
  Info,
  Sparkles,
  Blocks
} from 'lucide-react';
import SmartAIVisualizer from './SmartAIVisualizer';

// Configuration for the visualizer
const CONFIG = {
  colors: [
    { name: 'Classic White', hex: '#ffffff' },
    { name: 'Luxury Gold', hex: '#D4AF37' },
    { name: 'Port Blue', hex: '#1e3a8a' },
    { name: 'Modern Gray', hex: '#3f3f46' },
    { name: 'Sage Green', hex: '#365314' },
  ],
  ceilings: [
    { id: 'flat', name: 'Minimalist Flat', height: 0.1 },
    { id: 'tray', name: 'Modern Tray', height: 0.3 },
    { id: 'geometric', name: 'Geometric Design', height: 0.5 },
  ],
  textures: [
    { id: 'smooth', name: 'Silk Smooth', distort: 0 },
    { id: 'thylorean', name: 'Thylorean', distort: 0.2 },
    { id: 'gravitex', name: 'Gravitex', distort: 0.4 },
  ]
};

function Room({ wallColor, ceilingStyle, wallTexture }: any) {
  return (
    <group position={[0, -1, 0]}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.1} metalness={0.2} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 2, -4]} receiveShadow>
        <boxGeometry args={[8, 4, 0.2]} />
        <MeshDistortMaterial 
          color={wallColor} 
          speed={0} 
          distort={wallTexture.distort} 
          radius={1}
          roughness={0.4}
        />
      </mesh>

      {/* Side Walls */}
      <mesh position={[-4, 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[8, 4, 0.2]} />
        <meshStandardMaterial color={wallColor} roughness={0.6} />
      </mesh>
      
      <mesh position={[4, 2, 1.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[5, 4, 0.2]} />
        <meshStandardMaterial color={wallColor} roughness={0.6} />
      </mesh>

      {/* POP Ceiling */}
      <group position={[0, 4, 0]}>
        {/* Main Base */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <boxGeometry args={[8.2, 0.2, 8.2]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Dynamic Ceiling Feature */}
        {ceilingStyle.id === 'tray' && (
          <mesh position={[0, -0.15, 0]} receiveShadow>
            <boxGeometry args={[6, 0.3, 6]} />
            <meshStandardMaterial color="#f8f8f8" />
            {/* Cove lighting simulation */}
            <pointLight position={[0, -0.2, 0]} intensity={0.5} distance={10} color="#D4AF37" />
          </mesh>
        )}

        {ceilingStyle.id === 'geometric' && (
          <group position={[0, -0.2, 0]}>
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} rotation={[0, (i * Math.PI) / 2, 0]} position={[1.5, 0, 1.5]} receiveShadow>
                <boxGeometry args={[2, 0.4, 2]} />
                <meshStandardMaterial color="#eeeeee" />
              </mesh>
            ))}
            <pointLight position={[0, -0.3, 0]} intensity={1} distance={8} color="#ffffff" />
          </group>
        )}
      </group>

      {/* Decorative Pillar */}
      <mesh position={[2, 2, 2]} castShadow>
        <boxGeometry args={[0.5, 4, 0.5]} />
        <meshStandardMaterial color="#ffffff" metalness={0.1} />
      </mesh>

      {/* Room Accent */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-2, 1.5, -2]} castShadow>
          <octahedronGeometry args={[0.5]} />
          <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.1} />
        </mesh>
      </Float>
    </group>
  );
}

export default function RoomVisualizer() {
  const [mode, setMode] = useState<'3d' | 'ai'>('3d');
  const [wallColor, setWallColor] = useState(CONFIG.colors[0]);
  const [ceiling, setCeiling] = useState(CONFIG.ceilings[0]);
  const [texture, setTexture] = useState(CONFIG.textures[0]);
  const [activeTab, setActiveTab] = useState<'paint' | 'ceiling' | 'texture'>('paint');

  const reset = () => {
    setWallColor(CONFIG.colors[0]);
    setCeiling(CONFIG.ceilings[0]);
    setTexture(CONFIG.textures[0]);
  };

  return (
    <section id="visualizer" className="section-padding bg-[#050505] relative overflow-hidden min-h-screen flex flex-col">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-gold/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex-1 flex flex-col">
        <div className="text-center mb-12">
          <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Interactive Studio</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Design Your <span className="gold-text-gradient">Space</span>
          </h2>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <button 
              onClick={() => setMode('3d')}
              className={`px-6 py-3 rounded-2xl flex items-center gap-2 font-bold transition-all ${
                mode === '3d' ? 'bg-gold text-luxury-black' : 'bg-white/5 text-white/40 hover:bg-white/10'
              }`}
            >
              <Blocks size={18} />
              3D Planner
            </button>
            <button 
              onClick={() => setMode('ai')}
              className={`px-6 py-3 rounded-2xl flex items-center gap-2 font-bold transition-all ${
                mode === 'ai' ? 'gold-gradient text-luxury-black shadow-lg shadow-gold/20' : 'bg-white/5 text-white/40 hover:bg-white/10'
              }`}
            >
              <Sparkles size={18} />
              AI Personalizer
            </button>
          </div>

          <p className="max-w-2xl mx-auto text-white/50">
            {mode === '3d' 
              ? "Experiment with our premium finishes in a virtual environment. Customize wall colors, architectural ceiling styles, and bespoke textures." 
              : "Upload a real photo of your room and let our AI visualize how B Joseph premium finishes will transform your actual home."}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'ai' ? (
            <motion.div
              key="ai-visualizer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <SmartAIVisualizer />
            </motion.div>
          ) : (
            <motion.div
              key="3d-visualizer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12"
            >
              {/* Controls Panel */}
              <div className="lg:col-span-1 space-y-6">
                <div className="glass-card rounded-[2rem] p-6 lg:p-8 space-y-8 sticky top-24">
                  {/* Category Tabs */}
                  <div className="flex p-1 bg-white/5 rounded-2xl border border-white/5 overflow-x-auto scrollbar-hide">
                    {[
                      { id: 'paint', icon: Paintbrush },
                      { id: 'ceiling', icon: Layout },
                      { id: 'texture', icon: Layers },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex-1 flex items-center justify-center py-3 rounded-xl transition-all ${
                          activeTab === tab.id ? 'bg-gold text-luxury-black' : 'text-white/40 hover:text-white'
                        }`}
                      >
                        <tab.icon size={20} />
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Controls Content */}
                  <div>
                    <AnimatePresence mode="wait">
                      {activeTab === 'paint' && (
                        <motion.div
                          key="paint"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="space-y-4"
                        >
                          <h4 className="text-white font-bold flex items-center gap-2">
                            <Paintbrush size={16} className="text-gold" />
                            Wall Colors
                          </h4>
                          <div className="grid grid-cols-5 gap-3">
                            {CONFIG.colors.map((color) => (
                              <button
                                key={color.hex}
                                onClick={() => setWallColor(color)}
                                className={`aspect-square rounded-full border-2 transition-all relative ${
                                  wallColor.hex === color.hex ? 'border-gold' : 'border-transparent hover:scale-110'
                                }`}
                                style={{ backgroundColor: color.hex }}
                                title={color.name}
                              >
                                {wallColor.hex === color.hex && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <Check size={12} className={color.hex === '#ffffff' ? 'text-black' : 'text-white'} />
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                          <p className="text-white/40 text-xs font-mono">{wallColor.name}</p>
                        </motion.div>
                      )}

                      {activeTab === 'ceiling' && (
                        <motion.div
                          key="ceiling"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="space-y-4"
                        >
                          <h4 className="text-white font-bold flex items-center gap-2">
                            <Layout size={16} className="text-gold" />
                            POP Ceiling Styles
                          </h4>
                          <div className="space-y-3">
                            {CONFIG.ceilings.map((c) => (
                              <button
                                key={c.id}
                                onClick={() => setCeiling(c)}
                                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                                  ceiling.id === c.id 
                                    ? 'bg-gold/10 border-gold text-gold' 
                                    : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                                }`}
                              >
                                <span className="text-sm font-bold">{c.name}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {activeTab === 'texture' && (
                        <motion.div
                          key="texture"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="space-y-4"
                        >
                          <h4 className="text-white font-bold flex items-center gap-2">
                            <Layers size={16} className="text-gold" />
                            Wall Textures
                          </h4>
                          <div className="space-y-3">
                            {CONFIG.textures.map((t) => (
                              <button
                                key={t.id}
                                onClick={() => setTexture(t)}
                                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                                  texture.id === t.id 
                                    ? 'bg-gold/10 border-gold text-gold' 
                                    : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                                }`}
                              >
                                <span className="text-sm font-bold">{t.name}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex flex-col gap-4">
                    <button 
                      onClick={reset}
                      className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                    >
                      <RotateCcw size={14} />
                      Reset View
                    </button>
                    <a 
                      href="#contact"
                      className="w-full py-4 gold-gradient text-luxury-black font-bold rounded-xl text-center shadow-lg shadow-gold/20"
                    >
                      Get This Look
                    </a>
                  </div>
                </div>
              </div>

              {/* Visualizer Canvas */}
              <div className="lg:col-span-3 min-h-[500px] bg-[#0c0c0c] rounded-[2.5rem] border border-white/5 overflow-hidden relative group">
                <Canvas shadows dpr={[1, 2]}>
                  <Suspense fallback={null}>
                    <PerspectiveCamera makeDefault position={[6, 3, 6]} fov={45} />
                    <OrbitControls 
                      enableZoom={true} 
                      maxPolarAngle={Math.PI / 2.1} 
                      minDistance={4} 
                      maxDistance={12} 
                      autoRotate 
                      autoRotateSpeed={0.5} 
                    />
                    
                    <Stage environment={null} intensity={0.6}>
                      <Room 
                        wallColor={wallColor.hex} 
                        ceilingStyle={ceiling} 
                        wallTexture={texture} 
                      />
                    </Stage>

                    <ProceduralEnvironment intensity={0.8} />
                    <ContactShadows resolution={1024} scale={15} blur={2} opacity={0.6} far={10} color="#000000" />
                  </Suspense>
                </Canvas>

                {/* Hint overlay */}
                <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-luxury-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 pointer-events-none">
                  <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center">
                    <RotateCcw size={10} className="text-gold animate-spin-slow" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-white/50">Drag to rotate • Scroll to zoom</span>
                </div>

                {/* Info overlay */}
                <div className="absolute top-6 left-6 p-4 bg-luxury-black/40 backdrop-blur-md rounded-2xl border border-white/5 max-w-[180px]">
                  <div className="text-[10px] text-gold uppercase tracking-[0.2em] mb-2 font-bold">Selection Info</div>
                  <div className="space-y-2">
                    <div>
                      <div className="text-[9px] text-white/30 uppercase tracking-widest font-mono">Current Style</div>
                      <div className="text-xs text-white font-bold truncate">{wallColor.name}</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-white/30 uppercase tracking-widest font-mono">Ceiling</div>
                      <div className="text-xs text-white font-bold truncate">{ceiling.name}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
