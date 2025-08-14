// frontend/src/pages/HoroscopePage.jsx
import React, { useState } from "react";
import BackButton from "../components/BackButton";

const HoroscopePage = () => {
  // 1. Dodajemy nowy stan do przechowywania imienia
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [horoscope, setHoroscope] = useState(
    "Wprowadź swoje dane, aby poznać swój los..."
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleGetHoroscope = async (e) => {
    e.preventDefault();
    console.log(`Będziemy prosić o horoskop dla ${name}, ur. ${birthDate}`);
    setIsLoading(true);
    setHoroscope("");

    try {
      // 3. Wysyłamy teraz imię i datę urodzenia do naszego serwera
      const response = await fetch("http://localhost:8080/generate-horoscope", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, birthDate }), // Wysyłamy oba stany
      });

      if (!response.ok) throw new Error(`Błąd HTTP: ${response.status}`);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunkText = decoder.decode(value);
        setHoroscope((prevHoroscope) => prevHoroscope + chunkText);
      }
    } catch (error) {
      console.error("Nie udało się połączyć z serwerem horoskopów:", error);
      setHoroscope("Błąd połączenia z gwiazdami. Spróbuj ponownie później.");
    } finally {
      setIsLoading(false);
    }
  };

  // 4. Logika decydująca, czy przycisk ma być aktywny
  const isButtonDisabled = isLoading || !birthDate || !name;

  return (
    <div className="text-white text-4xl p-8 flex flex-col items-center text-center">
      <h2 className="text-yellow-300 tracking-[5px] mb-8">HOROSKOP 2025</h2>

      <form
        onSubmit={handleGetHoroscope}
        className="flex flex-col items-center w-full max-w-md"
      >
        {/* 2. Dodajemy pole na imię */}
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
        {/* Zmieniamy typ na "text" i dodajemy placeholder */}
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
          disabled={isButtonDisabled} // Przycisk jest wyłączony, jeśli brakuje danych
          className="bg-[#fc0006] text-white text-4xl tracking-[5px] px-6 py-3 mt-8 mb-8 hover:bg-red-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {isLoading ? "GWIAZDY SZUMIĄ..." : "POKAŻ HOROSKOP"}
        </button>
      </form>

      <div className="w-full h-48 p-4 border-2 border-dashed border-gray-500">
        <p style={{ whiteSpace: "pre-wrap" }}>{horoscope}</p>
      </div>

      <BackButton />
    </div>
  );
};

export default HoroscopePage;
