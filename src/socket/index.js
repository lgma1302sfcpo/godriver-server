import Ride from "../models/Ride.js";

export default function setupSocket(io) {
    const drivers = new Map(); // { socket.id => userId }

    io.on("connection", (socket) => {
        console.log("🟢 Novo usuário conectado:", socket.id);

        // Recebe a identificação do usuário
        socket.on("identify", (userId) => {
            socket.userId = userId;
            console.log(`📡 Usuário identificado: ${userId}`);
        });

        // Quando um motorista se conecta
        socket.on("driver_online", (userId) => {
            drivers.set(socket.id, { userId, socket });
            console.log(`🚗 Motorista online: ${userId}`);
        });

        // Passageiro pede uma corrida
        socket.on("ride_request", async (data) => {
            const { passengerId, origin, destination } = data;
            console.log("🚕 Corrida solicitada:", passengerId);

            const newRide = await Ride.create({
                passengerId,
                origin,
                destination,
                status: "requested",
            });

            // Notifica todos os motoristas
            for (const { socket: driverSocket } of drivers.values()) {
                driverSocket.emit("ride_request", newRide);
            }
        });

        // Motorista aceita a corrida
        socket.on("ride_accept", async (data) => {
            const { rideId, driverId } = data;
            console.log(`✅ Corrida ${rideId} aceita pelo motorista ${driverId}`);

            const ride = await Ride.findByIdAndUpdate(
                rideId,
                { driverId, status: "accepted" },
                { new: true }
            );

            io.emit("ride_accepted", ride); // notifica todos (ou apenas passageiro depois)
        });

        socket.on("disconnect", () => {
            console.log("🔴 Usuário desconectado:", socket.id);
            drivers.delete(socket.id);
        });
    });
}
