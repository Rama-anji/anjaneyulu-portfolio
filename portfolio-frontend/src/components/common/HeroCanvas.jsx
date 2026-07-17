import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
  Lightformer,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

/* A small glossy orbiting sphere */
function Orb({ position, scale, color, speed }) {
  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={2}>
      <mesh position={position} scale={scale} castShadow>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial
          color={color}
          roughness={0.08}
          metalness={0.6}
          envMapIntensity={1.2}
        />
      </mesh>
    </Float>
  );
}

/**
 * Real-time 3D "video-like" scene: a morphing central blob surrounded by
 * orbiting orbs and drifting sparkles. The whole group slowly auto-rotates
 * (cinematic loop) and parallax-follows the pointer. Rendered live every
 * frame by three.js.
 */
function Scene() {
  const group = useRef();

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.12; // continuous cinematic spin
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.25, 0.05);
    g.position.x = THREE.MathUtils.lerp(g.position.x, state.pointer.x * 0.25, 0.05);
  });

  return (
    <group ref={group}>
      {/* Central morphing blob */}
      <Float speed={1.6} rotationIntensity={1} floatIntensity={1.2}>
        <mesh castShadow>
          <icosahedronGeometry args={[1.5, 16]} />
          <MeshDistortMaterial
            color="#2f6bff"
            roughness={0.12}
            metalness={0.55}
            clearcoat={1}
            distort={0.38}
            speed={1.8}
            envMapIntensity={1.1}
          />
        </mesh>
      </Float>

      {/* Orbiting orbs */}
      <Orb position={[2.6, 1.1, -1]} scale={0.34} color="#60a5fa" speed={2.2} />
      <Orb position={[-2.5, -1.1, -0.6]} scale={0.5} color="#a78bfa" speed={1.6} />
      <Orb position={[1.9, -1.7, 0.6]} scale={0.26} color="#93c5fd" speed={2.6} />
      <Orb position={[-2.1, 1.5, 0.4]} scale={0.2} color="#c4b5fd" speed={3} />

      {/* Floating glints */}
      <Sparkles
        count={45}
        scale={[8, 6, 6]}
        size={3}
        speed={0.4}
        opacity={0.6}
        color="#3b82f6"
      />
    </group>
  );
}

export default function HeroCanvas({ className = "" }) {
  return (
    <Canvas
      className={className}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 3]} intensity={1.3} />

      <Suspense fallback={null}>
        <Scene />

        <ContactShadows
          position={[0, -2.2, 0]}
          opacity={0.3}
          scale={14}
          blur={2.8}
          far={4.5}
          color="#1e3a8a"
        />

        {/* Self-contained reflections (no external HDRI / CDN) */}
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={3} position={[0, 3, 4]} scale={[6, 6, 1]} color="#ffffff" />
          <Lightformer intensity={2} position={[-4, 1, 2]} scale={[3, 6, 1]} color="#60a5fa" />
          <Lightformer intensity={1.6} position={[4, -1, 2]} scale={[3, 4, 1]} color="#a78bfa" />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
