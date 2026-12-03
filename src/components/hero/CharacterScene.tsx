import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface FigurineProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isHovered: boolean;
  reactionCount: number;
  onSelect: () => void;
}

const CollectibleFigurine: React.FC<FigurineProps> = ({
  pointerRef,
  isHovered,
  reactionCount,
  onSelect,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const leftEyelidRef = useRef<THREE.Mesh>(null);
  const rightEyelidRef = useRef<THREE.Mesh>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  const reactionSpin = useRef(0);
  const lastReaction = useRef(reactionCount);
  const blinkTimer = useRef(2.4);
  const blinkProgress = useRef(0);

  useEffect(() => {
    if (reactionCount !== lastReaction.current) {
      lastReaction.current = reactionCount;
      reactionSpin.current = Math.PI * 2;
    }
  }, [reactionCount]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // 1. Reaction spin decay
    if (reactionSpin.current > 0.001) {
      const step = reactionSpin.current * Math.min(1, dt * 6.5);
      reactionSpin.current -= step;
    } else {
      reactionSpin.current = 0;
    }

    // 2. Root hover scale & gentle idle float
    if (rootRef.current) {
      const targetScale = isHovered ? 1.045 : 1.0;
      rootRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        dt * 6
      );
      const hopOffset = reactionSpin.current > 0.2 ? Math.sin(reactionSpin.current * 0.5) * 0.16 : 0;
      rootRef.current.position.y = -0.38 + Math.sin(t * 1.4) * 0.03 + hopOffset;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        px * 0.14 + (Math.PI * 2 - reactionSpin.current),
        dt * 5
      );
    }

    // 3. Body subtle breathing & cursor lean
    if (bodyRef.current) {
      const breathe = 1 + Math.sin(t * 1.8) * 0.012;
      bodyRef.current.scale.set(1, breathe, 1);
      bodyRef.current.rotation.y = THREE.MathUtils.lerp(
        bodyRef.current.rotation.y,
        px * 0.22,
        dt * 4.5
      );
      bodyRef.current.rotation.x = THREE.MathUtils.lerp(
        bodyRef.current.rotation.x,
        -py * 0.08,
        dt * 4.5
      );
    }

    // 4. Head cursor tracking + subtle idle tilt
    if (headRef.current) {
      const targetHeadY = px * 0.42 + Math.sin(t * 0.7) * 0.03;
      const targetHeadX = -py * 0.26 + Math.cos(t * 0.9) * 0.02;
      const targetHeadZ = -px * 0.06;
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        targetHeadY,
        dt * 6.5
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetHeadX,
        dt * 6.5
      );
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        targetHeadZ,
        dt * 5
      );
    }

    // 5. Eyes cursor tracking
    const eyeOffsetX = THREE.MathUtils.clamp(px * 0.032, -0.035, 0.035);
    const eyeOffsetY = THREE.MathUtils.clamp(py * 0.022, -0.025, 0.025);
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(
        leftEyeRef.current.position.x,
        -0.14 + eyeOffsetX,
        dt * 10
      );
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(
        leftEyeRef.current.position.y,
        0.02 + eyeOffsetY,
        dt * 10
      );
      rightEyeRef.current.position.x = THREE.MathUtils.lerp(
        rightEyeRef.current.position.x,
        0.14 + eyeOffsetX,
        dt * 10
      );
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(
        rightEyeRef.current.position.y,
        0.02 + eyeOffsetY,
        dt * 10
      );
    }

    // 6. Natural blinking
    blinkTimer.current -= dt;
    if (blinkTimer.current <= 0) {
      blinkProgress.current += dt * 9;
      if (blinkProgress.current >= Math.PI) {
        blinkProgress.current = 0;
        blinkTimer.current = 2.6 + Math.random() * 2.8;
      }
    }
    const lidScaleY = blinkProgress.current > 0 ? Math.sin(blinkProgress.current) : 0.01;
    if (leftEyelidRef.current && rightEyelidRef.current) {
      leftEyelidRef.current.scale.y = lidScaleY;
      rightEyelidRef.current.scale.y = lidScaleY;
    }

    // 7. Orbiting creative cube
    if (orbRef.current) {
      orbRef.current.position.y = 0.25 + Math.sin(t * 2.1) * 0.08;
      orbRef.current.rotation.x = t * 0.5;
      orbRef.current.rotation.y = t * 0.7;
    }

    // 8. Hover rim light intensity
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        isHovered ? 4.2 : 2.4,
        dt * 5
      );
    }
  });

  return (
    <group>
      {/* Dynamic warm accent rim light */}
      <pointLight
        ref={rimLightRef}
        position={[1.8, 1.4, -1.6]}
        color="#e8e0c8"
        intensity={2.4}
        distance={7}
      />

      <group
        ref={rootRef}
        position={[0, -0.38, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
      >
        {/* === TORSO & HOODIE === */}
        <group ref={bodyRef}>
          {/* Main hoodie torso */}
          <RoundedBox args={[0.88, 1.02, 0.56]} radius={0.22} smoothness={4} position={[0, 0.16, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#17171b" roughness={0.78} metalness={0.08} />
          </RoundedBox>

          {/* Mock-neck collar */}
          <mesh position={[0, 0.66, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.29, 0.18, 24]} />
            <meshStandardMaterial color="#1f1f24" roughness={0.72} metalness={0.1} />
          </mesh>

          {/* Shravan's signature double-slash "//" chest emblem */}
          <group position={[0, 0.26, 0.285]}>
            <mesh position={[-0.04, 0.03, 0]} rotation={[0, 0, -0.62]}>
              <boxGeometry args={[0.16, 0.042, 0.02]} />
              <meshStandardMaterial
                color="#e8e0c8"
                emissive="#e8e0c8"
                emissiveIntensity={isHovered ? 0.45 : 0.18}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0.04, -0.04, 0]} rotation={[0, 0, -0.62]}>
              <boxGeometry args={[0.16, 0.042, 0.02]} />
              <meshStandardMaterial
                color="#e8e0c8"
                emissive="#e8e0c8"
                emissiveIntensity={isHovered ? 0.45 : 0.18}
                roughness={0.3}
              />
            </mesh>
          </group>

          {/* Left Arm */}
          <group position={[-0.54, 0.24, 0.04]} rotation={[0.15, 0, 0.18]}>
            <RoundedBox args={[0.22, 0.72, 0.22]} radius={0.1} smoothness={4} castShadow>
              <meshStandardMaterial color="#17171b" roughness={0.78} metalness={0.08} />
            </RoundedBox>
            <mesh position={[0, -0.38, 0]} castShadow>
              <sphereGeometry args={[0.095, 16, 16]} />
              <meshStandardMaterial color="#e6ddd0" roughness={0.55} />
            </mesh>
          </group>

          {/* Right Arm */}
          <group position={[0.54, 0.24, 0.04]} rotation={[-0.18, 0, -0.18]}>
            <RoundedBox args={[0.22, 0.72, 0.22]} radius={0.1} smoothness={4} castShadow>
              <meshStandardMaterial color="#17171b" roughness={0.78} metalness={0.08} />
            </RoundedBox>
            <mesh position={[0, -0.38, 0]} castShadow>
              <sphereGeometry args={[0.095, 16, 16]} />
              <meshStandardMaterial color="#e6ddd0" roughness={0.55} />
            </mesh>
          </group>

          {/* Legs / Base silhouette */}
          <RoundedBox args={[0.28, 0.45, 0.3]} radius={0.1} smoothness={4} position={[-0.2, -0.46, 0]} castShadow>
            <meshStandardMaterial color="#111114" roughness={0.82} />
          </RoundedBox>
          <RoundedBox args={[0.28, 0.45, 0.3]} radius={0.1} smoothness={4} position={[0.2, -0.46, 0]} castShadow>
            <meshStandardMaterial color="#111114" roughness={0.82} />
          </RoundedBox>

          {/* Minimalist sneakers */}
          <RoundedBox args={[0.3, 0.14, 0.42]} radius={0.06} smoothness={3} position={[-0.2, -0.7, 0.05]} castShadow>
            <meshStandardMaterial color="#e8e0c8" roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.3, 0.14, 0.42]} radius={0.06} smoothness={3} position={[0.2, -0.7, 0.05]} castShadow>
            <meshStandardMaterial color="#e8e0c8" roughness={0.5} />
          </RoundedBox>
        </group>

        {/* === HEAD & ACCESSORIES === */}
        <group ref={headRef} position={[0, 1.12, 0]}>
          {/* Neck */}
          <mesh position={[0, -0.34, 0]}>
            <cylinderGeometry args={[0.13, 0.15, 0.16, 20]} />
            <meshStandardMaterial color="#ddd3c4" roughness={0.6} />
          </mesh>

          {/* Sculpted Vinyl Head */}
          <RoundedBox args={[0.74, 0.72, 0.68]} radius={0.28} smoothness={5} castShadow receiveShadow>
            <meshStandardMaterial color="#e6ddd0" roughness={0.52} metalness={0.04} />
          </RoundedBox>

          {/* Stylized Beanie / Hair Crown */}
          <mesh position={[0, 0.22, -0.02]} castShadow>
            <sphereGeometry args={[0.39, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color="#1c1c21" roughness={0.72} metalness={0.08} />
          </mesh>
          {/* Beanie Cuff */}
          <mesh position={[0, 0.2, -0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.365, 0.055, 14, 32]} />
            <meshStandardMaterial color="#24242a" roughness={0.7} />
          </mesh>

          {/* Over-Ear Studio Headphones */}
          {/* Headband */}
          <mesh position={[0, 0.04, 0]} rotation={[0, 0, 0]} castShadow>
            <torusGeometry args={[0.42, 0.028, 12, 32, Math.PI]} />
            <meshStandardMaterial color="#2a2a30" roughness={0.35} metalness={0.65} />
          </mesh>
          {/* Left Earcup */}
          <group position={[-0.41, 0.0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.14, 0.14, 0.09, 24]} />
              <meshStandardMaterial color="#1a1a1f" roughness={0.45} metalness={0.35} />
            </mesh>
            <mesh position={[-0.048, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.095, 0.012, 10, 24]} />
              <meshStandardMaterial color="#e8e0c8" roughness={0.3} metalness={0.6} />
            </mesh>
          </group>
          {/* Right Earcup */}
          <group position={[0.41, 0.0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.14, 0.14, 0.09, 24]} />
              <meshStandardMaterial color="#1a1a1f" roughness={0.45} metalness={0.35} />
            </mesh>
            <mesh position={[0.048, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.095, 0.012, 10, 24]} />
              <meshStandardMaterial color="#e8e0c8" roughness={0.3} metalness={0.6} />
            </mesh>
          </group>

          {/* Eyes */}
          <group ref={leftEyeRef} position={[-0.14, 0.02, 0.335]}>
            <mesh>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color="#111113" roughness={0.18} metalness={0.2} />
            </mesh>
            <mesh position={[0.014, 0.016, 0.038]}>
              <sphereGeometry args={[0.012, 10, 10]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
          <group ref={rightEyeRef} position={[0.14, 0.02, 0.335]}>
            <mesh>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color="#111113" roughness={0.18} metalness={0.2} />
            </mesh>
            <mesh position={[0.014, 0.016, 0.038]}>
              <sphereGeometry args={[0.012, 10, 10]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>

          {/* Eyelids for blinking */}
          <mesh ref={leftEyelidRef} position={[-0.14, 0.025, 0.352]} scale={[1, 0.01, 1]}>
            <boxGeometry args={[0.11, 0.1, 0.03]} />
            <meshStandardMaterial color="#e6ddd0" roughness={0.55} />
          </mesh>
          <mesh ref={rightEyelidRef} position={[0.14, 0.025, 0.352]} scale={[1, 0.01, 1]}>
            <boxGeometry args={[0.11, 0.1, 0.03]} />
            <meshStandardMaterial color="#e6ddd0" roughness={0.55} />
          </mesh>

          {/* Minimalist Studio Glasses */}
          <group position={[0, 0.02, 0.37]}>
            {/* Left Frame */}
            <mesh position={[-0.145, 0, 0]}>
              <torusGeometry args={[0.095, 0.013, 10, 28]} />
              <meshStandardMaterial color="#2a2a30" metalness={0.75} roughness={0.22} />
            </mesh>
            {/* Right Frame */}
            <mesh position={[0.145, 0, 0]}>
              <torusGeometry args={[0.095, 0.013, 10, 28]} />
              <meshStandardMaterial color="#2a2a30" metalness={0.75} roughness={0.22} />
            </mesh>
            {/* Bridge */}
            <mesh position={[0, 0.015, 0]}>
              <boxGeometry args={[0.1, 0.014, 0.014]} />
              <meshStandardMaterial color="#2a2a30" metalness={0.75} roughness={0.22} />
            </mesh>
          </group>
        </group>

        {/* === FLOATING CREATIVE ARTIFACT === */}
        <mesh ref={orbRef} position={[0.88, 0.25, 0.2]} castShadow>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial
            color="#e8e0c8"
            metalness={0.65}
            roughness={0.2}
            emissive="#e8e0c8"
            emissiveIntensity={isHovered ? 0.35 : 0.12}
          />
        </mesh>

        {/* === STUDIO PEDESTAL RING === */}
        <group position={[0, -0.82, 0]}>
          <mesh receiveShadow>
            <cylinderGeometry args={[0.82, 0.88, 0.06, 48]} />
            <meshStandardMaterial color="#121215" roughness={0.5} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.032, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.82, 0.01, 10, 48]} />
            <meshStandardMaterial
              color="#e8e0c8"
              emissive="#e8e0c8"
              emissiveIntensity={isHovered ? 0.55 : 0.2}
              roughness={0.3}
            />
          </mesh>
        </group>
      </group>

      <ContactShadows
        position={[0, -1.24, 0]}
        opacity={0.65}
        scale={4.5}
        blur={2.2}
        far={2.5}
        color="#000000"
      />
    </group>
  );
};

interface CharacterSceneProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isHovered: boolean;
  reactionCount: number;
  onSelect: () => void;
}

export const CharacterScene: React.FC<CharacterSceneProps> = ({
  pointerRef,
  isHovered,
  reactionCount,
  onSelect,
}) => {
  const [dpr] = useState<[number, number]>(() => {
    const pixelRatio = typeof window !== 'undefined' ? window.devicePixelRatio : 1;
    return [1, Math.min(pixelRatio, 1.75)];
  });

  return (
    <Canvas
      shadows
      dpr={dpr}
      camera={{ position: [0, 0.25, 4.1], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full touch-pan-y"
    >
      {/* Studio 3-point lighting */}
      <ambientLight intensity={0.55} color="#f5f0e6" />
      <directionalLight
        position={[2.8, 3.5, 3.2]}
        intensity={2.1}
        color="#fff6e8"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
      <directionalLight position={[-3, 1.8, -2]} intensity={1.15} color="#8ba6c7" />
      <directionalLight position={[0, -2, 2]} intensity={0.45} color="#e8e0c8" />

      <CollectibleFigurine
        pointerRef={pointerRef}
        isHovered={isHovered}
        reactionCount={reactionCount}
        onSelect={onSelect}
      />
    </Canvas>
  );
};
