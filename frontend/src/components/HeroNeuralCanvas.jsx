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

const MODES = [
  { id: 'neural', label: 'NEURAL MESH', speed: 0.24, ringScale: 1, pulse: false },
  { id: 'orbit', label: 'DATA ORBIT', speed: 0.42, ringScale: 1.12, pulse: false },
  { id: 'pulse', label: 'AI PULSE', speed: 0.18, ringScale: 0.96, pulse: true },
];

function NeuralNetworkScene({ reducedMotion, modeConfig }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const particlesRef = useRef(null);

  const { nodePositions, linePositions, particlePositions } = useMemo(() => {
    const nodeCount = 38;
    const nodes = [];
    const radius = 1.7;

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const scale = radius * (0.84 + (i % 3) * 0.09);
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
        if (nodes[i].distanceTo(nodes[j]) < 1.36) {
          lines.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    const particleCount = 150;
    const pArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = (i * 2.39996) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const dist = 2.25 + ((i * 17) % 18) * 0.075;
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
    const { pointer, clock } = state;

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * modeConfig.speed;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.28,
        0.06
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.2,
        0.06
      );
    }
    if (coreRef.current) {
      const s = modeConfig.pulse
        ? 1 + Math.sin(clock.elapsedTime * 3.2) * 0.16
        : 1 + Math.sin(clock.elapsedTime * 1.4) * 0.05;
      coreRef.current.scale.setScalar(s);
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * (modeConfig.speed * 1.25);
      ringOneRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringOneRef.current.scale.x, modeConfig.ringScale, 0.06)
      );
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * (modeConfig.speed * 0.95);
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= dt * 0.08;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.75} />
      <pointLight position={[4, 4, 4]} intensity={2.4} color="#00D9FF" />
      <pointLight position={[-4, -3, -2]} intensity={1.9} color="#655BFF" />

      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[1.38, 2]} />
          <meshStandardMaterial
            color="#655BFF"
            wireframe
            transparent
            opacity={0.3}
            emissive="#655BFF"
            emissiveIntensity={0.5}
          />
        </mesh>

        <mesh ref={coreRef}>
          <sphereGeometry args={[0.52, 28, 28]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#655BFF"
            emissiveIntensity={1.05}
            transparent
            opacity={0.3}
          />
        </mesh>

        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={nodePositions.length / 3}
              array={nodePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial size={0.098} color="#00D9FF" transparent opacity={0.95} sizeAttenuation />
        </points>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={linePositions.length / 3}
              array={linePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#A78BFA" transparent opacity={0.36} />
        </lineSegments>
      </group>

      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.35, 0]}>
        <torusGeometry args={[2.15, 0.013, 12, 96]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.46} />
      </mesh>

      <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.4, -0.4, 0]}>
        <torusGeometry args={[2.44, 0.01, 12, 96]} />
        <meshBasicMaterial color="#655BFF" transparent opacity={0.38} />
      </mesh>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.046} color="#A78BFA" transparent opacity={0.72} sizeAttenuation />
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
  const [modeIdx, setModeIdx] = useState(0);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  const currentMode = MODES[modeIdx];

  return (
    <div className="relative h-[380px] sm:h-[450px] lg:h-[530px] w-full select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-radial from-[#655BFF]/22 via-[#00D9FF]/10 to-transparent blur-3xl"
      />

      {webglSupported ? (
        <WebGLErrorBoundary fallback={<NeuralFallbackVisual />}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 5.6], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <NeuralNetworkScene reducedMotion={reducedMotion} modeConfig={currentMode} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <NeuralFallbackVisual />
      )}

      {/* Floating holographic code snippets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-2 sm:left-4 glass-panel rounded-xl px-3.5 py-2 text-[11px] font-mono-code text-[#00D9FF] shadow-lg"
      >
        <span className="text-[#94A3B8]">pipeline:</span> ingest → profile → insight
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-14 right-2 sm:right-4 glass-panel rounded-xl px-3.5 py-2 text-[11px] font-mono-code text-[#A78BFA] shadow-lg"
      >
        model.predict(data) <span className="text-[#00D9FF]">// AI &amp; NLP</span>
      </div>

      {/* Interactive 3D Mode Switcher */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 backdrop-blur-md">
        {MODES.map((m, i) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setModeIdx(i)}
            className={`rounded-full px-3 py-1 font-mono-code text-[10px] tracking-[0.12em] transition-all ${
              i === modeIdx
                ? 'bg-[#655BFF] text-white shadow-[0_4px_14px_rgba(101,91,255,0.5)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
