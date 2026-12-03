import http from "http";
import app from "./app.js";
import { WebSocketServer, WebSocket} from "ws";
import type {BroadcastTextMessage, ServerMessage} from "./types/servermessage.js";
import type {ClientMessage} from "./types/clientmessage.js";

//import type { clientmessage } from "./types/clientmessage.js";
//import type { servermessage } from "./types/servermessage.js";

const server = http.createServer(app);

server.listen(3002, () =>
    { console.log("Server is running on http://localhost:3002/") });

const wss = new WebSocketServer({ server });

let nextId = 1;

const clients = new Map<WebSocket, { id: string, name: string }>();

function send(socket: WebSocket, message: ServerMessage) {
    socket.send(JSON.stringify(message));
}

function broadcast(message: ServerMessage) {
    clients.forEach((client, socket) => {
        socket.send(JSON.stringify(message));
    });
}

function sendUsers() {
    broadcast({ type: "get-users", users: [...clients.values()].map(
        (client) => client.id)})
}

wss.on("connection", (ws: WebSocket /*, req: Request */) => {
    const id = `client${nextId++}`;
    const client = { id, name: id };
    clients.set(ws, client);
    console.log("Client connected: " + client.id);
    send(ws, { type: "welcome", cliendId: id });
    broadcast({ type: "user-joined", id: client.id, name: client.name});
    sendUsers();

    ws.on("message", (data) => {
        const text = data.toString();
        console.log(`Von Client: ${text}`);
        const msg = JSON.parse(data.toString()) as ClientMessage;

        switch(msg.type) {
            case "set-name":
                client.name = msg.name;
                console.log(`Neuer Name gesetzt: ${client.name}`);
                break;
            case "broadcast":
                broadcast({type: "broadcast", from: client.id, text: msg.text } as BroadcastTextMessage);
                break;
            case "message":
                const reply: ServerMessage = {
                    type: "message",
                    from: client.id,
                    name: client.name,
                    to: msg.to,
                    text: msg.text
                };
                for (const [targetSocket, person] of clients) {
                    //console.log("targetSocket: ", targetSocket);
                    //console.log("person: ", person);
                    console.log("msg.to: ", msg.to);
                    //console.log("ws: ", ws);
                    const isRecipient = person.name === msg.to;
                    const isSender = targetSocket === ws;
                    console.log("isRecipient", isRecipient);
                    console.log("isSender", isSender);
                    if (isRecipient || isSender) {
                        console.log("reply", reply);
                        send(targetSocket, reply);
                    }
                }
                break;
        }
    })
    ws.on("close", () => {
        clients.delete(ws);
        broadcast({
            type: "leave",
            clientId: client.id,
            name: client.name
        });
        sendUsers();
    })
    // console.log("Client request: " + req.socket.remotePort);
})


