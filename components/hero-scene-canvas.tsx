"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function canCreateWebGLContext() {
  const canvas = document.createElement("canvas");
  try {
    const context = canvas.getContext("webgl2", { alpha: true, antialias: false })
      ?? canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <div className="hero-stage-fallback" aria-hidden="true" />;
    return this.props.children;
  }
}

const networkNodes = [
  { position: [0, 0, 0.04] as [number, number, number], radius: 0.21, coordinator: true },
  { position: [-1.02, 0.59, 0.12] as [number, number, number], radius: 0.105 },
  { position: [-0.96, -0.68, -0.13] as [number, number, number], radius: 0.095 },
  { position: [-0.12, 1.13, -0.1] as [number, number, number], radius: 0.09 },
  { position: [0.99, 0.66, 0.08] as [number, number, number], radius: 0.11 },
  { position: [1.1, -0.46, -0.12] as [number, number, number], radius: 0.095 },
  { position: [0.03, -1.17, 0.1] as [number, number, number], radius: 0.105 },
];

const networkEdges: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 3], [3, 4], [4, 5], [5, 6], [6, 2], [2, 1], [1, 5], [2, 4],
];

const signalRoutes: Array<[number, number]> = [
  [0, 1], [1, 3], [3, 4], [4, 5], [5, 6], [6, 2], [2, 0],
];

function DataDust() {
  const geometry = useMemo(() => {
    const positions = new Float32Array(48 * 3);
    for (let i = 0; i < 48; i += 1) {
      const angle = i * 2.399963;
      const radius = 1.7 + (i % 7) * 0.1;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle * 1.17) * (1.05 + (i % 5) * 0.12);
      positions[i * 3 + 2] = -0.22 - (i % 4) * 0.07;
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return result;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial color="#b7d67a" size={0.016} sizeAttenuation transparent opacity={0.45} depthWrite={false} />
    </points>
  );
}

function AgentNetwork() {
  const root = useRef<THREE.Group>(null);
  const nodeRefs = useRef<Array<THREE.Group | null>>([]);
  const signalRefs = useRef<Array<THREE.Mesh | null>>([]);
  const { pointer } = useThree();
  const elapsed = useRef(0);
  const signalPosition = useMemo(() => new THREE.Vector3(), []);
  const signalDestination = useMemo(() => new THREE.Vector3(), []);
  const links = useMemo(() => {
    const points: THREE.Vector3[] = [];
    networkEdges.forEach(([from, to]) => {
      points.push(new THREE.Vector3(...networkNodes[from].position));
      points.push(new THREE.Vector3(...networkNodes[to].position));
    });
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useEffect(() => () => links.dispose(), [links]);

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05);
    elapsed.current += step;
    if (root.current) {
      root.current.rotation.x += (-pointer.y * 0.075 - root.current.rotation.x) * 0.035;
      root.current.rotation.y += (pointer.x * 0.11 - root.current.rotation.y) * 0.035;
      root.current.rotation.z = Math.sin(elapsed.current * 0.2) * 0.015;
      root.current.position.y = Math.sin(elapsed.current * 0.62) * 0.035;
    }

    nodeRefs.current.forEach((node, index) => {
      if (!node) return;
      node.position.y = networkNodes[index].position[1] + Math.sin(elapsed.current * 1.2 + index * 1.1) * 0.026;
      node.rotation.y += step * (index % 2 === 0 ? 0.18 : -0.14);
      if (networkNodes[index].coordinator) {
        node.scale.setScalar(1 + Math.sin(elapsed.current * 1.7) * 0.035);
      }
    });

    signalRefs.current.forEach((signal, index) => {
      if (!signal) return;
      const [from, to] = signalRoutes[index];
      const progress = (elapsed.current * 0.23 + index / signalRoutes.length) % 1;
      signalPosition
        .set(...networkNodes[from].position)
        .lerp(signalDestination.set(...networkNodes[to].position), progress);
      signal.position.copy(signalPosition);
      signal.scale.setScalar(0.78 + Math.sin(progress * Math.PI) * 0.32);
    });
  });

  return (
    <group ref={root}>
      <lineSegments geometry={links}>
        <lineBasicMaterial color="#a8d86a" transparent opacity={0.42} depthWrite={false} />
      </lineSegments>

      {networkNodes.map((node, index) => (
        <group
          key={index}
          ref={(element) => { nodeRefs.current[index] = element; }}
          position={node.position}
        >
          <mesh>
            <icosahedronGeometry args={[node.radius, node.coordinator ? 1 : 0]} />
            <meshPhysicalMaterial
              color={node.coordinator ? "#c8ff00" : "#668c39"}
              metalness={0.52}
              roughness={0.24}
              clearcoat={0.75}
              emissive={node.coordinator ? "#7d9e00" : "#29420f"}
              emissiveIntensity={node.coordinator ? 0.85 : 0.48}
            />
          </mesh>
          <mesh scale={1.28}>
            <icosahedronGeometry args={[node.radius, 0]} />
            <meshBasicMaterial color={node.coordinator ? "#e6ff9f" : "#c8ff00"} wireframe transparent opacity={node.coordinator ? 0.72 : 0.46} />
          </mesh>
          {node.coordinator && (
            <mesh position={[0, 0, node.radius + 0.055]}>
              <sphereGeometry args={[0.034, 12, 10]} />
              <meshBasicMaterial color="#f2ffd4" />
            </mesh>
          )}
        </group>
      ))}

      {signalRoutes.map((_, index) => (
        <mesh key={`signal-${index}`} ref={(element) => { signalRefs.current[index] = element; }}>
          <octahedronGeometry args={[0.035, 0]} />
          <meshBasicMaterial color="#e9ffab" />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroSceneCanvas() {
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [webglAvailable, setWebglAvailable] = useState(false);

  useEffect(() => {
    let alive = true;
    const available = canCreateWebGLContext();
    if (alive) setWebglAvailable(available);
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(element);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduced(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  return (
    <div className="hero-canvas-wrap" ref={host}>
      {!webglAvailable ? <div className="hero-stage-fallback" aria-hidden="true" /> : (
        <WebGLErrorBoundary>
          <Canvas
            dpr={[1, 1.25]}
            frameloop={active && !reduced ? "always" : "demand"}
            camera={{ position: [0, 0, 4.6], fov: 39 }}
            gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
            fallback={<div className="hero-stage-fallback" aria-hidden="true" />}
          >
            <ambientLight intensity={0.74} />
            <pointLight position={[2.3, 2.1, 3]} color="#c8ff00" intensity={2.35} />
            <pointLight position={[-2, -1.2, 1.2]} color="#9bc56a" intensity={1.0} />
            <DataDust />
            <AgentNetwork />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
