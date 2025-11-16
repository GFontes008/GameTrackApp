import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/gametrackapp";

/**
 * Liga-se ao MongoDB usando Mongoose.
 */
export async function connectToDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("[MongoDB] Ligado com sucesso.");
  } catch (error) {
    console.error("[MongoDB] Erro na ligação:", error);
    process.exit(1);
  }
}
