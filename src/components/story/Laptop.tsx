import { forwardRef, useLayoutEffect, useMemo, useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const W = 3.2;
const D = 2.2;
const BASE_H = 0.07;
const LID_L = 2.1;
const LID_T = 0.045;
const PIVOT_Y = 0.09;
const PIVOT_Z = -D / 2 + 0.04;

type Key = { x: number; z: number; w: number };

function buildKeys(): Key[] {
  const keys: Key[] = [];
  const pitch = 0.135;
  const x0 = -1.35 + pitch / 2;
  const z0 = -0.9;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 15; c++) keys.push({ x: x0 + c * pitch, z: z0 + r * pitch, w: pitch });
  }
  // bottom row: modifiers + space bar
  const bottom = [
    [0, 1.3], [1.3, 1], [2.3, 1], [3.3, 6], [9.3, 1], [10.3, 1], [11.3, 1], [12.3, 1], [13.3, 1], [14.3, 1],
  ];
  bottom.forEach(([c, span]) => keys.push({ x: -1.35 + (c + span / 2) * pitch, z: z0 + 5 * pitch, w: span * pitch }));
  // number pad
  const nx0 = 0.78 + pitch / 2;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) keys.push({ x: nx0 + c * pitch, z: z0 + r * pitch, w: pitch });
  return keys;
}

function Keys() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const keys = useMemo(buildKeys, []);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    keys.forEach((k, i) => {
      o.position.set(k.x, BASE_H + 0.0045, k.z);
      o.scale.set(k.w - 0.02, 0.011, 0.113);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, [keys]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, keys.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#14161b" roughness={0.55} metalness={0.1} />
    </instancedMesh>
  );
}

const silver = { color: "#e4e6ea", metalness: 1, roughness: 0.26 } as const;

/** A thin 15" unbranded laptop built from primitives. `lidRef` is the hinged lid group. */
const Laptop = forwardRef<THREE.Group, { screenMap: THREE.Texture; lidRef: React.RefObject<THREE.Group | null>; lightRef: React.RefObject<THREE.PointLight | null> }>(
  function Laptop({ screenMap, lidRef, lightRef }, ref) {
    const ports = useMemo(() => [-0.55, -0.35, -0.12, 0.12, 0.3, 0.52], []);
    return (
      <group ref={ref}>
        {/* base */}
        <RoundedBox args={[W, BASE_H, D]} radius={0.03} smoothness={3} position={[0, BASE_H / 2, 0]}>
          <meshStandardMaterial {...silver} />
        </RoundedBox>
        {/* keyboard well */}
        <mesh position={[0, BASE_H + 0.0015, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.78, 0.98]} />
          <meshStandardMaterial color="#0c0d10" roughness={0.8} />
        </mesh>
        <Keys />
        {/* trackpad */}
        <RoundedBox args={[1.04, 0.003, 0.66]} radius={0.015} smoothness={2} position={[0, BASE_H + 0.0015, 0.62]}>
          <meshStandardMaterial color="#0d0e11" roughness={0.6} />
        </RoundedBox>
        <RoundedBox args={[1.0, 0.004, 0.62]} radius={0.015} smoothness={2} position={[0, BASE_H + 0.0025, 0.62]}>
          <meshStandardMaterial color="#c4c8cf" metalness={1} roughness={0.22} />
        </RoundedBox>
        {/* side ports */}
        {([-1, 1] as const).map((s) =>
          ports.slice(0, s === -1 ? 4 : 6).map((z, i) => (
            <mesh key={`${s}${i}`} position={[s * (W / 2 + 0.001), BASE_H / 2, z * (s === -1 ? 1 : 1)]}>
              <boxGeometry args={[0.012, 0.018, i % 2 ? 0.07 : 0.1]} />
              <meshStandardMaterial color="#050506" roughness={0.9} />
            </mesh>
          )),
        )}
        {/* hinge */}
        <mesh position={[0, PIVOT_Y - 0.01, PIVOT_Z - 0.01]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, W - 0.5, 16]} />
          <meshStandardMaterial color="#1b1d22" metalness={0.8} roughness={0.5} />
        </mesh>
        {/* lid */}
        <group ref={lidRef} position={[0, PIVOT_Y, PIVOT_Z]}>
          <RoundedBox args={[W, LID_T, LID_L]} radius={0.02} smoothness={3} position={[0, -0.008 + LID_T / 2, LID_L / 2]}>
            <meshStandardMaterial {...silver} />
          </RoundedBox>
          {/* bezel */}
          <mesh position={[0, -0.0083, LID_L / 2]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[W - 0.1, LID_L - 0.1]} />
            <meshBasicMaterial color="#020203" />
          </mesh>
          {/* screen */}
          <mesh position={[0, -0.0088, LID_L / 2 - 0.02]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.9, 1.82]} />
            <meshBasicMaterial map={screenMap} toneMapped={false} />
          </mesh>
          {/* webcam notch */}
          <mesh position={[0, -0.0089, LID_L / 2 + 0.9 - 0.02 + 0.045]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.36, 0.07]} />
            <meshBasicMaterial color="#020203" />
          </mesh>
          <mesh position={[0, -0.009, LID_L / 2 + 0.9 - 0.02 + 0.045]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.008, 12]} />
            <meshBasicMaterial color="#1b2a3a" />
          </mesh>
          <pointLight ref={lightRef} position={[0, -0.7, LID_L / 2]} color="#dff7a6" intensity={0} distance={5} decay={2} />
        </group>
      </group>
    );
  },
);

export default Laptop;
