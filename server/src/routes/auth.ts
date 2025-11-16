import { Router } from "express";
import { register, login } from "../controllers/authController";
import { authMiddleware, AuthRequest } from "../middleware/auth";
import { User } from "../models/User";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.get("/me", authMiddleware, async (req: AuthRequest, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: "Não autenticado." });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: "Utilizador não encontrado." });
    }

    return res.json({
      id: user._id,
      email: user.email,
      displayName: user.displayName,
    });
  } catch (error) {
    console.error("[AUTH] Erro no /me:", error);
    return res.status(500).json({ error: "Erro ao obter utilizador." });
  }
});

export default router;
