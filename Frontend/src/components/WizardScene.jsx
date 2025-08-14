// frontend/src/components/WizardScene.jsx

import React from "react";
import { Canvas } from "@react-three/fiber";
import { Image } from "@react-three/drei";
import { useControls } from "leva";
import wizardImage from "../assets/wizard.png";
import { ParticleNetwork } from "./ParticleNetwork"; // <--- 1. Importujemy nasz nowy komponent

const WizardScene = ({ isGenerating }) => {
  return (
    <Canvas camera={{ position: [0, 0, 4] }}>
      {" "}
      {/* Lekko oddalamy kamerę */}
      <ambientLight intensity={Math.PI / 2} />
      <pointLight position={[10, 10, 10]} intensity={Math.PI} />
      {/* 2. Nasz nowy efekt jako tło */}
      <ParticleNetwork isSwirling={isGenerating} />
      <Image url={wizardImage} transparent />
    </Canvas>
  );
};

export default WizardScene;
