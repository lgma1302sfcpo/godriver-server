import express from "express";
import Ride from "../models/Ride.js";

const router = express.Router();

// Buscar todas as corridas (para histórico ou debug)
router.get("/", async (req, res) => {
    const rides = await Ride.find().populate("passengerId driverId");
    res.json(rides);
});

export default router;
