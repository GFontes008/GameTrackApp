// server/src/server.ts

import express from "express";
import cors from "cors";
import { connectToDatabase } from "./config/db";
import authRoutes from "./routes/auth";

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware base
app.use(cors());
app.use(express.json());

// Rotas
app.use("/api/auth", authRoutes);

// Rota simples para testar a API
app.get("/health", (_req, res) => {
  res.json({ status: "ok", message: "GameTrackApp API a funcionar" });
});
app.get("/", (_req, res) => {
  res.send("GameTrackApp API online");
});

// Função que arranca o servidor
async function startServer() {
  try {
    await connectToDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 GameTrackApp API a correr em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Erro ao arrancar o servidor:", error);
  }
}

startServer();
