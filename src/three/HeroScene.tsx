import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ParticleField } from './ParticleField';

interface HeroSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext
      ? ext.UNMASKED_RENDERER_WEBGL
      : (gl as WebGLRenderingContext).RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

const StudioEnvironment: React.FC = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;

    return () => {
      scene.environment = null;
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
};

interface SculptureProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}

const KineticSculpture: React.FC<SculptureProps> = ({
  pointerRef,
  scrollProgressRef,
  isSoftwareGl,
  reducedMotion,
}) => {
  const rootGroupRef = useRef<THREE.Group | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);
  const glassRef = useRef<THREE.Mesh | null>(null);
  const ring1Ref = useRef<THREE.Mesh | null>(null);
  const ring2Ref = useRef<THREE.Mesh | null>(null);
  const ring3Ref = useRef<THREE.Mesh | null>(null);
  const satellitesRef = useRef<THREE.Group | null>(null);
  const uniformTimeRef = useRef<{ value: number }>({ value: 0 });

  // Custom shader-extended obsidian core with subtle undulating wave facets
  const coreMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#14141d'),
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      iridescence: 0.55,
      iridescenceIOR: 1.35,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniformTimeRef.current;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;`,
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float ripple = sin(position.x * 3.2 + uTime * 1.4) * cos(position.y * 3.2 - uTime * 1.1) * 0.045;
         transformed += normal * ripple;`,
      );
    };
    return mat;
  }, []);

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#eef2ff'),
        metalness: 0.05,
        roughness: 0.04,
        transmission: isSoftwareGl ? 0 : 0.92,
        transparent: true,
        opacity: isSoftwareGl ? 0.24 : 1,
        ior: 1.52,
        thickness: 1.2,
        attenuationColor: new THREE.Color('#8b5cf6'),
        attenuationDistance: 2.8,
        clearcoat: 1.0,
        depthWrite: false,
      }),
    [isSoftwareGl],
  );

  const titaniumMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#2a2a36'),
        metalness: 0.95,
        roughness: 0.22,
        anisotropy: 0.75,
        clearcoat: 0.4,
      }),
    [],
  );

  const limeAccentMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#C8FF2E'),
        emissive: new THREE.Color('#C8FF2E'),
        emissiveIntensity: 0.75,
        metalness: 0.35,
        roughness: 0.2,
      }),
    [],
  );

  const violetAccentMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#8B5CF6'),
        emissive: new THREE.Color('#8B5CF6'),
        emissiveIntensity: 0.6,
        metalness: 0.45,
        roughness: 0.25,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      coreMaterial.dispose();
      glassMaterial.dispose();
      titaniumMaterial.dispose();
      limeAccentMaterial.dispose();
      violetAccentMaterial.dispose();
    };
  }, [
    coreMaterial,
    glassMaterial,
    titaniumMaterial,
    limeAccentMaterial,
    violetAccentMaterial,
  ]);

  useFrame(({ clock, camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const scroll = scrollProgressRef.current;

    if (!reducedMotion) {
      uniformTimeRef.current.value = t;
    }

    const root = rootGroupRef.current;
    if (root) {
      const targetRotY = pointerRef.current.x * 0.45 + scroll * 1.4;
      const targetRotX = -pointerRef.current.y * 0.3 + scroll * 0.45;
      const targetPosY = Math.sin(t * 0.9) * 0.08 - scroll * 1.1;

      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 4.5, dt);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 4.5, dt);
      root.position.y = THREE.MathUtils.damp(
        root.position.y,
        reducedMotion ? -scroll * 1.1 : targetPosY,
        4,
        dt,
      );
    }

    // Subtle camera inertia tracking pointer
    const camTargetX = pointerRef.current.x * 0.55;
    const camTargetY = pointerRef.current.y * 0.35;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 3.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 3.2, dt);
    camera.lookAt(0.4, 0, 0);

    if (reducedMotion) return;

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.22;
      coreRef.current.rotation.z = t * 0.14;
    }
    if (glassRef.current) {
      glassRef.current.rotation.y = -t * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.35;
      ring1Ref.current.rotation.x = 0.65 + Math.sin(t * 0.4) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.28;
      ring2Ref.current.rotation.y = -0.85 + Math.cos(t * 0.35) * 0.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.24;
      ring3Ref.current.rotation.y = 0.4;
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = t * 0.32;
      satellitesRef.current.rotation.z = Math.sin(t * 0.4) * 0.12;
    }
  });

  return (
    <group ref={rootGroupRef} position={[1.45, 0, 0]}>
      {/* 1. Faceted dark obsidian wave-shader core */}
      <mesh ref={coreRef} material={coreMaterial}>
        <icosahedronGeometry args={[0.92, 2]} />
      </mesh>

      {/* 2. Translucent optical glass outer sphere */}
      <mesh ref={glassRef} material={glassMaterial} renderOrder={2}>
        <sphereGeometry args={[1.42, 40, 40]} />
      </mesh>

      {/* 3. Primary brushed-titanium gimbal torus ring */}
      <mesh ref={ring1Ref} material={titaniumMaterial} rotation={[0.65, 0.2, 0]}>
        <torusGeometry args={[1.88, 0.036, 20, 96]} />
      </mesh>

      {/* 4. Secondary electric-lime precision signal ring */}
      <mesh ref={ring2Ref} material={limeAccentMaterial} rotation={[-0.75, -0.85, 0]}>
        <torusGeometry args={[2.18, 0.016, 16, 110]} />
      </mesh>

      {/* 5. Tertiary subtle violet architectural ring */}
      <mesh ref={ring3Ref} material={violetAccentMaterial} rotation={[1.15, 0.4, 0.3]}>
        <torusGeometry args={[2.45, 0.014, 16, 110]} />
      </mesh>

      {/* 6. Articulated satellite geometric elements */}
      <group ref={satellitesRef}>
        <mesh position={[2.18, 0.45, 0.2]} material={limeAccentMaterial}>
          <octahedronGeometry args={[0.11, 0]} />
        </mesh>
        <mesh position={[-2.05, -0.52, 0.55]} material={titaniumMaterial}>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
        </mesh>
        <mesh position={[0.45, 2.02, -0.45]} material={violetAccentMaterial}>
          <octahedronGeometry args={[0.13, 0]} />
        </mesh>
        <mesh
          position={[-0.65, -1.92, -0.6]}
          material={titaniumMaterial}
          rotation={[0.5, 0.8, 0.2]}
        >
          <cylinderGeometry args={[0.06, 0.06, 0.34, 16]} />
        </mesh>
      </group>
    </group>
  );
};

export const HeroScene: React.FC<HeroSceneProps> = ({
  scrollProgressRef,
  reducedMotion,
}) => {
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  if (contextLost) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(200,255,46,0.12),rgba(139,92,246,0.12)_35%,#050507_75%)]"
      />
    );
  }

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <Canvas
        dpr={isSoftwareGl ? 1 : [1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 60 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          alpha: true,
        }}
        onCreated={({ gl, scene }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
          scene.fog = new THREE.FogExp2('#050507', 0.055);

          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          canvas.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <StudioEnvironment />
        <hemisphereLight args={['#c4b5fd', '#09090d', 0.55]} />
        <directionalLight position={[6, 6, 5]} intensity={1.8} color="#fff7ed" />
        <pointLight position={[-4, -2, 3]} intensity={12} distance={16} color="#8b5cf6" />
        <pointLight position={[3, 2, 4]} intensity={10} distance={14} color="#c8ff2e" />

        <KineticSculpture
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          isSoftwareGl={isSoftwareGl}
          reducedMotion={reducedMotion}
        />

        <ParticleField
          count={isSoftwareGl ? 80 : 150}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
};

export default HeroScene;
