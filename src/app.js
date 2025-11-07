import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "../src/routes/authRoutes.js";
import rideRoutes from "../src/routes/rides.js"; // ✅ nome igual ao app.use

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/rides", rideRoutes); // ✅ nomes combinando

app.get("/", (req, res) => {
    res.send("🚗 GoDriver API funcionando!");
});

export default app;
