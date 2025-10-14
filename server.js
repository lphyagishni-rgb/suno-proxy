import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Маршрут для генерации
app.post("/api/v1/generate", async (req, res) => {
  try {
    const response = await fetch("https://api.sunoapi.org/api/v1/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + process.env.SUNO_API_KEY,
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.text(); // Suno иногда возвращает text
    res.status(response.status).send(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// 🔹 Маршрут для проверки статуса генерации
app.get("/api/record-info", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.sunoapi.org/api/v1/generate/record-info?taskId=${req.query.taskId}`,
      {
        headers: { "Authorization": "Bearer " + process.env.SUNO_API_KEY },
      }
    );
    const data = await response.text();
    res.status(response.status).send(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// 🔹 Проверка доступности
app.get("/", (req, res) => res.send("✅ Suno Proxy working"));
app.listen(3000, () => console.log("Server running on port 3000"));
