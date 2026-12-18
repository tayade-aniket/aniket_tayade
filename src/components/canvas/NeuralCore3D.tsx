"use client";

import { useRef, useMemo, useState, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export type CoreMode = "latent" | "rag" | "agents";

interface NodeMeta {
  pos: THREE.Vector3;
  isHub: boolean;
  phase: number;
  baseScale: number;
  cluster: number;
}

interface EdgeMeta {
  a: number;
  b: number;
  isHubEdge: boolean;
}

// Deterministic pseudo-random generator for React Compiler purity
function seeded(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const MODE_PALETTES: Record<
  CoreMode,
  { primary: string; secondary: string; accent: string; ring: string }
> = {
  latent: {
    primary: "#0284c7",
    secondary: "#4f46e5",
    accent: "#059669",
    ring: "#0ea5e9",
  },
  rag: {
    primary: "#059669",
    secondary: "#0284c7",
    accent: "#7c3aed",
    ring: "#10b981",
  },
  agents: {
    primary: "#7c3aed",
    secondary: "#0284c7",
    accent: "#d97706",
    ring: "#4f46e5",
  },
};

function NeuralScene({
  mode,
  pulseTrigger,
}: {
  mode: CoreMode;
  pulseTrigger: number;
}) {
  const rootRef = useRef<THREE.Group>(null!);
  const coreMeshRef = useRef<THREE.Mesh>(null!);
  const innerLatticeRef = useRef<THREE.Mesh>(null!);
  const wireframeRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const ring3Ref = useRef<THREE.Mesh>(null!);
  const sat1Ref = useRef<THREE.Mesh>(null!);
  const sat2Ref = useRef<THREE.Mesh>(null!);
  const shockwaveRef = useRef<THREE.Mesh>(null!);
  const nodesMeshRef = useRef<THREE.InstancedMesh>(null!);
  const packetsMeshRef = useRef<THREE.InstancedMesh>(null!);

  const pulseStartRef = useRef<number>(-10);
  const lastTriggerRef = useRef<number>(0);

  const palette = MODE_PALETTES[mode];

  // Build deterministic Fibonacci-sphere + inner cluster nodes
  const { nodes, edges, linePositions, lineColors } = useMemo(() => {
    const nodeList: NodeMeta[] = [];
    const total = 56;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const isHub = i < 9;
      const y = 1 - (i / (total - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = isHub ? 1.55 + seeded(i + 1) * 0.35 : 2.15 + seeded(i + 100) * 0.65;

      const pos = new THREE.Vector3(
        Math.cos(theta) * radiusAtY * r,
        y * r,
        Math.sin(theta) * radiusAtY * r
      );

      nodeList.push({
        pos,
        isHub,
        phase: seeded(i + 200) * Math.PI * 2,
        baseScale: isHub ? 0.085 : 0.038 + seeded(i + 300) * 0.025,
        cluster: i % 3,
      });
    }

    const edgeList: EdgeMeta[] = [];
    const positions: number[] = [];
    const colors: number[] = [];

    const cPrimary = new THREE.Color(palette.primary);
    const cSecondary = new THREE.Color(palette.secondary);

    for (let a = 0; a < nodeList.length; a++) {
      for (let b = a + 1; b < nodeList.length; b++) {
        const dist = nodeList[a].pos.distanceTo(nodeList[b].pos);
        const maxDist = nodeList[a].isHub || nodeList[b].isHub ? 1.95 : 1.38;
        if (dist < maxDist) {
          const isHubEdge = nodeList[a].isHub || nodeList[b].isHub;
          edgeList.push({ a, b, isHubEdge });
          positions.push(
            nodeList[a].pos.x,
            nodeList[a].pos.y,
            nodeList[a].pos.z,
            nodeList[b].pos.x,
            nodeList[b].pos.y,
            nodeList[b].pos.z
          );
          const col = isHubEdge ? cPrimary : cSecondary;
          colors.push(col.r, col.g, col.b, col.r, col.g, col.b);
        }
      }
    }

    return {
      nodes: nodeList,
      edges: edgeList,
      linePositions: new Float32Array(positions),
      lineColors: new Float32Array(colors),
    };
  }, [palette.primary, palette.secondary]);

  const packetCount = Math.min(40, edges.length);
  const packetSeeds = useMemo(
    () =>
      Array.from({ length: packetCount }, (_, i) => ({
        edgeIdx: Math.floor((i / Math.max(1, packetCount)) * edges.length),
        speed: 0.35 + seeded(i + 500) * 0.55,
        offset: seeded(i + 600),
      })),
    [packetCount, edges.length]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempVec = useMemo(() => new THREE.Vector3(), []);
  const colorObj = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (pulseTrigger !== lastTriggerRef.current) {
      lastTriggerRef.current = pulseTrigger;
      pulseStartRef.current = t;
    }

    const sincePulse = t - pulseStartRef.current;
    const isPulsing = sincePulse >= 0 && sincePulse < 1.6;
    const pulseBoost = isPulsing ? Math.sin((sincePulse / 1.6) * Math.PI) : 0;

    if (rootRef.current) {
      const targetRotX = -state.pointer.y * 0.28;
      const targetRotY = state.pointer.x * 0.35;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.06
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.06
      );
    }

    const speedMult = mode === "agents" ? 1.45 : mode === "rag" ? 1.15 : 0.8;

    if (coreMeshRef.current && innerLatticeRef.current && wireframeRef.current) {
      coreMeshRef.current.rotation.y = t * 0.35 * speedMult;
      coreMeshRef.current.rotation.z = t * 0.2 * speedMult;
      const scale = 1 + Math.sin(t * 1.8) * 0.04 + pulseBoost * 0.16;
      coreMeshRef.current.scale.setScalar(scale);

      innerLatticeRef.current.rotation.x = t * 0.45 * speedMult;
      innerLatticeRef.current.rotation.y = -t * 0.3 * speedMult;
      innerLatticeRef.current.scale.setScalar(1.02 + pulseBoost * 0.14);

      wireframeRef.current.rotation.y = -t * 0.22 * speedMult;
      wireframeRef.current.rotation.x = Math.sin(t * 0.4) * 0.25;
      wireframeRef.current.scale.setScalar(1.24 + pulseBoost * 0.22);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * (mode === "rag" ? 0.55 : 0.28);
      ring1Ref.current.rotation.x = 1.1 + Math.sin(t * 0.3) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * (mode === "agents" ? 0.65 : 0.32);
      ring2Ref.current.rotation.y = 0.7 + Math.cos(t * 0.25) * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = t * 0.22;
      ring3Ref.current.rotation.x = -0.82;
      ring3Ref.current.rotation.y = -0.5 + Math.sin(t * 0.22) * 0.1;
    }

    if (sat1Ref.current) {
      const a = t * 0.8 * speedMult;
      sat1Ref.current.position.set(Math.cos(a) * 1.65, Math.sin(a) * 0.72, Math.sin(a) * 1.48);
    }
    if (sat2Ref.current) {
      const a = -t * 0.65 * speedMult + 1.8;
      sat2Ref.current.position.set(Math.cos(a) * 2.05, Math.sin(a) * 1.15, Math.sin(a) * 1.25);
    }

    if (shockwaveRef.current) {
      const mat = shockwaveRef.current.material as THREE.MeshBasicMaterial;
      if (isPulsing) {
        shockwaveRef.current.visible = true;
        const progress = sincePulse / 1.6;
        shockwaveRef.current.scale.setScalar(0.6 + progress * 3.2);
        mat.opacity = (1 - progress) * 0.55;
      } else {
        shockwaveRef.current.visible = false;
      }
    }

    if (nodesMeshRef.current) {
      const cPrimary = new THREE.Color(palette.primary);
      const cAccent = new THREE.Color(palette.accent);
      const cSecondary = new THREE.Color(palette.secondary);

      nodes.forEach((node, i) => {
        const wave = Math.sin(t * 1.6 + node.phase) * 0.08;
        const radialScale = 1 + wave * 0.3 + pulseBoost * 0.12;
        dummy.position.copy(node.pos).multiplyScalar(radialScale);

        const activeCluster =
          mode === "rag" ? node.cluster === 0 || node.isHub : node.isHub;

        const pulseScale = activeCluster
          ? 1 + Math.sin(t * 3 + node.phase) * 0.22 + pulseBoost * 0.45
          : 1 + Math.sin(t * 1.5 + node.phase) * 0.1;

        dummy.scale.setScalar(node.baseScale * pulseScale);
        dummy.updateMatrix();
        nodesMeshRef.current.setMatrixAt(i, dummy.matrix);

        if (node.isHub) {
          colorObj.copy(cPrimary);
        } else if (mode === "rag" && node.cluster === 0) {
          colorObj.copy(cAccent);
        } else {
          colorObj.copy(cSecondary);
        }
        nodesMeshRef.current.setColorAt(i, colorObj);
      });
      nodesMeshRef.current.instanceMatrix.needsUpdate = true;
      if (nodesMeshRef.current.instanceColor) {
        nodesMeshRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (packetsMeshRef.current && edges.length > 0) {
      const packetSpeedBoost =
        (mode === "agents" ? 1.8 : mode === "rag" ? 1.45 : 1.0) + pulseBoost * 1.5;

      packetSeeds.forEach((seed, i) => {
        const edge = edges[seed.edgeIdx % edges.length];
        const pa = nodes[edge.a].pos;
        const pb = nodes[edge.b].pos;
        const progress = (t * seed.speed * packetSpeedBoost + seed.offset) % 1;

        tempVec.lerpVectors(pa, pb, progress);
        dummy.position.copy(tempVec);
        const s = (edge.isHubEdge ? 0.048 : 0.032) * (1 + pulseBoost * 0.5);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        packetsMeshRef.current.setMatrixAt(i, dummy.matrix);
      });
      packetsMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
        {/* Inner faceted crystalline tensor core */}
        <mesh ref={coreMeshRef}>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshStandardMaterial
            color={palette.primary}
            emissive={palette.secondary}
            emissiveIntensity={0.32}
            metalness={0.62}
            roughness={0.2}
            flatShading
          />
        </mesh>

        {/* Secondary orbiting torus-knot neural manifold */}
        <mesh ref={innerLatticeRef}>
          <torusKnotGeometry args={[0.92, 0.022, 96, 12, 2, 3]} />
          <meshStandardMaterial
            color={palette.secondary}
            metalness={0.5}
            roughness={0.22}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Outer geodesic wireframe shell */}
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshBasicMaterial
            color={palette.accent}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Triple gyroscope orbital rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.65, 0.015, 16, 120]} />
          <meshBasicMaterial color={palette.ring} transparent opacity={0.55} />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.05, 0.012, 16, 120]} />
          <meshBasicMaterial color={palette.accent} transparent opacity={0.4} />
        </mesh>
        <mesh ref={ring3Ref}>
          <torusGeometry args={[2.42, 0.01, 16, 120]} />
          <meshBasicMaterial color={palette.secondary} transparent opacity={0.28} />
        </mesh>

        {/* Orbiting satellite agent nodes */}
        <mesh ref={sat1Ref}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial color={palette.primary} emissive={palette.primary} emissiveIntensity={0.4} />
        </mesh>
        <mesh ref={sat2Ref}>
          <octahedronGeometry args={[0.08, 0]} />
          <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.4} />
        </mesh>

        {/* Click shockwave ring */}
        <mesh ref={shockwaveRef} visible={false}>
          <ringGeometry args={[0.92, 1.0, 48]} />
          <meshBasicMaterial
            color={palette.primary}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Synaptic edges */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[linePositions, 3] as unknown as never}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[lineColors, 3] as unknown as never}
            />
          </bufferGeometry>
          <lineBasicMaterial vertexColors transparent opacity={0.34} />
        </lineSegments>

        {/* Attention constellation nodes */}
        <instancedMesh ref={nodesMeshRef} args={[undefined, undefined, nodes.length]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            metalness={0.3}
            roughness={0.25}
            emissive={palette.primary}
            emissiveIntensity={0.25}
          />
        </instancedMesh>

        {/* Traveling synaptic signal packets */}
        {packetCount > 0 && (
          <instancedMesh
            ref={packetsMeshRef}
            args={[undefined, undefined, packetCount]}
          >
            <sphereGeometry args={[1, 10, 10]} />
            <meshBasicMaterial color={palette.accent} />
          </instancedMesh>
        )}
      </Float>

      <Sparkles
        count={42}
        scale={6}
        size={1.8}
        speed={0.4}
        opacity={0.4}
        color={palette.primary}
      />
    </group>
  );
}

