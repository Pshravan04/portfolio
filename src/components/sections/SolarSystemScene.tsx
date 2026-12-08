import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { soundEngine } from '@/utils/sound';

export interface SolarPlanetStep {
  num: string;
  title: string;
  planetName: string;
  orbitLabel: string;
  desc: string;
  duration: string;
  deliverables: string[];
  color: string;
  accentColor: string;
  orbitRadius: number;
  planetRadius: number;
  initialAngle: number;
  orbitSpeed: number;
  hasRings?: boolean;
  hasMoon?: boolean;
  planetType?: 'mercury' | 'neptune' | 'saturn' | 'mars' | 'earth';
}

interface SolarSystemSceneProps {
  steps: SolarPlanetStep[];
  selectedIndex: number | null;
  onSelectIndex: (idx: number | null) => void;
  scrollProgress: number;
  isPaused: boolean;
  speedMultiplier: number;
  prefersReduced: boolean;
}

interface ProjectedLabel {
  x: number;
  y: number;
  visible: boolean;
}

/* ---------- Deterministic 2D Value Noise & FBM for realistic procedural planet maps ---------- */
function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, seed: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * smoothNoise(x * freq, y * freq, seed + i * 13);
    freq *= 2.05;
    amp *= 0.5;
  }
  return val;
}

interface PlanetMaps {
  map: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
  cloudMap?: THREE.CanvasTexture;
}

function createRealisticPlanetMaps(
  type: SolarPlanetStep['planetType'] = 'mercury',
  seed: number
): PlanetMaps {
  const w = 512;
  const h = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d')!;
  const cImg = cCtx.createImageData(w, h);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;
  const bImg = bCtx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = Math.abs(v - 0.5) * 2; // 0 at equator, 1 at poles
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const idx = (y * w + x) * 4;
      // Seamless horizontal wrap approximation via sin/cos projection
      const nx = Math.cos(u * Math.PI * 2) * 2.2 + 3.5;
      const nz = Math.sin(u * Math.PI * 2) * 2.2 + 3.5;
      const ny = v * 4.4;
      const n = fbm(nx + ny * 0.35, nz + ny * 0.85, seed, 5);

      let r = 180,
        g = 170,
        b = 155,
        bump = n * 255;

      if (type === 'mercury') {
        const shade = 0.48 + n * 0.52;
        r = 218 * shade;
        g = 205 * shade;
        b = 182 * shade;
        bump = n * 255;
      } else if (type === 'neptune') {
        const band = Math.sin(v * 26 + n * 4.2) * 0.5 + 0.5;
        const storm = fbm(nx * 1.6, ny * 1.6, seed + 5, 3);
        r = 35 + band * 48 + (storm > 0.68 ? 55 : 0);
        g = 52 + band * 78 + (storm > 0.68 ? 65 : 0);
        b = 165 + band * 85;
        bump = band * 120;
      } else if (type === 'saturn') {
        const band = Math.sin(v * 34 + n * 2.4) * 0.5 + 0.5;
        const polarDark = lat > 0.82 ? 0.72 : 1.0;
        r = (205 + band * 46) * polarDark;
        g = (188 + band * 48) * polarDark;
        b = (132 + band * 52) * polarDark;
        bump = band * 90;
      } else if (type === 'mars') {
        const ridge = fbm(nx * 1.8, ny * 1.8, seed + 9, 4);
        const isIce = lat > 0.88 + n * 0.06;
        if (isIce) {
          r = 242;
          g = 238;
          b = 228;
        } else {
          r = 148 + ridge * 98;
          g = 58 + ridge * 58;
          b = 34 + ridge * 32;
        }
        bump = ridge * 255;
      } else if (type === 'earth') {
        const isIce = lat > 0.86 + n * 0.08;
        if (isIce) {
          r = 238;
          g = 244;
          b = 248;
          bump = 180;
        } else if (n > 0.51) {
          // Continents
          const elev = (n - 0.51) / 0.49;
          r = 46 + elev * 105;
          g = 112 + elev * 68;
          b = 62 + elev * 34;
          bump = 135 + elev * 120;
        } else {
          // Oceans
          const depth = n / 0.51;
          r = 14 + depth * 24;
          g = 48 + depth * 64;
          b = 108 + depth * 72;
          bump = 60;
        }
      }

      cImg.data[idx] = Math.min(255, Math.max(0, r));
      cImg.data[idx + 1] = Math.min(255, Math.max(0, g));
      cImg.data[idx + 2] = Math.min(255, Math.max(0, b));
      cImg.data[idx + 3] = 255;

      bImg.data[idx] = bump;
      bImg.data[idx + 1] = bump;
      bImg.data[idx + 2] = bump;
      bImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  // Add realistic impact craters for Mercury & Mars
  if (type === 'mercury' || type === 'mars') {
    for (let i = 0; i < 42; i++) {
      const cx = hash2(i, 1, seed) * w;
      const cy = (0.12 + hash2(i, 2, seed) * 0.76) * h;
      const cr = 3 + hash2(i, 3, seed) * 14;
      cCtx.beginPath();
      cCtx.arc(cx, cy, cr, 0, Math.PI * 2);
      cCtx.fillStyle = 'rgba(20, 16, 14, 0.24)';
      cCtx.fill();
      cCtx.strokeStyle = 'rgba(255, 248, 232, 0.16)';
      cCtx.lineWidth = 1.2;
      cCtx.stroke();

      bCtx.beginPath();
      bCtx.arc(cx, cy, cr, 0, Math.PI * 2);
      bCtx.fillStyle = 'rgba(0,0,0,0.45)';
      bCtx.fill();
      bCtx.strokeStyle = 'rgba(255,255,255,0.45)';
      bCtx.lineWidth = 1.5;
      bCtx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;

  let cloudMap: THREE.CanvasTexture | undefined;
  if (type === 'earth') {
    const cloudCanvas = document.createElement('canvas');
    cloudCanvas.width = w;
    cloudCanvas.height = h;
    const clCtx = cloudCanvas.getContext('2d')!;
    const clImg = clCtx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const nx = Math.cos(u * Math.PI * 2) * 2.8 + 7.1;
        const nz = Math.sin(u * Math.PI * 2) * 2.8 + 7.1;
        const cn = fbm(nx, v * 5.2 + nz * 0.4, seed + 99, 4);
        const alpha = cn > 0.52 ? Math.min(220, (cn - 0.52) * 520) : 0;
        const idx = (y * w + x) * 4;
        clImg.data[idx] = 255;
        clImg.data[idx + 1] = 253;
        clImg.data[idx + 2] = 245;
        clImg.data[idx + 3] = alpha;
      }
    }
    clCtx.putImageData(clImg, 0, 0);
    cloudMap = new THREE.CanvasTexture(cloudCanvas);
    cloudMap.wrapS = THREE.RepeatWrapping;
    cloudMap.colorSpace = THREE.SRGBColorSpace;
  }

  return { map, bumpMap, cloudMap };
}

