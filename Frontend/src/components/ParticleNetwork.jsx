// frontend/src/components/ParticleNetwork.jsx

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ParticleNetwork = ({ isGenerating }) => {
  const pointsRef = useRef();
  const linesRef = useRef();
  const groupRef = useRef();

  const maxParticleCount = 1840; // Maksymalna liczba cząsteczek (920 * 2)
  const baseParticleCount = 920;
  const minDistance = 0;
  const baseColor = "#feff0b"; // Twój wybrany kolor bazowy

  // 1. Tworzymy bufory na kolory i dane cząsteczek
  const particlesData = useMemo(() => {
    const data = [];
    const r = 5;
    for (let i = 0; i < maxParticleCount; i++) {
      data.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * r,
          (Math.random() - 0.5) * r,
          (Math.random() - 0.5) * r
        ),
        velocity: new THREE.Vector3(
          -1 + Math.random() * 2,
          -1 + Math.random() * 2,
          -1 + Math.random() * 2
        ).multiplyScalar(0.002),
        baseVelocity: new THREE.Vector3(),
      });
      // Zapisujemy bazową prędkość, aby móc do niej wrócić
      data[i].baseVelocity.copy(data[i].velocity);
    }
    return data;
  }, []);

  const pointColors = useMemo(() => new Float32Array(maxParticleCount * 3), []);
  const tempColor = new THREE.Color();

  // 2. useEffect, który reaguje na zmianę 'isGenerating'
  useEffect(() => {
    const pointPositions = pointsRef.current.geometry.attributes.position;

    if (isGenerating) {
      // AKCJA: Podwajamy cząsteczki, przyspieszamy i kolorujemy
      pointsRef.current.geometry.setDrawRange(0, maxParticleCount);

      particlesData.forEach((p, i) => {
        // Przyspieszamy o 50%
        p.velocity.copy(p.baseVelocity).multiplyScalar(2);
      });
    } else {
      // POWRÓT: Zmniejszamy liczbę cząsteczek i wracamy do bazowego koloru
      pointsRef.current.geometry.setDrawRange(0, baseParticleCount);

      particlesData.forEach((p) => {
        // Wracamy do normalnej prędkości
        p.velocity.copy(p.baseVelocity);
      });

      // Ustawiamy wszystkim widocznym cząsteczkom bazowy kolor
      tempColor.set(baseColor);
      for (let i = 0; i < baseParticleCount; i++) {
        pointColors[i * 3] = tempColor.r;
        pointColors[i * 3 + 1] = tempColor.g;
        pointColors[i * 3 + 2] = tempColor.b;
      }
      pointsRef.current.geometry.attributes.color.needsUpdate = true;
    }
  }, [isGenerating, particlesData, pointColors]);

  useFrame(() => {
    if (!pointsRef.current || !linesRef.current || !groupRef.current) return;

    const currentParticleCount = isGenerating
      ? maxParticleCount
      : baseParticleCount;

    let vertexPos = 0;
    const linePositions = linesRef.current.geometry.attributes.position.array;
    const pointPositions = pointsRef.current.geometry.attributes.position;
    const pointColorsAttribute = pointsRef.current.geometry.attributes.color;

    for (let i = 0; i < currentParticleCount; i++) {
      const p = particlesData[i];
      p.position.add(p.velocity);

      const rHalf = 2.5;
      if (p.position.y < -rHalf || p.position.y > rHalf) p.velocity.y *= -1;
      if (p.position.x < -rHalf || p.position.x > rHalf) p.velocity.x *= -1;
      if (p.position.z < -rHalf || p.position.z > rHalf) p.velocity.z *= -1;

      pointPositions.setXYZ(i, p.position.x, p.position.y, p.position.z);

      // 3. Jeśli trwa generowanie, losujemy kolory w każdej klatce
      if (isGenerating) {
        tempColor.setHSL(Math.random(), 1.0, 0.5);
        pointColorsAttribute.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
      }

      for (let j = i + 1; j < currentParticleCount; j++) {
        const p2 = particlesData[j];
        if (p.position.distanceTo(p2.position) < minDistance) {
          linePositions[vertexPos++] = p.position.x;
          linePositions[vertexPos++] = p.position.y;
          linePositions[vertexPos++] = p.position.z;
          linePositions[vertexPos++] = p2.position.x;
          linePositions[vertexPos++] = p2.position.y;
          linePositions[vertexPos++] = p2.position.z;
        }
      }
    }

    linesRef.current.geometry.setDrawRange(0, vertexPos / 3);
    linesRef.current.geometry.attributes.position.needsUpdate = true;
    pointPositions.needsUpdate = true;
    if (isGenerating) {
      pointColorsAttribute.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={maxParticleCount}
            array={new Float32Array(maxParticleCount * 3)}
            itemSize={3}
          />
          {/* 4. Dodajemy atrybut koloru do geometrii */}
          <bufferAttribute
            attach="attributes-color"
            count={maxParticleCount}
            array={pointColors}
            itemSize={3}
          />
        </bufferGeometry>
        {/* 5. Mówimy materiałowi, żeby używał kolorów wierzchołków */}
        <pointsMaterial size={0.03} transparent opacity={0.8} vertexColors />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={baseParticleCount * baseParticleCount}
            array={new Float32Array(baseParticleCount * baseParticleCount * 3)}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={baseColor} transparent opacity={0.2} />
      </lineSegments>
    </group>
  );
};

export default ParticleNetwork;
