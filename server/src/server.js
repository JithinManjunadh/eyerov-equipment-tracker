const express = require('express');
const authRoutes = require("./routes/authRoutes");
const jwt = require("jsonwebtoken");

const http = require("http");
const { Server } = require("socket.io");

const cors = require('cors');
require("dotenv").config();

const connectDB = require("./config/db");

const equipmentRoutes = require("./routes/equipmentRoutes");


const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/equipment", equipmentRoutes);


async function startServer(){
    await connectDB();

    const server = http.createServer(app);

    const io = new Server(server, {
        cors:{
            origin: "http://localhost:5173"
        }
    });
    
    app.set("io", io);

    io.use((socket, next) => {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error("Authentication required"));
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            socket.user = decoded;

            next();
        } catch (error) {
            next(new Error("Invalid or expired token"));
        }
    });

    io.on("connection",(socket)=>{
        console.log("A client connected:", socket.id);

        socket.on("disconnect",()=>{
            console.log("A client disconnected:", socket.id);
        });
    });

    server.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();


