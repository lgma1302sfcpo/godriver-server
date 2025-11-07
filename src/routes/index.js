import express from "express";
const router = express.Router();

// Exemplo de rota simples
router.get("/ping", (req, res) => {
    res.json({ message: "pong" });
});

export default router;
