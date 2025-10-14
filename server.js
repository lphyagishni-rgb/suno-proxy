import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Проверка подключения
app.get("/", (req, res) => res.send("✅ Suno Proxy working"));

// ✅ Запуск генерации
app.post("/api/v1/generate", async (req, res) => {
  console.log("🔑 SUNO_API_KEY:", process.env.SUNO_API_KEY ? "✅ Loaded" : "❌ Missing");

  try {
    const r = await fetch("https://api.sunoapi.org/api/v1/generate", {
      method: "POST",
      headers: {
        "Authorization": process.env.SUNO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });

    const data = await r.text();
    res.status(r.status).send(data);
  } catch (e) {
    console.error("Ошибка при запросе:", e.message);
    res.status(500).json({ error: e.message });
  }
});

// ✅ Проверка статуса задачи
app.get("/api/record-info", async (req, res) => {
  try {
    const r = await fetch(
      `https://api.sunoapi.org/api/v1/generate/record-info?taskId=${req.query.taskId}`,
      { headers: { "Authorization": process.env.SUNO_API_KEY } }
    );
    const data = await r.text();
    res.status(r.status).send(data);
  } catch (e) {
    console.error("Ошибка при получении статуса:", e.message);
    res.status(500).json({ error: e.message });
  }
});

// ✅ Запуск
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("🌐 Proxy URL: https://suno-proxy-cckt.onrender.com");
});
