
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { randomUUID } from "node:crypto";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://127.0.0.1:5173"
        ],
        methods: ["GET", "POST"]
    }
});

// Estado temporário da partida.
// A chave é o ID da carta.
const cards = new Map();

function createDeck(entries, ownerId) {
    const deck = [];

    for (const entry of entries) {
        for (let i = 0; i < entry.count; i++) {
            const card = {
                id: randomUUID(),

                definitionId: entry.definitionId,
                imageUrl: entry.imageUrl,

                ownerId: ownerId,
                controllerId: ownerId,

                zone: "library",
                tapped: false,
                flipped: false,

                position: {
                    x: 0,
                    y: 0,
                    z: 0
                }
            };

            deck.push(card);
        }
    }

    // Embaralhamento feito pelo servidor.
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    // Posição inicial de cada carta.
    for (let i = 0; i < deck.length; i++) {
        deck[i].position.z = i * 0.02;
    }

    return deck;
}

io.on("connection", (socket) => {
    console.log("Jogador conectado:", socket.id);

    // Envia o estado atual para quem acabou de entrar.
    socket.emit("game:state", Array.from(cards.values()));

    socket.on("deck:create", (entries) => {
        // Por enquanto, permitimos apenas um deck global.
        if (cards.size > 0) {
            socket.emit("deck:error", "O deck já foi criado.");
            return;
        }

        const deck = createDeck(entries, socket.id);

        for (const card of deck) {
            cards.set(card.id, card);
        }

        // Todos os clientes recebem as cartas criadas.
        io.emit("cards:created", deck);

        console.log("Deck criado:", deck.length, "cartas");
    });

    socket.on("disconnect", () => {
        console.log("Jogador desconectado:", socket.id);
    });
});

httpServer.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
