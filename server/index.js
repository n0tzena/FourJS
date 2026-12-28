import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log("Jogador conectado:", socket.id);

    socket.on("disconnect", () => {
        console.log("Jogador desconectado:", socket.id);
    });
});

httpServer.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});