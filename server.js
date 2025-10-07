import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Маршрут для генерации
app.post("/api/generate", async (req, res) => {
  try {
    const r = await fetch("https://api.sunoapi.org/api/v1/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + process.env.SUNO_API_KEY,
      },
      body: JSON.stringify(req.body),
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 🔹 Маршрут для проверки статуса
app.get("/api/record-info", async (req, res) => {
  try {
    const r = await fetch(
      `https://api.sunoapi.org/api/v1/generate/record-info?taskId=${req.query.taskId}`,
      {
        headers: { Authorization: "Bearer " + process.env.SUNO_API_KEY },
      }
    );
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/", (req, res) => res.send("✅ Suno Proxy working"));
app.listen(3000, () => console.log("Server running on port 3000"));
