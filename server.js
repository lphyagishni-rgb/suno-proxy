import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Проверка доступности
app.get("/", (req, res) => {
  res.send("✅ Suno Proxy working");
});

// ✅ Генерация трека
app.post("/api/v1/generate", async (req, res) => {
  try {
    console.log("🎵 POST /api/v1/generate вызван");
    const r = await fetch("https://api.sunoapi.org/api/v1/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.SUNO_API_KEY}`,
      },
      body: JSON.stringify(req.body),
    });

    const data = await r.text();
    res.status(r.status).send(data);
  } catch (e) {
    console.error("❌ Ошибка при генерации:", e.message);
    res.status(500).json({ error: e.message });
  }
});

// ✅ Проверка статуса задачи
app.get("/api/record-info", async (req, res) => {
  try {
    console.log("🛰 GET /api/record-info вызван");
    const taskId = req.query.taskId;
    const r = await fetch(
      `https://api.sunoapi.org/api/v1/generate/record-info?taskId=${taskId}`,
      {
        headers: { Authorization: `Bearer ${process.env.SUNO_API_KEY}` },
      }
    );
    const data = await r.text();
    res.status(r.status).send(data);
  } catch (e) {
    console.error("❌ Ошибка при получении статуса:", e.message);
    res.status(500).json({ error: e.message });
  }
});

// ✅ Листинг маршрутов для проверки
app._router.stack.forEach((r) => {
  if (r.route && r.route.path) {
    console.log("➡️ Route:", Object.keys(r.route.methods)[0].toUpperCase(), r.route.path);
  }
});

// 🚀 Запуск
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("🌐 Proxy URL: https://suno-proxy-cckt.onrender.com");
});

