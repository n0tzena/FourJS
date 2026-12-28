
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

const players = new Map();

function createDeck(deckData, ownerId) {
    const entries = deckData.entries.mainboard;
    const deck = [];

    for (const entry of entries) {
        for (let i = 0; i < entry.count; i++) {
            deck.push({
                id: randomUUID(),
                definitionId: entry.card_digest.id,
                imageUrl: entry.card_digest.image_uris.front,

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
            });
        }
    }

    // Embaralha o deck.
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    // Define a posição inicial das cartas.
    for (let i = 0; i < deck.length; i++) {
        deck[i].position.z = i * 0.02;
    }

    return deck;
}

io.on("connection", (socket) => {
    console.log("Jogador conectado:", socket.id);

    const gameState = [];

    for (const deck of players.values()) {
        gameState.push(...deck.values());
    }

    socket.emit("game:state", gameState);

    socket.on("deck:create", (entries) => {
        if (players.has(socket.id)) {
            socket.emit("deck:error", "Você já importou um deck.");
            return;
        }

        const deck = createDeck(entries, socket.id);

        players.set(socket.id, new Map(
            deck.map(card => [card.id, card])
        ));

        socket.emit("cards:created", deck);

        console.log(`Deck criado por ${socket.id}: ${deck.length} cartas`);
    });

    socket.on("disconnect", () => {
        console.log("Jogador desconectado:", socket.id);
    });
});

httpServer.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
