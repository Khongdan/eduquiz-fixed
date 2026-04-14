require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

// Routes
app.use("/api/auth",     require("./routes/auth"));
app.use("/api/questions",require("./routes/questions"));
app.use("/api/exams",    require("./routes/exams"));
app.use("/api/attempts", require("./routes/attempts"));
app.use("/api/progress", require("./routes/progress"));

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch {
    res.status(500).json({ status: "error", db: "disconnected" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ EduQuiz server chạy tại http://localhost:${PORT}`);
  console.log(`   Database: ${process.env.DATABASE_URL?.replace(/:([^:@]+)@/, ":***@") ?? "chưa cấu hình"}`);
});
