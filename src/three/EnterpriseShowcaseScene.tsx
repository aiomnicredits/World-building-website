import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CapabilityId } from '../types';

const EnterpriseSkyDome: React.FC = () => {
  const mat = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#091310') },
        midColor: { value: new THREE.Color('#132822') },
        horizonColor: { value: new THREE.Color('#A85832') },
        glowColor: { value: new THREE.Color('#FFD29D') },
        sunDir: { value: new THREE.Vector3(0.5, 0.14, -0.86).normalize() },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        uniform vec3 glowColor;
        uniform vec3 sunDir;
        varying vec3 vWorldPos;
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.24, h));
          col = mix(col, topColor, smoothstep(0.2, 0.85, h));
          float sunDot = max(dot(dir, sunDir), 0.0);
          col += glowColor * pow(sunDot, 18.0) * 0.48;
          col += glowColor * pow(sunDot, 160.0) * 0.72;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  return (
    <mesh material={mat}>
      <sphereGeometry args={[36, 32, 20]} />
    </mesh>
  );
};

/**
 * Undulating dark forest digital topographic horizon reflecting enterprise scale.
 */
const DigitalHorizonTerrain: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(38, 32, 68, 52);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dist = Math.hypot(x * 0.16, z * 0.18);
      const wave =
        Math.sin(x * 0.34) * Math.cos(z * 0.28) * 0.52 +
        Math.sin(x * 0.14 - z * 0.2) * 0.45 +
        Math.max(0, (dist - 1.2) * 0.35);
      pos.setY(i, wave - 1.45);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group>
      <mesh geometry={geo} receiveShadow>
        <meshStandardMaterial color="#0E1E19" roughness={0.78} metalness={0.22} />
      </mesh>
      <mesh geometry={geo} position={[0, 0.025, 0]}>
        <meshBasicMaterial color="#E86A33" wireframe transparent opacity={0.14} />
      </mesh>
    </group>
  );
};

/**
 * Floating dark-glass 3D enterprise architecture sculptures switching smoothly per capability.
 */
