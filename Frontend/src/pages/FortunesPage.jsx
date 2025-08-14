// frontend/src/pages/FortunesPage.jsx
import React, { useState } from "react";

const FortunesPage = () => {
  // 1. Tworzymy stany do przechowywania wróżby i statusu ładowania
  const [fortune, setFortune] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 2. Funkcja, która zostanie wywołana po kliknięciu przycisku
  const handleGetFortune = async () => {
    console.log("Wysyłam prośbę o wróżbę...");
    setIsLoading(true); // Ustawiamy stan ładowania na "true"
    setFortune(""); // Czyścimy poprzednią wróżbę

    try {
      // 3. Używamy 'fetch', aby wysłać zapytanie POST do naszego backendu
      const response = await fetch("http://localhost:8080/generate-fortune", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Na razie nie wysyłamy żadnych dodatkowych danych, ale body jest wymagane
        body: JSON.stringify({}),
      });

      // Sprawdzamy, czy odpowiedź z serwera jest poprawna
      if (!response.ok) {
        throw new Error("Odpowiedź serwera nie jest poprawna");
      }

      // 4. Odbieramy dane (naszą wróżbę) i konwertujemy je z formatu JSON
      const data = await response.json();

      // Wyświetlamy wróżbę w konsoli - tak jak chciałeś!
      console.log("Otrzymano wróżbę:", data.fortune);

      // Zapisujemy wróżbę w stanie, aby móc ją później wyświetlić na stronie
      setFortune(data.fortune);
    } catch (error) {
      console.error("Wystąpił błąd:", error);
      setFortune("Nie udało się pobrać wróżby. Sprawdź konsolę serwera.");
    } finally {
      // 5. Niezależnie od wyniku, kończymy ładowanie
      setIsLoading(false);
    }
  };

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h1>Strona Wróżb</h1>
      <p>Kliknij przycisk, aby wygenerować wróżbę na dziś.</p>

      <button
        onClick={handleGetFortune}
        disabled={isLoading}
        style={{ background: "green", padding: "10px", marginTop: "10px" }}
      >
        {isLoading ? "Losowanie..." : "Losuj wróżbę"}
      </button>

      {/* To jest miejsce, gdzie w przyszłości wyświetlimy wróżbę */}
      {fortune && (
        <div
          style={{
            marginTop: "20px",
            border: "1px solid white",
            padding: "10px",
          }}
        >
          <p>{fortune}</p>
        </div>
      )}
    </div>
  );
};

export default FortunesPage;
