// frontend/src/pages/FortunesPage.jsx

import React, { useState } from "react";
import BackButton from "../components/BackButton"; // <-- 1. Importujemy nasz nowy komponent

const FortunesPage = () => {
  const [fortune, setFortune] = useState(
    "Kliknij przycisk, aby odkryć swoją przyszłość..."
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleGetFortune = async () => {
    // ... (cała logika pobierania wróżby pozostaje bez zmian)
    setIsLoading(true);
    setFortune("");

    try {
      const response = await fetch("http://localhost:8080/generate-fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      if (!response.ok) throw new Error(`Błąd HTTP: ${response.status}`);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunkText = decoder.decode(value);
        setFortune((prevFortune) => prevFortune + chunkText);
      }
    } catch (error) {
      console.error("Nie udało się połączyć z serwerem wróżb:", error);
      setFortune("Błąd połączenia z wyrocznią. Spróbuj ponownie później.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="text-white text-4xl p-8 flex flex-col items-center text-center">
      <h2 className="text-yellow-300 tracking-[5px] mb-8">TWOJA WRÓŻBA</h2>

      <button
        onClick={handleGetFortune}
        disabled={isLoading}
        className="bg-[#fc0006] text-white text-4xl tracking-[5px] px-6 py-3 mb-8 hover:bg-red-700 disabled:bg-gray-500"
      >
        {isLoading ? "WYROCZNIA MYŚLI..." : "POKAŻ WRÓŻBĘ"}
      </button>

      <div className="w-full h-48 p-4 border-2 border-dashed border-gray-500">
        <p style={{ whiteSpace: "pre-wrap" }}>{fortune}</p>
      </div>

      {/* 2. Dodajemy przycisk powrotu na dole strony */}
      <BackButton />
    </div>
  );
};

export default FortunesPage;
