import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

interface ParticleFieldProps {
  count?: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

interface ParticleSeed {
  radius: number;
  angle: number;
  yOffset: number;
  speed: number;
  scale: number;
  rotSpeed: number;
  phase: number;
  tone: 'lime' | 'violet' | 'silver';
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 160,
  pointerRef,
  reducedMotion,
}) => {
  const instancedRef = useRef<THREE.InstancedMesh | null>(null);

  const seeds = useMemo<ParticleSeed[]>(() => {
    const arr: ParticleSeed[] = [];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const radius = 2.8 + ((i * 37) % 100) * 0.065;
      const angle = t * Math.PI * 14 + (i % 7) * 0.45;
      const yOffset = (((i * 53) % 100) / 100 - 0.5) * 6.5;
      const speed = 0.08 + ((i * 19) % 100) * 0.0018;
      const scale = 0.024 + ((i * 23) % 100) * 0.00048;
      const rotSpeed = 0.3 + ((i * 13) % 10) * 0.09;
      const phase = (i * 1.37) % (Math.PI * 2);
      const tone = i % 9 === 0 ? 'lime' : i % 5 === 0 ? 'violet' : 'silver';
      arr.push({ radius, angle, yOffset, speed, scale, rotSpeed, phase, tone });
    }
    return arr;
  }, [count]);

  const geometry = useMemo(() => new THREE.OctahedronGeometry(1, 0), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.25,
        metalness: 0.85,
      }),
    [],
  );

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;

    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      if (s.tone === 'lime') {
        _color.set('#C8FF2E');
      } else if (s.tone === 'violet') {
        _color.set('#8B5CF6');
      } else {
        _color.set('#D4D4E0');
      }
      mesh.setColorAt(i, _color);

      _dummy.position.set(
        Math.cos(s.angle) * s.radius,
        s.yOffset,
        Math.sin(s.angle) * s.radius,
      );
      _dummy.scale.setScalar(s.scale);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();

    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [seeds, geometry, material]);

  useFrame(({ clock }) => {
    const mesh = instancedRef.current;
    if (!mesh || reducedMotion) return;

    const t = clock.getElapsedTime();
    const px = pointerRef.current.x * 0.35;
    const py = pointerRef.current.y * 0.25;

    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      const theta = s.angle + t * s.speed;
      const bob = Math.sin(t * 0.7 + s.phase) * 0.22;

      _dummy.position.set(
        Math.cos(theta) * s.radius + px * (s.radius * 0.08),
        s.yOffset + bob + py * (s.radius * 0.06),
        Math.sin(theta) * s.radius,
      );
      _dummy.rotation.set(t * s.rotSpeed, t * s.rotSpeed * 0.7, s.phase);
      _dummy.scale.setScalar(s.scale);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={instancedRef}
      args={[geometry, material, count]}
      frustumCulled={false}
    />
  );
};
