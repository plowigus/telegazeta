const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const cors = require("cors");

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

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

app.listen(port, () => {
  console.log(`Serwer wróżb nasłuchuje na porcie http://localhost:${port}`);
});
