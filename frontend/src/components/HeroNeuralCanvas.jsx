import React, { Component, useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function NeuralNetworkScene({ reducedMotion }) {
  const groupRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const particlesRef = useRef(null);

  const { nodePositions, linePositions, particlePositions } = useMemo(() => {
    const nodeCount = 34;
    const nodes = [];
    const radius = 1.68;

    // Golden-angle Fibonacci sphere distribution for clean 3D neural nodes
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const scale = radius * (0.86 + (i % 3) * 0.08);
      nodes.push(
        new THREE.Vector3(Math.cos(theta) * r * scale, y * scale, Math.sin(theta) * r * scale)
      );
    }

    const nodeFlat = new Float32Array(nodeCount * 3);
    nodes.forEach((v, idx) => {
      nodeFlat[idx * 3] = v.x;
      nodeFlat[idx * 3 + 1] = v.y;
      nodeFlat[idx * 3 + 2] = v.z;
    });

    const lines = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.38) {
          lines.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }

    const particleCount = 120;
    const pArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = (i * 2.39996) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const dist = 2.3 + ((i * 17) % 15) * 0.08;
      pArray[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      pArray[i * 3 + 1] = dist * Math.cos(phi);
      pArray[i * 3 + 2] = dist * Math.sin(phi) * Math.sin(theta);
    }

    return {
      nodePositions: nodeFlat,
      linePositions: new Float32Array(lines),
      particlePositions: pArray,
    };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const { pointer } = state;

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.25,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.18,
        0.05
      );
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.28;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.22;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= dt * 0.07;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#00D9FF" />
      <pointLight position={[-4, -3, -2]} intensity={1.8} color="#655BFF" />

      <group ref={groupRef}>
        {/* Rotating digital wireframe sphere */}
        <mesh>
          <icosahedronGeometry args={[1.38, 2]} />
          <meshStandardMaterial
            color="#655BFF"
            wireframe
            transparent
            opacity={0.28}
            emissive="#655BFF"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Inner intelligent core */}
        <mesh>
          <sphereGeometry args={[0.52, 24, 24]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#655BFF"
            emissiveIntensity={0.9}
            transparent
            opacity={0.24}
          />
        </mesh>

        {/* Glowing neural network nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={nodePositions.length / 3}
              array={nodePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial size={0.095} color="#00D9FF" transparent opacity={0.95} sizeAttenuation />
        </points>

        {/* Animated connected network lines */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={linePositions.length / 3}
              array={linePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#A78BFA" transparent opacity={0.34} />
        </lineSegments>
      </group>

      {/* Subtle holographic orbital rings */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.35, 0]}>
        <torusGeometry args={[2.15, 0.012, 12, 96]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.42} />
      </mesh>

      <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.4, -0.4, 0]}>
        <torusGeometry args={[2.42, 0.01, 12, 96]} />
        <meshBasicMaterial color="#655BFF" transparent opacity={0.36} />
      </mesh>

      {/* Floating AI particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#A78BFA" transparent opacity={0.68} sizeAttenuation />
      </points>
    </group>
  );
}

function NeuralFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="h-64 w-64 rounded-full border border-[#00D9FF]/30 bg-gradient-to-br from-[#655BFF]/20 via-transparent to-[#00D9FF]/15 shadow-[0_0_80px_rgba(101,91,255,0.25)] animate-pulse" />
      <div className="absolute h-80 w-80 rounded-full border border-dashed border-[#A78BFA]/25" />
    </div>
  );
}

export function HeroNeuralCanvas({ reducedMotion = false }) {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  return (
    <div className="relative h-[360px] sm:h-[440px] lg:h-[520px] w-full select-none">
      {/* Ambient backdrop halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-radial from-[#655BFF]/20 via-[#00D9FF]/8 to-transparent blur-3xl"
      />

      {webglSupported ? (
        <WebGLErrorBoundary fallback={<NeuralFallbackVisual />}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 5.6], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <NeuralNetworkScene reducedMotion={reducedMotion} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <NeuralFallbackVisual />
      )}

      {/* Floating holographic code snippets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 left-2 sm:left-4 glass-panel rounded-xl px-3 py-2 text-[11px] font-mono-code text-[#00D9FF] shadow-lg"
      >
        <span className="text-[#94A3B8]">pipeline:</span> ingest → profile → insight
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-2 sm:right-4 glass-panel rounded-xl px-3 py-2 text-[11px] font-mono-code text-[#A78BFA] shadow-lg"
      >
        model.predict(data) <span className="text-[#00D9FF]">// AI &amp; NLP</span>
      </div>
    </div>
  );
}
