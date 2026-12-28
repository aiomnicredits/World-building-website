import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import {
  drawLaptopScreenCanvas,
  getOakWoodTextures,
  getPlasterTextures,
} from './proceduralTextures';
import { TYPING_PROMPTS } from '../data/worldBuildingData';

interface StudioSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeChip: string;
}

const StudioRoom: React.FC<StudioSceneProps> = ({ scrollProgressRef, activeChip }) => {
  const { camera, pointer } = useThree();
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const screenLightRef = useRef<THREE.PointLight>(null);
  const typingTimerRef = useRef({ elapsed: 0, promptIdx: 0, charIdx: 0, lastDraw: 0 });

  const plasterTex = useMemo(() => getPlasterTextures(2.8, 1.5), []);
  const oakTex = useMemo(() => getOakWoodTextures(2.2, 1.0), []);

  // Offscreen canvas for animated glowing laptop screen
  const { screenCanvas, screenTexture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 640;
    drawLaptopScreenCanvas(c, TYPING_PROMPTS[0].slice(0, 18), activeChip);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { screenCanvas: c, screenTexture: tex };
  }, []);

  useEffect(() => {
    const prompt = TYPING_PROMPTS[typingTimerRef.current.promptIdx];
    drawLaptopScreenCanvas(
      screenCanvas,
      prompt.slice(0, Math.max(12, typingTimerRef.current.charIdx)),
      activeChip
    );
    screenTexture.needsUpdate = true;
  }, [activeChip, screenCanvas, screenTexture]);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  const startPos = useMemo(() => new THREE.Vector3(2.25, 1.88, 4.7), []);
  const midPos = useMemo(() => new THREE.Vector3(0.32, 1.24, 2.1), []);
  const endPos = useMemo(() => new THREE.Vector3(0.0, 1.155, 0.72), []);

  const startLook = useMemo(() => new THREE.Vector3(-0.32, 0.92, -0.32), []);
  const endLook = useMemo(() => new THREE.Vector3(0.0, 1.135, -0.32), []);

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useMemo(() => new THREE.Vector3(-0.32, 0.92, -0.32), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    const zoomPhase = THREE.MathUtils.smoothstep(p, 0.04, 0.6);
    const pushIn = THREE.MathUtils.smoothstep(p, 0.6, 0.9);

    const inv = 1 - zoomPhase;
    targetPos.set(
      inv * inv * startPos.x + 2 * inv * zoomPhase * midPos.x + zoomPhase * zoomPhase * endPos.x,
      inv * inv * startPos.y + 2 * inv * zoomPhase * midPos.y + zoomPhase * zoomPhase * endPos.y,
      inv * inv * startPos.z + 2 * inv * zoomPhase * midPos.z + zoomPhase * zoomPhase * endPos.z
    );

    targetPos.z -= pushIn * 0.66;
    targetPos.y -= pushIn * 0.02;

    const parallaxStrength = (1 - zoomPhase) * 0.3;
    targetPos.x += pointer.x * parallaxStrength;
    targetPos.y += pointer.y * parallaxStrength * 0.5;

    targetLook.lerpVectors(startLook, endLook, zoomPhase);
    targetLook.x += pointer.x * parallaxStrength * 0.22;
    targetLook.y += pointer.y * parallaxStrength * 0.14;

    const lerpRate = 1 - Math.exp(-delta * 6.5);
    camera.position.lerp(targetPos, lerpRate);
    currentLook.lerp(targetLook, lerpRate);
    camera.lookAt(currentLook);

    if (screenLightRef.current) {
      screenLightRef.current.intensity = THREE.MathUtils.lerp(1.5, 4.0, zoomPhase);
    }

    if (sunRef.current) {
      sunRef.current.position.x = 5.4 + Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }

    const t = typingTimerRef.current;
    t.elapsed += delta;
    if (t.elapsed - t.lastDraw > 0.09) {
      t.lastDraw = t.elapsed;
      const prompt = TYPING_PROMPTS[t.promptIdx];
      t.charIdx += 1;
      if (t.charIdx > prompt.length + 14) {
        t.charIdx = 0;
        t.promptIdx = (t.promptIdx + 1) % TYPING_PROMPTS.length;
      }
      const shown = prompt.slice(0, Math.min(t.charIdx, prompt.length));
      drawLaptopScreenCanvas(screenCanvas, shown, activeChip);
      screenTexture.needsUpdate = true;
    }
  });

  const keyPositions = useMemo(() => {
    const arr: [number, number][] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        arr.push([-0.385 + c * 0.07, -0.14 + r * 0.055]);
      }
    }
    return arr;
  }, []);

  return (
    <>
      <color attach="background" args={['#1A211E']} />
      <fog attach="fog" args={['#27251F', 8.5, 19]} />

      {/* Warm golden-hour studio lighting */}
      <hemisphereLight args={['#FFDDB3', '#2B352E', 0.78]} />
      <ambientLight intensity={0.28} color="#FFEBD0" />

      <directionalLight
        ref={sunRef}
        position={[5.4, 4.2, 3.8]}
        intensity={3.7}
        color="#FFCE8E"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      <directionalLight position={[-4.5, 2.2, 2.5]} intensity={0.68} color="#B8D4C9" />
      <pointLight position={[-1.4, 1.5, -0.15]} intensity={3.1} distance={5} decay={2} color="#FFB46E" />
      <pointLight
        ref={screenLightRef}
        position={[0, 1.15, 0.28]}
        intensity={1.6}
        distance={2.8}
        decay={2}
        color="#F09260"
      />

      {/* ===== Studio Room Architecture ===== */}
      <mesh position={[0, 2.0, -1.85]} receiveShadow>
        <boxGeometry args={[12.5, 6.2, 0.25]} />
        <meshStandardMaterial
          map={plasterTex.map}
          bumpMap={plasterTex.bumpMap}
          bumpScale={0.025}
          roughnessMap={plasterTex.roughnessMap}
          roughness={0.92}
        />
      </mesh>

      {/* Deep Forest Architectural Accent Panel (left) */}
      <mesh position={[-3.3, 2.0, -1.55]} receiveShadow castShadow>
        <boxGeometry args={[1.6, 6.2, 0.36]} />
        <meshStandardMaterial color="#142721" roughness={0.68} />
      </mesh>

      {/* Right Cream Pilaster to catch diagonal golden sun */}
      <mesh position={[3.2, 2.0, -1.55]} receiveShadow castShadow>
        <boxGeometry args={[1.8, 6.2, 0.34]} />
        <meshStandardMaterial color="#DFD6C7" roughness={0.86} />
      </mesh>

      {/* Diagonal window mullion slats off-camera right */}
      <group position={[3.6, 2.6, 1.9]} rotation={[0, -0.58, 0]}>
        {[0, 0.48, 0.96, 1.44, 1.92].map((y, idx) => (
          <mesh key={idx} position={[0, y - 0.85, 0]} castShadow>
            <boxGeometry args={[0.06, 0.14, 3.8]} />
            <meshStandardMaterial color="#1A2622" roughness={0.7} />
          </mesh>
        ))}
      </group>

      {/* Studio Floor */}
      <mesh position={[0, 0, 1.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 12]} />
        <meshStandardMaterial color="#272622" roughness={0.86} />
      </mesh>

      {/* Framed Abstract Geometric Print on Back Plaster Wall */}
      <group position={[-1.4, 2.15, -1.68]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.96, 0.04]} />
          <meshStandardMaterial color="#0F1F1B" roughness={0.48} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[1.24, 0.82]} />
          <meshStandardMaterial color="#F2EFE7" roughness={0.9} />
        </mesh>
        <mesh position={[-0.2, 0.08, 0.028]}>
          <circleGeometry args={[0.2, 32]} />
          <meshBasicMaterial color="#0F1F1B" />
        </mesh>
        <mesh position={[0.22, -0.06, 0.028]}>
          <planeGeometry args={[0.38, 0.44]} />
          <meshBasicMaterial color="#E86A33" />
        </mesh>
        <mesh position={[-0.1, -0.22, 0.029]}>
          <planeGeometry args={[0.78, 0.018]} />
          <meshBasicMaterial color="#0F1F1B" />
        </mesh>
      </group>

      {/* Minimalist Floating Shelf */}
      <group position={[1.18, 2.14, -1.48]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.06, 0.34]} />
          <meshStandardMaterial map={oakTex.map} roughness={0.66} />
        </mesh>
        {/* Minimalist stacked design books on shelf */}
        <mesh position={[-0.45, 0.06, 0]} castShadow>
          <boxGeometry args={[0.38, 0.06, 0.24]} />
          <meshStandardMaterial color="#0F1F1B" roughness={0.8} />
        </mesh>
        <mesh position={[-0.43, 0.12, 0]} castShadow>
          <boxGeometry args={[0.34, 0.06, 0.22]} />
          <meshStandardMaterial color="#E86A33" roughness={0.78} />
        </mesh>
        <mesh position={[0.45, 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.095, 0.26, 22]} />
          <meshStandardMaterial color="#F2EDE3" roughness={0.55} />
        </mesh>
      </group>

      {/* ===== Minimalist Wooden Architectural Desk ===== */}
      <group position={[0, 0, -0.05]}>
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.95, 0.08, 1.58]} />
          <meshStandardMaterial
            map={oakTex.map}
            bumpMap={oakTex.bumpMap}
            bumpScale={0.015}
            roughnessMap={oakTex.roughnessMap}
            roughness={0.58}
          />
        </mesh>

        {/* Matte forest steel legs */}
        {[-1.78, 1.78].map((lx) => (
          <group key={lx} position={[lx, 0.34, 0]}>
            <mesh position={[0, 0, -0.58]} castShadow>
              <boxGeometry args={[0.07, 0.68, 0.07]} />
              <meshStandardMaterial color="#0F1F1B" roughness={0.42} metalness={0.65} />
            </mesh>
            <mesh position={[0, 0, 0.58]} castShadow>
              <boxGeometry args={[0.07, 0.68, 0.07]} />
              <meshStandardMaterial color="#0F1F1B" roughness={0.42} metalness={0.65} />
            </mesh>
            <mesh position={[0, -0.26, 0]} castShadow>
              <boxGeometry args={[0.07, 0.06, 1.24]} />
              <meshStandardMaterial color="#0F1F1B" roughness={0.42} metalness={0.65} />
            </mesh>
          </group>
        ))}

        {/* Dark forest wool desk mat */}
        <mesh position={[0, 0.764, 0.06]} receiveShadow>
          <boxGeometry args={[1.65, 0.01, 0.88]} />
          <meshStandardMaterial color="#152822" roughness={0.96} />
        </mesh>

        {/* ===== Centerpiece Glowing Laptop ===== */}
        <group position={[0, 0.77, -0.02]}>
          <mesh position={[0, 0.014, 0.14]} castShadow receiveShadow>
            <boxGeometry args={[0.98, 0.028, 0.66]} />
            <meshStandardMaterial color="#2C3230" metalness={0.82} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.029, 0.04]} receiveShadow>
            <boxGeometry args={[0.84, 0.004, 0.28]} />
            <meshStandardMaterial color="#131716" roughness={0.75} />
          </mesh>
          {keyPositions.map(([kx, kz], i) => (
            <mesh key={i} position={[kx, 0.032, kz + 0.095]}>
              <boxGeometry args={[0.056, 0.007, 0.042]} />
              <meshStandardMaterial color="#202523" roughness={0.55} />
            </mesh>
          ))}
          <mesh position={[0, 0.0295, 0.34]}>
            <boxGeometry args={[0.31, 0.003, 0.19]} />
            <meshStandardMaterial color="#222826" metalness={0.65} roughness={0.34} />
          </mesh>

          <group position={[0, 0.026, -0.18]} rotation={[-0.14, 0, 0]}>
            <mesh position={[0, 0.335, 0]} castShadow>
              <boxGeometry args={[0.98, 0.67, 0.024]} />
              <meshStandardMaterial color="#2B312F" metalness={0.85} roughness={0.24} />
            </mesh>
            <mesh position={[0, 0.335, 0.013]}>
              <planeGeometry args={[0.94, 0.63]} />
              <meshStandardMaterial color="#0A0E0C" roughness={0.18} metalness={0.4} />
            </mesh>
            <mesh position={[0, 0.335, 0.016]}>
              <planeGeometry args={[0.89, 0.56]} />
              <meshBasicMaterial map={screenTexture} toneMapped={false} />
            </mesh>
          </group>
        </group>

        {/* ===== Left Desk Props: Stacked Design Books + Architect Lamp ===== */}
        <group position={[-1.4, 0.76, -0.18]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.16, 0.04, 24]} />
            <meshStandardMaterial color="#18221F" metalness={0.5} roughness={0.42} />
          </mesh>
          <mesh position={[-0.04, 0.28, 0]} rotation={[0, 0, -0.18]} castShadow>
            <cylinderGeometry args={[0.014, 0.016, 0.56, 12]} />
            <meshStandardMaterial color="#18221F" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0.12, 0.6, 0.04]} rotation={[0, 0, -1.05]} castShadow>
            <cylinderGeometry args={[0.012, 0.014, 0.42, 12]} />
            <meshStandardMaterial color="#18221F" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0.26, 0.64, 0.06]} rotation={[0.12, 0, -0.45]} castShadow>
            <coneGeometry args={[0.15, 0.16, 24, 1, true]} />
            <meshStandardMaterial color="#E86A33" roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0.27, 0.59, 0.06]}>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshBasicMaterial color="#FFE3B3" />
          </mesh>
        </group>

        {/* Stacked Design Books on Desk Left */}
        <group position={[-1.08, 0.76, 0.34]} rotation={[0, 0.22, 0]}>
          {/* Bottom book: Deep Forest */}
          <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.52, 0.05, 0.36]} />
            <meshStandardMaterial color="#0F1F1B" roughness={0.78} />
          </mesh>
          <mesh position={[0.01, 0.025, 0.175]}>
            <boxGeometry args={[0.49, 0.038, 0.015]} />
            <meshStandardMaterial color="#F2EDE3" roughness={0.95} />
          </mesh>
          {/* Middle book: Warm Cream */}
          <mesh position={[0.02, 0.072, -0.01]} rotation={[0, -0.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.48, 0.044, 0.34]} />
            <meshStandardMaterial color="#EFE8DA" roughness={0.85} />
          </mesh>
          {/* Top book: Terracotta Coral */}
          <mesh position={[-0.01, 0.114, 0.01]} rotation={[0, 0.08, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.44, 0.04, 0.3]} />
            <meshStandardMaterial color="#E86A33" roughness={0.68} />
          </mesh>
        </group>

        {/* ===== Right Desk Props: Coffee Mug + Sculpted Ceramic Vase ===== */}
        {/* Coffee Mug with handle */}
        <group position={[0.98, 0.76, 0.32]} rotation={[0, -0.6, 0]}>
          <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.058, 0.05, 0.14, 24]} />
            <meshStandardMaterial color="#F5F1E8" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.132, 0]}>
            <cylinderGeometry args={[0.049, 0.049, 0.012, 20]} />
            <meshStandardMaterial color="#3B2316" roughness={0.2} />
          </mesh>
          <mesh position={[0.058, 0.072, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <torusGeometry args={[0.036, 0.009, 10, 20, Math.PI]} />
            <meshStandardMaterial color="#F5F1E8" roughness={0.3} />
          </mesh>
        </group>

        {/* Sculpted Ceramic Vase with minimal botanical stem */}
        <group position={[1.38, 0.76, -0.22]}>
          {/* Vase base */}
          <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.105, 0.085, 0.22, 28]} />
            <meshStandardMaterial color="#EAE3D5" roughness={0.62} />
          </mesh>
          {/* Tapered shoulder */}
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.052, 0.105, 0.12, 28]} />
            <meshStandardMaterial color="#EAE3D5" roughness={0.62} />
          </mesh>
          {/* Vase neck lip */}
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.058, 0.052, 0.08, 28]} />
            <meshStandardMaterial color="#DFD6C5" roughness={0.58} />
          </mesh>
          {/* Minimalist terracotta-dried stems */}
          <mesh position={[0.02, 0.56, 0]} rotation={[0.08, 0, -0.18]} castShadow>
            <cylinderGeometry args={[0.005, 0.008, 0.48, 8]} />
            <meshStandardMaterial color="#5E4D3B" roughness={0.9} />
          </mesh>
          <mesh position={[0.07, 0.74, 0.02]} castShadow>
            <sphereGeometry args={[0.038, 12, 12]} />
            <meshStandardMaterial color="#C86D43" roughness={0.85} />
          </mesh>
          <mesh position={[-0.03, 0.52, -0.02]} rotation={[-0.1, 0, 0.22]} castShadow>
            <cylinderGeometry args={[0.005, 0.008, 0.42, 8]} />
            <meshStandardMaterial color="#5E4D3B" roughness={0.9} />
          </mesh>
          <mesh position={[-0.08, 0.67, -0.04]} castShadow>
            <sphereGeometry args={[0.032, 12, 12]} />
            <meshStandardMaterial color="#345243" roughness={0.85} />
          </mesh>
        </group>

        {/* Subtle matte notebook beside mug */}
        <mesh position={[1.18, 0.772, 0.04]} rotation={[0, -0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.022, 0.42]} />
          <meshStandardMaterial color="#182E27" roughness={0.82} />
        </mesh>
      </group>

      <ContactShadows
        position={[0, 0.01, 0.2]}
        opacity={0.42}
        scale={10}
        blur={2.4}
        far={4}
        color="#0B1310"
      />
    </>
  );
};

export const HeroStudioScene: React.FC<StudioSceneProps> = ({
  scrollProgressRef,
  activeChip,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      resize={{ scroll: false }}
      style={{ width: '100%', height: '100%' }}
      camera={{ position: [2.25, 1.88, 4.7], fov: 38, near: 0.08, far: 40 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <StudioRoom scrollProgressRef={scrollProgressRef} activeChip={activeChip} />
    </Canvas>
  );
};
