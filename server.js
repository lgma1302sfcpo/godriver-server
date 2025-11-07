import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./src/app.js";
import setupSocket from "./src/socket/index.js";

dotenv.config();

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" },
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB conectado!"))
    .catch((err) => console.error("Erro ao conectar ao MongoDB:", err));

// Inicializa os eventos de Socket.IO
setupSocket(io);

const PORT = process.env.PORT || 3333;
server.listen(PORT, () => console.log(`🚀 GoDriver Server rodando na porta ${PORT}`));