const CapabilitySculpture: React.FC<{ activeCapability: CapabilityId }> = ({
  activeCapability,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.14;
      groupRef.current.position.y = 1.0 + Math.sin(state.clock.elapsedTime * 0.9) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[1.35, 1.0, 0]}>
      {activeCapability === 'web-portals' && (
        <group>
          {/* Floating Layered Dark-Glass Portal Panes */}
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[3.4, 2.05, 0.08]} />
            <meshPhysicalMaterial
              color="#1E4138"
              emissive="#0C201B"
              emissiveIntensity={0.65}
              metalness={0.42}
              roughness={0.18}
              transparent
              opacity={0.94}
              clearcoat={1}
            />
          </mesh>
          {/* Orange architectural frame accent */}
          <mesh position={[0, 1.24, 0]}>
            <boxGeometry args={[3.46, 0.045, 0.1]} />
            <meshStandardMaterial color="#E86A33" emissive="#E86A33" emissiveIntensity={0.45} />
          </mesh>
          {/* Floating inner hero layer */}
          <mesh position={[-0.7, 0.28, 0.34]} castShadow>
            <boxGeometry args={[1.45, 1.05, 0.05]} />
            <meshStandardMaterial color="#F8F6F1" roughness={0.35} />
          </mesh>
          {/* Right wireframe 3D node module */}
          <mesh position={[0.92, 0.22, 0.42]}>
            <icosahedronGeometry args={[0.56, 1]} />
            <meshStandardMaterial color="#E86A33" wireframe />
          </mesh>
          <mesh position={[0.92, 0.22, 0.42]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial color="#FFD29D" emissive="#E86A33" emissiveIntensity={0.55} roughness={0.25} />
          </mesh>
          {/* Background secondary glass slab */}
          <mesh position={[0.35, -0.1, -0.58]}>
            <boxGeometry args={[2.8, 1.65, 0.06]} />
            <meshStandardMaterial color="#18332C" transparent opacity={0.55} roughness={0.28} />
          </mesh>
        </group>
      )}

      {activeCapability === 'mobile-apps' && (
        <group>
          {/* Dual Floating Titanium Smartphone Frames */}
          <group position={[-0.78, 0.15, 0.2]} rotation={[0.06, 0.28, -0.08]}>
            <mesh castShadow>
              <boxGeometry args={[1.18, 2.32, 0.12]} />
              <meshStandardMaterial color="#152A24" metalness={0.82} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0, 0.065]}>
              <planeGeometry args={[1.04, 2.12]} />
              <meshStandardMaterial color="#F8F6F1" roughness={0.32} />
            </mesh>
            <mesh position={[0, 0.56, 0.08]}>
              <boxGeometry args={[0.82, 0.64, 0.025]} />
              <meshStandardMaterial color="#0F1F1B" roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.25, 0.08]}>
              <boxGeometry args={[0.82, 0.28, 0.025]} />
              <meshStandardMaterial color="#E86A33" emissive="#E86A33" emissiveIntensity={0.35} />
            </mesh>
          </group>

          <group position={[0.78, 0.28, -0.1]} rotation={[-0.04, -0.24, 0.08]}>
            <mesh castShadow>
              <boxGeometry args={[1.22, 2.38, 0.12]} />
              <meshStandardMaterial color="#0E1D19" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.065]}>
              <planeGeometry args={[1.08, 2.18]} />
              <meshStandardMaterial color="#0F1F1B" roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.35, 0.08]}>
              <boxGeometry args={[0.84, 0.72, 0.03]} />
              <meshStandardMaterial color="#E86A33" emissive="#E86A33" emissiveIntensity={0.45} />
            </mesh>
            <mesh position={[0, -0.45, 0.08]}>
              <boxGeometry args={[0.84, 0.42, 0.03]} />
              <meshStandardMaterial color="#6BC5A3" emissive="#32785E" emissiveIntensity={0.3} />
            </mesh>
          </group>
        </group>
      )}

      {activeCapability === 'custom-software' && (
        <group>
          {/* Central Enterprise Command Core */}
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[1.38, 1.38, 1.38]} />
            <meshStandardMaterial
              color="#1E4239"
              emissive="#0D221C"
              emissiveIntensity={0.6}
              metalness={0.48}
              roughness={0.24}
            />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[1.48, 1.48, 1.48]} />
            <meshStandardMaterial color="#E86A33" wireframe />
          </mesh>
          {/* Orbiting Modular Dashboard Panels */}
          {[
            { pos: [-1.85, 0.72, 0.45] as [number, number, number], col: '#F8F6F1' },
            { pos: [1.85, 0.55, 0.35] as [number, number, number], col: '#E86A33' },
            { pos: [-1.6, -0.52, -0.35] as [number, number, number], col: '#6BC5A3' },
            { pos: [1.65, -0.58, -0.25] as [number, number, number], col: '#1D3A31' },
          ].map((node, i) => (
            <Float key={i} speed={1.5 + i * 0.2} floatIntensity={0.18} rotationIntensity={0.08}>
              <mesh position={node.pos} castShadow>
                <boxGeometry args={[0.92, 0.62, 0.1]} />
                <meshStandardMaterial
                  color={node.col}
                  metalness={0.35}
                  roughness={0.3}
                  emissive={node.col === '#E86A33' ? '#E86A33' : '#000000'}
                  emissiveIntensity={node.col === '#E86A33' ? 0.3 : 0}
                />
              </mesh>
            </Float>
          ))}
        </group>
      )}
    </group>
  );
};

interface EnterpriseShowcaseSceneProps {
  activeCapability: CapabilityId;
}

export const EnterpriseShowcaseScene: React.FC<EnterpriseShowcaseSceneProps> = ({
  activeCapability,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      resize={{ scroll: false }}
      style={{ width: '100%', height: '100%' }}
      camera={{ position: [0.4, 2.15, 7.6], fov: 38, near: 0.1, far: 80 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <EnterpriseSkyDome />
      <fog attach="fog" args={['#13221D', 10, 32]} />

      <hemisphereLight args={['#FFD8A8', '#152C25', 1.1]} />
      <directionalLight position={[6.5, 4.8, 5.5]} intensity={3.1} color="#FFCE92" castShadow />
      <directionalLight position={[-4.5, 3.2, 5.8]} intensity={1.7} color="#E6F2ED" />
      <directionalLight position={[-6, 3, -4]} intensity={1.25} color="#7CBFA5" />
      <pointLight position={[1.4, 1.8, 2.8]} intensity={4.0} distance={9} decay={2} color="#FFAE78" />

      <DigitalHorizonTerrain />
      <CapabilitySculpture activeCapability={activeCapability} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.48}
        minAzimuthAngle={-Math.PI * 0.32}
        maxAzimuthAngle={Math.PI * 0.32}
        rotateSpeed={0.5}
        target={[0.2, 0.75, 0]}
      />
    </Canvas>
  );
};
