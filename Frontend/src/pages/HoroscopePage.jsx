// frontend/src/pages/HoroscopePage.jsx

import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";

import BackButton from "../components/BackButton";
import ParticleNetwork from "../components/ParticleNetwork";
import wizardImage from "../assets/wizard.png";

const HoroscopePage = () => {
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [horoscope, setHoroscope] = useState(
    "Wprowadź swoje dane, aby poznać swój los..."
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleGetHoroscope = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setHoroscope("");
    try {
      const response = await fetch("http://localhost:8080/generate-horoscope", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, birthDate }),
      });
      if (!response.ok) throw new Error(`Błąd HTTP: ${response.status}`);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunkText = decoder.decode(value);
        setHoroscope((prev) => prev + chunkText);
      }
    } catch (error) {
      console.error("Nie udało się połączyć z serwerem horoskopów:", error);
      setHoroscope("Błąd połączenia z gwiazdami.");
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = isLoading || !birthDate || !name;

  return (
    <div className="flex flex-row w-full h-full items-stretch">
      <div className="w-1/2 h-full relative flex justify-center items-center">
        <div className="absolute top-0 left-0 w-full h-full z-0">
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            {/* Przekazujemy tylko informację o ładowaniu */}
            <ParticleNetwork isGenerating={isLoading} />
          </Canvas>
        </div>
        <img
          src={wizardImage}
          alt="Astrolog"
          className="h-4/5 w-auto z-10 pointer-events-none"
        />
      </div>
      <div className="w-1/2 h-full text-white text-4xl p-8 flex flex-col items-center justify-center text-center">
        <h2 className="text-yellow-300 tracking-[5px] mb-8">HOROSKOP 2025</h2>
        <form
          onSubmit={handleGetHoroscope}
          className="flex flex-col items-center w-full max-w-md"
        >
          <label htmlFor="name" className="mb-2 tracking-[3px]">
            WPISZ IMIĘ:
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-black bg-[#ccc] border-4 border-white p-2 text-2xl w-full mb-6 text-center"
          />
          <label htmlFor="birthdate" className="mb-2 tracking-[3px]">
            WPISZ DATĘ URODZENIA:
          </label>
          <input
            type="text"
            id="birthdate"
            placeholder="RRRR-MM-DD"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="text-black bg-[#ccc] border-4 border-white p-2 text-2xl w-full text-center"
          />
          <button
            type="submit"
            disabled={isButtonDisabled}
            className="bg-[#fc0006] text-white text-4xl tracking-[5px] px-6 py-3 mt-8 mb-8 hover:bg-red-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? "GWIAZDY SZUMIĄ..." : "POKAŻ HOROSKOP"}
          </button>
        </form>
        <div className="w-full min-h-[12rem] p-4 border-2 border-dashed border-gray-500 overflow-y-auto">
          <p style={{ whiteSpace: "pre-wrap" }}>{horoscope}</p>
        </div>
        <BackButton />
      </div>
    </div>
  );
};

export default HoroscopePage;
