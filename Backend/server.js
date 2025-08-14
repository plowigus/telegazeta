// backend/server.js
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  console.error("BŁĄD: Nie znaleziono klucza GEMINI_API_KEY.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- Endpoint od wróżb (bez zmian) ---
app.post("/generate-fortune", async (req, res) => {
  try {
    console.log("Otrzymano zapytanie o wróżbe");

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
            Jesteś tajemniczą wyrocznią z cyfrowego świata telegazety. 
            Twoim zadaniem jest wygenerowanie krótkiej, enigmatycznej i nieco poetyckiej wróżby na dzisiaj.
            Wróżba powinna składać się z maksymalnie 2-3 zdań.
            Odpowiedz w języku polskim.
        `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const fortuneText = response.text();

    console.log("Wygenerowana wróżba:", fortuneText);

    res.json({ fortune: fortuneText });
  } catch (error) {
    console.error(`Błąd podczas generowania wróżby ${error}`);
    es.status(500).json({ error: "Coś poszło nie tak z kryształową kulą..." });
  }
});

// --- NOWY ENDPOINT DLA HOROSKOPU ---
app.post("/generate-horoscope", async (req, res) => {
  try {
    // 1. Odbieramy imię i datę z frontendu
    const { name, birthDate } = req.body;
    console.log(
      `Otrzymano zapytanie o horoskop dla: ${name}, data ur.: ${birthDate}`
    );

    if (!name || !birthDate) {
      return res.status(400).send("Imię i data urodzenia są wymagane.");
    }

    // 2. Funkcja pomocnicza do ustalenia znaku zodiaku
    const getZodiacSign = (dateString) => {
      const date = new Date(dateString);
      const day = date.getDate();
      const month = date.getMonth() + 1;

      if ((month == 1 && day >= 20) || (month == 2 && day <= 18))
        return "Wodnik";
      if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Ryby";
      if ((month == 3 && day >= 21) || (month == 4 && day <= 19))
        return "Baran";
      if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Byk";
      if ((month == 5 && day >= 21) || (month == 6 && day <= 20))
        return "Bliźnięta";
      if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Rak";
      if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Lew";
      if ((month == 8 && day >= 23) || (month == 9 && day <= 22))
        return "Panna";
      if ((month == 9 && day >= 23) || (month == 10 && day <= 22))
        return "Waga";
      if ((month == 10 && day >= 23) || (month == 11 && day <= 21))
        return "Skorpion";
      if ((month == 11 && day >= 22) || (month == 12 && day <= 21))
        return "Strzelec";
      if ((month == 12 && day >= 22) || (month == 1 && day <= 19))
        return "Koziorożec";
    };

    const zodiacSign = getZodiacSign(birthDate);
    console.log(`Ustalony znak zodiaku: ${zodiacSign}`);

    // 3. Tworzymy dynamiczny prompt dla AI
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      Jesteś astrologiem z Telegazety. Masz specyficzne, nieco złośliwe poczucie humoru.
      Twoim zadaniem jest stworzenie krótkiego, żartobliwego horoskopu na dziś dla użytkownika.
      Użytkownik ma na imię ${name} i jest spod znaku ${zodiacSign}.
      Nawiąż w horoskopie do jego imienia i znaku zodiaku.
      Horoskop powinien być utrzymany w retro klimacie i mieć 2-4 zdania. Odpowiedz po polsku.
    `;

    // 4. Streamujemy odpowiedź z powrotem (tak jak przy wróżbach)
    const result = await model.generateContentStream(prompt);

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");

    for await (const chunk of result.stream) {
      res.write(chunk.text());
    }
    res.end();
  } catch (error) {
    console.error("Błąd podczas generowania horoskopu:", error);
    res.status(500).send("Błąd połączenia z gwiazdami.");
  }
});

app.listen(port, () => {
  console.log(`Serwer nasłuchuje na porcie http://localhost:${port}`);
});
