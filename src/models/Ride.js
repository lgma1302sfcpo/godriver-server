import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
    passengerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    origin: {
        latitude: Number,
        longitude: Number,
    },
    destination: {
        latitude: Number,
        longitude: Number,
    },
    status: {
        type: String,
        enum: ["requested", "accepted", "in_progress", "completed", "cancelled"],
        default: "requested",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// ✅ aqui está o ponto importante:
const Ride = mongoose.model("Ride", rideSchema);
export default Ride;
