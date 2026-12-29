import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  ContactShadows, 
  PresentationControls, 
  Torus,
  Cylinder,
  Box,
  Box as MeshBox,
  Sparkles,
  RoundedBox
} from '@react-three/drei';
import * as THREE from 'three';
import ProceduralEnvironment from './ProceduralEnvironment';

// --- THE MASTER POP INSTALLATION CONCEPT (KEPT AT THE TOP) ---
function MasterPOPConcept() {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!group.current) return;
    // Slow, majestic rotation
    group.current.rotation.y = state.clock.getElapsedTime() * 0.15;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {/* 1. Main Foundation Slab (The Base) */}
      <Box args={[6, 0.2, 6]} position={[0, 2.5, 0]}>
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </Box>

      {/* 2. Primary Outer Tier (Large Square Recess) */}
      <group position={[0, 2.3, 0]}>
        {/* Bordering walls of the recess */}
        {[
          [2.5, 0, 0], [-2.5, 0, 0], [0, 0, 2.5], [0, 0, -2.5]
        ].map((pos, i) => (
          <Box 
            key={i} 
            args={i < 2 ? [0.2, 0.4, 5.2] : [5.2, 0.4, 0.2]} 
            position={pos as [number, number, number]}
          >
            <meshStandardMaterial color="#f8f8f8" roughness={0.3} />
          </Box>
        ))}
      </group>

      {/* 3. The Circular Central Tier (Architectural Masterpiece) */}
      <group position={[0, 2, 0]}>
        {/* Tier 1: Large Ring */}
        <Torus args={[2, 0.15, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </Torus>
        
        {/* Tier 2: Recessed Inner Glow Ring */}
        <Torus args={[1.7, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={5} />
        </Torus>

        {/* Tier 3: Secondary Stepped Ring */}
        <Torus args={[1.5, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </Torus>

        {/* Tier 4: Medallion Base */}
        <Cylinder args={[0.8, 0.8, 0.15, 64]} position={[0, -0.2, 0]}>
          <meshStandardMaterial color="#f0f0f0" roughness={0.5} />
        </Cylinder>

        {/* Decorative Ornamental Details Around Medallion */}
        {[...Array(12)].map((_, i) => (
          <mesh 
            key={i} 
            position={[
              Math.cos((i / 12) * Math.PI * 2) * 1.1,
              -0.1,
              Math.sin((i / 12) * Math.PI * 2) * 1.1
            ]}
            rotation={[0, -(i / 12) * Math.PI * 2, 0]}
          >
            <Box args={[0.1, 0.05, 0.3]}>
              <meshStandardMaterial color="#D4AF37" metalness={0.5} />
            </Box>
          </mesh>
        ))}
      </group>

      {/* 4. Central Luxury Fixture (Crystal / Gold Accent) */}
      <group position={[0, 1.5, 0]}>
        <Float speed={2} floatIntensity={1}>
          {/* Main Gold Orb */}
          <mesh>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshPhysicalMaterial color="#D4AF37" metalness={1} roughness={0} clearcoat={1} />
          </mesh>
          {/* Radiant Halo */}
          <Torus args={[0.4, 0.01, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={2} />
          </Torus>
          <Sparkles count={20} scale={2} size={2} speed={0.5} color="#D4AF37" />
        </Float>
      </group>
    </group>
  );
}

function GridAtmosphere() {
  return (
    <group>
      <gridHelper args={[40, 40, '#D4AF37', '#0a0a0a']} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -8]} />
      <Sparkles count={100} scale={15} size={1} speed={0.2} color="#D4AF37" opacity={0.3} />
    </group>
  );
}

export default function ThreeScene() {
  return (
    <div className="w-full h-[600px] md:h-[900px] cursor-grab active:cursor-grabbing relative bg-[#020202] rounded-[60px] overflow-hidden shadow-2xl border border-white/5 group">
      <Canvas 
        shadows 
        dpr={[1, 2]} 
        camera={{ position: [0, 0, 12], fov: 35 }}
      >
        <color attach="background" args={['#020202']} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[20, 20, 20]} angle={0.2} penumbra={1} intensity={3} castShadow />
        <pointLight position={[-20, -10, -10]} intensity={4} color="#D4AF37" />
        <directionalLight position={[0, 10, 5]} intensity={1.5} />

        <PresentationControls
          global
          snap
          speed={1.2}
          rotation={[0.2, 0.2, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 2, Math.PI / 2]}
        >
          <group rotation={[-0.4, 0, 0]} position={[0, -1, 0]}> 
            <MasterPOPConcept />
          </group>
        </PresentationControls>

        <ContactShadows 
          position={[0, -5, 0]} 
          opacity={0.6} 
          scale={30} 
          blur={3} 
          far={10} 
          color="#D4AF37"
        />
        
        <GridAtmosphere />
        <ProceduralEnvironment />
      </Canvas>

      {/* LUXURY UI HUD OVERLAY REMOVED */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex items-center gap-16 font-display text-[10px] uppercase tracking-[0.5em] text-white/30 transition-all duration-700 group-hover:text-gold/60">
        <span>Master Tiered Design</span>
        <div className="w-1 h-1 rounded-full bg-gold/20" />
        <span>Recessed Glo</span>
        <div className="w-1 h-1 rounded-full bg-gold/20" />
        <span>Geometric Mastery</span>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
