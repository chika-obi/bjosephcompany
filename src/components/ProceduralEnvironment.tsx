import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ProceduralEnvironmentProps {
  intensity?: number;
}

/**
 * Generates a zero-network procedural studio environment map using Three.js
 * RoomEnvironment + PMREMGenerator, avoiding external HDR fetches.
 */
export default function ProceduralEnvironment({ intensity = 1 }: ProceduralEnvironmentProps) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnvironment = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);

    const prevEnv = scene.environment;
    const prevIntensity = scene.environmentIntensity;

    scene.environment = envTarget.texture;
    scene.environmentIntensity = intensity;

    return () => {
      scene.environment = prevEnv;
      scene.environmentIntensity = prevIntensity;
      envTarget.dispose();
      roomEnvironment.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene, intensity]);

  return null;
}