const MODE_LABELS: { id: CoreMode; label: string; metric: string }[] = [
  { id: "latent", label: "Latent Space", metric: "HNSW · pgvector" },
  { id: "rag", label: "Hybrid RAG", metric: "MRR@10 · 0.9503" },
  { id: "agents", label: "Agent Graph", metric: "13-Node MCP" },
];

export default function NeuralCore3D() {
  const [mode, setMode] = useState<CoreMode>("latent");
  const [pulseTrigger, setPulseTrigger] = useState(0);

  const handleCanvasClick = useCallback(() => {
    setPulseTrigger((c) => c + 1);
  }, []);

  return (
    <div className="relative w-full h-[470px] md:h-[530px] rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-sky-50/70 to-indigo-50/80 backdrop-blur-xl overflow-hidden shadow-[0_28px_70px_-20px_rgba(15,23,42,0.14)]">
      {/* Subtle radial glow inside viewport */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75 transition-colors duration-700"
        style={{
          background:
            mode === "latent"
              ? "radial-gradient(circle at 50% 45%, rgba(14,165,233,0.14), transparent 65%)"
              : mode === "rag"
              ? "radial-gradient(circle at 50% 45%, rgba(5,150,105,0.14), transparent 65%)"
              : "radial-gradient(circle at 50% 45%, rgba(124,58,237,0.14), transparent 65%)",
        }}
      />

      {/* Top HUD bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200/90 backdrop-blur-md shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-mono text-slate-700 tracking-wide font-semibold">
            INTERACTIVE 3D NEURAL CORE
          </span>
        </div>
        <span className="hidden sm:inline-flex text-[11px] font-mono text-slate-500 px-3 py-1.5 rounded-full bg-white/85 border border-slate-200/90 shadow-sm">
          Drag to orbit · Click to pulse
        </span>
      </div>

      {/* 3D Canvas */}
      <div
        onClick={handleCanvasClick}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="Drag to rotate or click to fire a neural pulse"
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 6.2], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={1.15} />
          <directionalLight position={[4, 5, 4]} intensity={1.9} color="#0ea5e9" />
          <pointLight position={[-4, -3, 3]} intensity={1.4} color="#6366f1" />
          <pointLight position={[0, 3, -4]} intensity={1.1} color="#10b981" />

          <NeuralScene mode={mode} pulseTrigger={pulseTrigger} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={mode === "agents" ? 0.9 : 0.55}
            enableDamping
            dampingFactor={0.07}
          />
        </Canvas>
      </div>

      {/* Bottom Interactive Mode Switcher */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/90 border border-slate-200/90 backdrop-blur-md shadow-sm">
          {MODE_LABELS.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMode(item.id);
                  setPulseTrigger((c) => c + 1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPulseTrigger((c) => c + 1);
          }}
          className="px-3 py-1.5 rounded-xl bg-white/90 border border-slate-200 hover:border-sky-500/50 text-[11px] font-mono font-semibold text-sky-700 shadow-sm transition-colors cursor-pointer"
        >
          {MODE_LABELS.find((m) => m.id === mode)?.metric} · ⚡ Pulse
        </button>
      </div>
    </div>
  );
}