/** Multi-band Saturn ring texture with Cassini division */
function createSaturnRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0.0, 'rgba(253, 249, 207, 0.0)');
  grad.addColorStop(0.14, 'rgba(216, 200, 140, 0.42)');
  grad.addColorStop(0.32, 'rgba(253, 249, 207, 0.85)');
  grad.addColorStop(0.52, 'rgba(235, 218, 158, 0.78)');
  grad.addColorStop(0.58, 'rgba(18, 18, 18, 0.05)'); // Cassini division gap
  grad.addColorStop(0.64, 'rgba(253, 249, 207, 0.72)');
  grad.addColorStop(0.86, 'rgba(206, 188, 130, 0.45)');
  grad.addColorStop(1.0, 'rgba(253, 249, 207, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 32);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Solar plasma granulation texture */
function createSunTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const nx = Math.cos(u * Math.PI * 2) * 3.2;
      const nz = Math.sin(u * Math.PI * 2) * 3.2;
      const n = fbm(nx + v * 3.2, nz + v * 3.2, 42, 4);
      const idx = (y * w + x) * 4;
      img.data[idx] = 255;
      img.data[idx + 1] = Math.min(255, 145 + n * 120);
      img.data[idx + 2] = Math.min(255, 40 + n * 165);
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlowTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
    g.addColorStop(0, innerColor);
    g.addColorStop(0.28, midColor);
    g.addColorStop(0.65, 'rgba(255, 110, 40, 0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Fresnel atmospheric rim shader material */
function createAtmosphereMaterial(colorHex: string, intensity = 0.7): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(1.0 - max(0.0, dot(vNormal, vViewDir)), 2.8);
        gl_FragColor = vec4(uColor, fresnel * uIntensity);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
}

export const SolarSystemScene: React.FC<SolarSystemSceneProps> = ({
  steps,
  selectedIndex,
  onSelectIndex,
  scrollProgress,
  isPaused,
  speedMultiplier,
  prefersReduced,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [labels, setLabels] = useState<ProjectedLabel[]>(() =>
    steps.map(() => ({ x: 50, y: 50, visible: false }))
  );

  // Synced refs for the RAF loop
  const selectedRef = useRef<number | null>(selectedIndex);
  const hoveredRef = useRef<number | null>(hoveredIndex);
  const scrollRef = useRef<number>(scrollProgress);
  const pausedRef = useRef<boolean>(isPaused);
  const speedRef = useRef<number>(speedMultiplier);
  const onSelectRef = useRef(onSelectIndex);

  useEffect(() => {
    selectedRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    hoveredRef.current = hoveredIndex;
  }, [hoveredIndex]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    speedRef.current = speedMultiplier;
  }, [speedMultiplier]);

  useEffect(() => {
    onSelectRef.current = onSelectIndex;
  }, [onSelectIndex]);

  const planetMeshesRef = useRef<THREE.Mesh[]>([]);
  const planetAnglesRef = useRef<number[]>(steps.map((s) => s.initialAngle));
  // Live formation-flight camera state (always centers on Sun or selected moving planet)
  const camStateRef = useRef({
    dist: 22.0,
    phi: 1.04,
    theta: 0,
    lookAt: new THREE.Vector3(0, 0, 0),
  });
  // Interactive 360° drag orbit offset (yaw & pitch)
  const dragOrbitRef = useRef({
    yaw: 0,
    pitch: 0,
    targetYaw: 0,
    targetPitch: 0,
  });

  // Trigger GSAP camera zoom whenever selectedIndex changes
  useEffect(() => {
    const camState = camStateRef.current;

    if (selectedIndex === null) {
      const w = containerRef.current?.clientWidth ?? 800;
      const overviewDist = w < 560 ? 28.5 : w < 900 ? 24.5 : 21.8;

      gsap.to(dragOrbitRef.current, {
        targetYaw: 0,
        targetPitch: 0,
        duration: prefersReduced ? 0.01 : 0.9,
        ease: 'power2.out',
      });

      gsap.to(camState, {
        dist: overviewDist,
        phi: 1.04,
        theta: 0,
        duration: prefersReduced ? 0.01 : 1.05,
        ease: 'power3.inOut',
      });
      return;
    }

    const mesh = planetMeshesRef.current[selectedIndex];
    const step = steps[selectedIndex];
    if (!mesh || !step) return;

    const worldPos = new THREE.Vector3();
    mesh.getWorldPosition(worldPos);

    // Angle camera slightly off the Sun-planet axis so we see a cinematic day/night terminator
    const sunToPlanetAngle = Math.atan2(worldPos.x, worldPos.z);
    const closeDist = step.planetRadius * 4.2 + 2.2;

    gsap.to(dragOrbitRef.current, {
      targetYaw: 0,
      targetPitch: 0,
      duration: prefersReduced ? 0.01 : 0.65,
      ease: 'power2.out',
    });

    gsap.to(camState, {
      dist: closeDist,
      phi: 1.18,
      theta: sunToPlanetAngle + 0.55,
      duration: prefersReduced ? 0.01 : 0.95,
      ease: 'power3.out',
    });
  }, [selectedIndex, steps, prefersReduced]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 240);
    const initDist = width < 560 ? 28.5 : width < 900 ? 24.5 : 21.8;
    camStateRef.current.dist = initDist;
    camStateRef.current.phi = 1.04;
    camStateRef.current.theta = 0;
    camStateRef.current.lookAt.set(0, 0, 0);
    camera.position.setFromSphericalCoords(initDist, 1.04, 0);
    camera.lookAt(0, 0, 0);

    // Realistic Space Lighting (strong Sun PointLight + subtle cosmic fill for readable night side)
    const hemiLight = new THREE.HemisphereLight('#8e9aff', '#161412', 0.28);
    scene.add(hemiLight);

    const sunLight = new THREE.PointLight('#fff6d6', 95, 85, 1.35);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#5b4bff', 0.45);
    rimLight.position.set(-14, 8, -14);
    scene.add(rimLight);

    // Deep Multi-Layered Starfield
    const starCount = 1400;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starPalette = [
      new THREE.Color('#FDF9CF'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#b6c8ff'),
      new THREE.Color('#ffd3b6'),
    ];
    for (let i = 0; i < starCount; i++) {
      const r = 32 + Math.random() * 75;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
      const col = starPalette[i % starPalette.length];
      const bright = 0.55 + Math.random() * 0.45;
      starColors[i * 3] = col.r * bright;
      starColors[i * 3 + 1] = col.g * bright;
      starColors[i * 3 + 2] = col.b * bright;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.17,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Solar System Root Group (tilted 3D ecliptic plane)
    const systemGroup = new THREE.Group();
    systemGroup.rotation.x = 0.24;
    systemGroup.rotation.z = -0.05;
    scene.add(systemGroup);

    // Central Sun ("Idea Core") with turbulent solar surface + dual corona glow
    const sunTex = createSunTexture();
    const sunGeo = new THREE.SphereGeometry(1.48, 56, 56);
    const sunMat = new THREE.MeshBasicMaterial({ map: sunTex });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.userData = { isSun: true };
    systemGroup.add(sunMesh);

    const sunGlowTex = createGlowTexture('rgba(255,250,220,0.95)', 'rgba(255,135,40,0.45)');
    const sunSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: sunGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sunSprite.scale.set(7.2, 7.2, 1);
    systemGroup.add(sunSprite);

    // Instanced Asteroid Belt between Orbit 03 & 04
    const asteroidCount = 320;
    const asteroidGeo = new THREE.DodecahedronGeometry(0.055, 0);
    const asteroidMat = new THREE.MeshStandardMaterial({
      color: '#9c927d',
      roughness: 0.88,
      metalness: 0.15,
    });
    const asteroidBelt = new THREE.InstancedMesh(asteroidGeo, asteroidMat, asteroidCount);
    const asteroidData: { radius: number; angle: number; y: number; scale: number; speed: number }[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < asteroidCount; i++) {
      const radius = 6.9 + Math.random() * 0.85;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 0.35;
      const scale = 0.45 + Math.random() * 1.1;
      const speed = 0.12 + Math.random() * 0.15;
      asteroidData.push({ radius, angle, y, scale, speed });
      dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius * 0.92);
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      asteroidBelt.setMatrixAt(i, dummy.matrix);
    }
    systemGroup.add(asteroidBelt);

    // Build 5 Orbit Rings + 5 Realistic Planets
    const orbitLines: THREE.LineLoop[] = [];
    const planetMeshes: THREE.Mesh[] = [];
    const cloudMeshes: THREE.Mesh[] = [];
    const moonMeshes: { mesh: THREE.Mesh; dist: number; speed: number }[] = [];
    const texturesToDispose: THREE.Texture[] = [sunTex, sunGlowTex];
    const geometriesToDispose: THREE.BufferGeometry[] = [starGeo, sunGeo, asteroidGeo];
    const materialsToDispose: THREE.Material[] = [starMat, sunMat, asteroidMat];

    steps.forEach((step, idx) => {
      // Elliptical Orbit Path
      const segs = 160;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(
          new THREE.Vector3(Math.cos(a) * step.orbitRadius, 0, Math.sin(a) * step.orbitRadius * 0.92)
        );
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: step.color,
        transparent: true,
        opacity: 0.26,
      });
      const orbitLoop = new THREE.LineLoop(orbitGeo, orbitMat);
      systemGroup.add(orbitLoop);
      orbitLines.push(orbitLoop);
      geometriesToDispose.push(orbitGeo);
      materialsToDispose.push(orbitMat);

      // Realistic Planet Maps + Bump
      const maps = createRealisticPlanetMaps(step.planetType, idx * 17 + 5);
      const pGeo = new THREE.SphereGeometry(step.planetRadius, 48, 48);
      const pMat = new THREE.MeshStandardMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: step.planetType === 'mercury' || step.planetType === 'mars' ? 0.045 : 0.015,
        roughness: step.planetType === 'earth' ? 0.45 : 0.72,
        metalness: 0.08,
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      pMesh.userData = { planetIndex: idx };

      const angle = step.initialAngle;
      pMesh.position.set(
        Math.cos(angle) * step.orbitRadius,
        0,
        Math.sin(angle) * step.orbitRadius * 0.92
      );
      systemGroup.add(pMesh);
      planetMeshes.push(pMesh);
      texturesToDispose.push(maps.map);
      if (maps.bumpMap) texturesToDispose.push(maps.bumpMap);
      geometriesToDispose.push(pGeo);
      materialsToDispose.push(pMat);

      // Atmospheric Fresnel Rim Glow
      if (step.planetType !== 'mercury') {
        const atmoGeo = new THREE.SphereGeometry(step.planetRadius * 1.075, 40, 40);
        const atmoMat = createAtmosphereMaterial(
          step.planetType === 'earth'
            ? '#60a5fa'
            : step.planetType === 'mars'
              ? '#ff784f'
              : step.color,
          step.planetType === 'earth' ? 0.85 : 0.55
        );
        const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
        pMesh.add(atmoMesh);
        geometriesToDispose.push(atmoGeo);
        materialsToDispose.push(atmoMat);
      }

      // Separate Rotating Cloud Sphere for Terra / Earth (05 Launch)
      if (maps.cloudMap) {
        const cloudGeo = new THREE.SphereGeometry(step.planetRadius * 1.028, 40, 40);
        const cloudMat = new THREE.MeshStandardMaterial({
          map: maps.cloudMap,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
          roughness: 0.9,
        });
        const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
        pMesh.add(cloudMesh);
        cloudMeshes.push(cloudMesh);
        texturesToDispose.push(maps.cloudMap);
        geometriesToDispose.push(cloudGeo);
        materialsToDispose.push(cloudMat);
      }

      // Multi-band Saturn Rings (03 Design)
      if (step.hasRings) {
        const ringTex = createSaturnRingTexture();
        const ringGeo = new THREE.RingGeometry(step.planetRadius * 1.35, step.planetRadius * 2.38, 96);
        // Remap UVs radially so linear gradient maps from inner edge to outer edge
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
          v3.fromBufferAttribute(pos, i);
          const dist = v3.length();
          const u = (dist - step.planetRadius * 1.35) / (step.planetRadius * 1.03);
          uv.setXY(i, Math.min(1, Math.max(0, u)), 0.5);
        }
        const ringMat = new THREE.MeshStandardMaterial({
          map: ringTex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.92,
          roughness: 0.65,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.35;
        ring.rotation.y = 0.22;
        pMesh.add(ring);
        texturesToDispose.push(ringTex);
        geometriesToDispose.push(ringGeo);
        materialsToDispose.push(ringMat);
      }

      // Orbiting Moonlet
      if (step.hasMoon) {
        const moonGeo = new THREE.SphereGeometry(step.planetRadius * 0.24, 20, 20);
        const moonMat = new THREE.MeshStandardMaterial({
          color: '#dcd6c8',
          roughness: 0.85,
        });
        const moon = new THREE.Mesh(moonGeo, moonMat);
        pMesh.add(moon);
        moonMeshes.push({ mesh: moon, dist: step.planetRadius * 1.95, speed: 1.4 });
        geometriesToDispose.push(moonGeo);
        materialsToDispose.push(moonMat);
      }
    });

    planetMeshesRef.current = planetMeshes;

    // Raycaster + Drag-to-Orbit + Mouse Parallax
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const parallax = { x: 0, y: 0, tx: 0, ty: 0 };
    let pointerDown = false;
    let dragDistance = 0;
    let prevX = 0;
    let prevY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      pointerDown = true;
      dragDistance = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      setIsDragging(true);
    };

    const handlePointerUp = () => {
      pointerDown = false;
      setIsDragging(false);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdc.set(nx, ny);
      parallax.tx = nx * 0.85;
      parallax.ty = ny * 0.5;

      if (pointerDown) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        prevX = e.clientX;
        prevY = e.clientY;
        dragOrbitRef.current.targetYaw -= dx * 0.0055;
        dragOrbitRef.current.targetPitch = Math.max(
          -0.55,
          Math.min(0.65, dragOrbitRef.current.targetPitch + dy * 0.0045)
        );
        renderer.domElement.style.cursor = 'grabbing';
        return;
      }

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(planetMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.planetIndex as number;
        if (hoveredRef.current !== idx) {
          setHoveredIndex(idx);
          soundEngine.playTick(520 + idx * 45, 0.03, 0.015);
        }
        renderer.domElement.style.cursor = 'pointer';
      } else {
        if (hoveredRef.current !== null) setHoveredIndex(null);
        const sunHit = raycaster.intersectObject(sunMesh, false);
        renderer.domElement.style.cursor = sunHit.length > 0 ? 'pointer' : 'grab';
      }
    };

    const handlePointerLeave = () => {
      pointerDown = false;
      setIsDragging(false);
      parallax.tx = 0;
      parallax.ty = 0;
      setHoveredIndex(null);
    };

    const handleClick = (e: MouseEvent) => {
      // Ignore click if user was dragging the 3D scene
      if (dragDistance > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(planetMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.planetIndex as number;
        soundEngine.playTick(620, 0.05, 0.03);
        onSelectRef.current(idx);
        return;
      }
      const sunHit = raycaster.intersectObject(sunMesh, false);
      if (sunHit.length > 0 && selectedRef.current !== null) {
        soundEngine.playTick(440, 0.04, 0.025);
        onSelectRef.current(null);
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    domEl.addEventListener('pointermove', handlePointerMove);
    domEl.addEventListener('pointerleave', handlePointerLeave);
    domEl.addEventListener('click', handleClick);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(280, entry.contentRect.width);
      const h = Math.max(280, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let frameCount = 0;
    const tempVec = new THREE.Vector3();
    const desiredLookAt = new THREE.Vector3();
    const orbitOffsetVec = new THREE.Vector3();
    const spherical = new THREE.Spherical();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      frameCount++;

      const sel = selectedRef.current;
      const hov = hoveredRef.current;
      const scrollVal = scrollRef.current;
      const paused = pausedRef.current || prefersReduced;
      const speedMul = speedRef.current;

      // Smooth mouse parallax & 360° drag damping
      parallax.x += (parallax.tx - parallax.x) * 0.06;
      parallax.y += (parallax.ty - parallax.y) * 0.06;
      dragOrbitRef.current.yaw += (dragOrbitRef.current.targetYaw - dragOrbitRef.current.yaw) * 0.08;
      dragOrbitRef.current.pitch +=
        (dragOrbitRef.current.targetPitch - dragOrbitRef.current.pitch) * 0.08;

      if (!paused) {
        sunMesh.rotation.y += dt * 0.18 * speedMul;
        stars.rotation.y += dt * 0.012;
        cloudMeshes.forEach((cm) => {
          cm.rotation.y += dt * 0.22 * speedMul;
        });

        // Animate asteroid belt
        for (let i = 0; i < asteroidCount; i++) {
          const ad = asteroidData[i];
          ad.angle += dt * ad.speed * 0.35 * speedMul;
          dummy.position.set(
            Math.cos(ad.angle) * ad.radius,
            ad.y,
            Math.sin(ad.angle) * ad.radius * 0.92
          );
          dummy.rotation.y += dt * 0.5;
          dummy.scale.setScalar(ad.scale);
          dummy.updateMatrix();
          asteroidBelt.setMatrixAt(i, dummy.matrix);
        }
        asteroidBelt.instanceMatrix.needsUpdate = true;
      }

      // Orbit Planets (keep all planets orbiting even when zoomed in on one!)
      steps.forEach((step, idx) => {
        const mesh = planetMeshes[idx];
        if (!mesh) return;

        if (!paused) {
          planetAnglesRef.current[idx] += dt * step.orbitSpeed * 0.26 * speedMul;
        }
        const scrollOffset = scrollVal * Math.PI * 0.5;
        const angle = planetAnglesRef.current[idx] + scrollOffset;

        mesh.position.set(
          Math.cos(angle) * step.orbitRadius,
          0,
          Math.sin(angle) * step.orbitRadius * 0.92
        );
        if (!paused) {
          mesh.rotation.y += dt * 0.38 * speedMul;
        }

        const isActive = sel === idx || hov === idx;
        const targetScale = sel === idx ? 1.15 : hov === idx ? 1.14 : 1.0;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);

        const orbitMat = orbitLines[idx].material as THREE.LineBasicMaterial;
        orbitMat.opacity += ((isActive ? 0.9 : 0.24) - orbitMat.opacity) * 0.12;
      });

      // Orbit Moonlets
      if (!paused) {
        moonMeshes.forEach((m) => {
          const t = now * 0.001 * m.speed * speedMul;
          m.mesh.position.set(Math.cos(t) * m.dist, Math.sin(t * 0.7) * 0.18, Math.sin(t) * m.dist);
        });
      }

      // Live formation-flight camera: always smoothly locks center onto selected planet (or Sun)
      const camState = camStateRef.current;
      if (sel !== null && planetMeshes[sel]) {
        planetMeshes[sel].getWorldPosition(desiredLookAt);
      } else {
        desiredLookAt.set(0, 0, 0);
      }
      camState.lookAt.lerp(desiredLookAt, 0.12);

      const pFactor = sel === null ? 0.045 : 0.03;
      spherical.radius = camState.dist;
      spherical.theta = camState.theta + dragOrbitRef.current.yaw + parallax.x * pFactor;
      spherical.phi = Math.max(
        0.25,
        Math.min(Math.PI / 2 - 0.04, camState.phi + dragOrbitRef.current.pitch - parallax.y * pFactor)
      );
      orbitOffsetVec.setFromSpherical(spherical);

      camera.position.copy(camState.lookAt).add(orbitOffsetVec);
      camera.lookAt(camState.lookAt);

      renderer.render(scene, camera);

      if (frameCount % 2 === 0) {
        const nextLabels: ProjectedLabel[] = planetMeshes.map((mesh) => {
          mesh.getWorldPosition(tempVec);
          tempVec.project(camera);
          const x = (tempVec.x * 0.5 + 0.5) * 100;
          const y = (-tempVec.y * 0.5 + 0.5) * 100;
          const visible = tempVec.z < 1 && x >= 4 && x <= 96 && y >= 6 && y <= 94;
          return { x, y, visible };
        });
        setLabels(nextLabels);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      domEl.removeEventListener('pointermove', handlePointerMove);
      domEl.removeEventListener('pointerleave', handlePointerLeave);
      domEl.removeEventListener('click', handleClick);
      texturesToDispose.forEach((t) => t.dispose());
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [steps, prefersReduced]);

  if (!webglSupported) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-sm border border-white/15 bg-[#0b0b0e] p-6 text-center">
        <p className="font-mono text-xs text-[#FDF9CF]">SOLAR SYSTEM TELEMETRY</p>
        <p className="mt-2 max-w-sm text-xs text-[#d6d3cd]/75">
          Select a phase below to inspect each stage from Briefing to Launch.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden select-none ${
        isDragging ? 'cursor-grabbing' : ''
      }`}
    >
      {/* Subtle Cosmic Nebula Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_48%_52%,rgba(58,31,255,0.16)_0%,rgba(255,91,46,0.05)_36%,transparent_72%)]"
      />

      {/* Projected 3D Planet Callout Labels */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {steps.map((step, idx) => {
          const pos = labels[idx];
          if (!pos || !pos.visible) return null;
          const isSelected = selectedIndex === idx;
          const isHovered = hoveredIndex === idx;
          if (selectedIndex !== null && !isSelected) return null;

          return (
            <button
              key={step.num}
              type="button"
              onClick={() => {
                soundEngine.playTick(620, 0.05, 0.03);
                onSelectIndex(isSelected ? null : idx);
              }}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-full pb-3 transition-opacity duration-200 focus:outline-none"
            >
              <div
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase backdrop-blur-md transition-all duration-200 sm:text-[11px] ${
                  isSelected
                    ? 'scale-105 border-[#FDF9CF] bg-[#FDF9CF] font-semibold text-[#121212] shadow-[0_0_20px_rgba(253,249,207,0.5)]'
                    : isHovered
                      ? 'scale-105 border-[#FDF9CF]/80 bg-[#121212]/90 text-[#FDF9CF]'
                      : 'border-white/20 bg-[#121212]/75 text-[#f3f0e7]/90 hover:border-[#FDF9CF]/70'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: step.color }} />
                <span>
                  {step.num} {step.title}
                </span>
              </div>
              <div className="mx-auto h-3 w-px bg-gradient-to-b from-[#FDF9CF]/70 to-transparent" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
