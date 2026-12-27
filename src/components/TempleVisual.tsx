"use client";
// Real-time view of the Blender-built temple (public/models/temple.glb, exported from blender/build_temple.py).
// The Blender render (temple-hero.png) sits underneath as fallback and fades once WebGL is ready.
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Blender ortho camera: dir (-1.34,-1.0,0.80), target (0.18,0.10,1.98), ortho_scale 9.3. glTF is Y-up.
const TARGET = new THREE.Vector3(0.18, 1.98, -0.10);
const DIR = new THREE.Vector3(-1.34, 0.80, 1.0).normalize();
const ORTHO_WIDTH = 9.3;

function Rig() {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    cam.position.copy(TARGET).addScaledVector(DIR, 40);
    cam.lookAt(TARGET);
    cam.zoom = size.width / ORTHO_WIDTH;
    cam.near = 0.1;
    cam.far = 120;
    cam.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}

function Temple({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF("/models/temple.glb");
  const root = useRef<THREE.Group>(null);
  const model = useMemo(() => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        const src = m.material as THREE.MeshStandardMaterial;
        const color = src.color ? src.color.clone() : new THREE.Color("#ffffff");
        m.material = new THREE.MeshBasicMaterial({ color, toneMapped: false });
      }
    });
    return scene;
  }, [scene]);

  useEffect(() => { onReady(); }, [onReady]);

  useFrame((state, dt) => {
    if (!root.current) return;
    const k = Math.min(1, dt * 4.5);
    root.current.rotation.y += (state.pointer.x * 0.055 - root.current.rotation.y) * k;
    root.current.rotation.z += (-state.pointer.x * 0.02 - root.current.rotation.z) * k;
    root.current.rotation.x += (-state.pointer.y * 0.02 - root.current.rotation.x) * k;
  });

  return (
    <group ref={root}>
      <primitive object={model} />
    </group>
  );
}
useGLTF.preload("/models/temple.glb");

export default function TempleVisual() {
  const [ready, setReady] = useState(false);
  return (
    <div className="relative aspect-[13/12] w-full" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/temple-hero.png"
        alt=""
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <Canvas
        orthographic
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        className="!absolute inset-0"
        aria-hidden
      >
        <Rig />
        <Suspense fallback={null}>
          <Temple onReady={() => setReady(true)} />
        </Suspense>
      </Canvas>
    </div>
  );
}
