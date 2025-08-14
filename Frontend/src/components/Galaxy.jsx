// frontend/src/components/Galaxy.jsx
import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Galaxy = ({ isSwirling }) => {
  const pointsRef = useRef();

  // Generujemy pozycje dla 5000 gwiazd tylko raz
  const positions = useMemo(() => {
    const vertices = [];
    for (let i = 0; i < 5000; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 10;
      vertices.push(x, y, z);
    }
    return new Float32Array(vertices);
  }, []);

  // useFrame to hook, który uruchamia się przy każdej klatce animacji
  useFrame((state, delta) => {
    if (isSwirling) {
      // Jeśli jest wir, obracamy całą galaktykę
      pointsRef.current.rotation.y += delta * 0.5;
      pointsRef.current.rotation.x += delta * 0.2;
    } else {
      // Jeśli nie ma wiru, powoli wracamy do pozycji początkowej
      pointsRef.current.rotation.y *= 0.95;
      pointsRef.current.rotation.x *= 0.95;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015} // Rozmiar piksela-gwiazdy
        color="white"
        transparent
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default Galaxy;
