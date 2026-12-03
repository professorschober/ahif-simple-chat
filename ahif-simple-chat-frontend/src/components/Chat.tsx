import React, {useState, useRef, useEffect, type FormEvent} from 'react';
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";

import type { ServerMessage } from "../types/servermessage";
import type {ClientMessage} from "../types/clientmessage.ts";
import {Button, Divider, TextField} from "@mui/material";

const Chat = () => {
    const [username, setUsername] = useState("Guest");
    const [messages, setMessages] = useState<ServerMessage[]>([]);
    const [text, setText] = useState("");
    const [recipient, setRecipient] = useState("");
    const [users, setUsers] = useState<string[]>([]);
    const [name, setName] = useState("");

    const wsRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:3002");
        wsRef.current = ws;

        ws.onopen = (e) => {
            console.log("WebSocket-Verbindung hergestellt!");
            console.log("Event: ", e);

            ws.send(JSON.stringify({ type: "set-name", name: "Karl"}));
        }

        ws.onmessage = (e) => {
            const msg = JSON.parse(e.data) as ServerMessage;

            switch(msg.type) {
                case "welcome":
                    setUsername(msg.cliendId);
                    //ws.send(JSON.stringify({ type: "set-name", name: msg.cliendId}));
                    break;
                case "get-users":
                    setUsers(msg.users);
                    break;
            }
            console.log("message:  ", msg);
            setMessages((prev) => [...prev, msg]);
        };
        return () => {
            console.log("Websocket geschlossen.");
            ws.onmessage = null;
            ws.close();
        }
    }, []);

    function send(message: ClientMessage) {
        wsRef.current!.send(JSON.stringify(message));
    }

    function sendMessage(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        send({ type: "message", to: recipient, text: text });
        setText("");
    }

    function sendBroadcast() {
        send({ type: "broadcast" , text: text });
        setText("");
    }

    function handleSetName(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        send({ type: "set-name", name: name });
        setUsername(name);
        setName("");
    }

    return (
        <>
            <Box component="section">
                <Typography variant="h5" component="h2">
                    Chat - {username}
                </Typography>

                <Typography variant="h6" component="h3">
                    Personen im Chat
                </Typography>
                <List>
                    {users.map((user) => (
                        <ListItem key={user}>
                            <ListItemText primary={user}></ListItemText>
                        </ListItem>
                    ))}
                </List>
            </Box>
            <Typography variant="h6" component="h3">
                Nachrichten
            </Typography>
            <List sx={{ maxHeight: 400, overflowY: "auto" }}>
                {messages.map((msg, i) => (
                    <ListItem key={i}>
                        <Typography component="div" variant="body2">
                            {msg.type === "welcome" && (
                                <>Willkommen: Deine Client-ID ist {msg.cliendId}</>
                            )}
                            {msg.type === "user-joined" && (
                                <>Beigetreten: {msg.name} ({msg.id})</>
                            )}
                            {msg.type === "leave" && (
                                <>Verlassen: {msg.name} ({msg.clientId})</>
                            )}
                            {msg.type === "message" && (
                                <>
                                    <strong>{msg.name} an {msg.to} (privat):</strong>
                                    {" "}{msg.text}
                                </>
                            )}
                            {msg.type === "broadcast" && (
                                <><strong>{msg.from} an alle: </strong> {msg.text}</>)
                            }
                        </Typography>
                    </ListItem>
                ))}
            </List>
            <Box component="form" onSubmit={sendMessage}>
                <TextField label="Nachricht" value={text}
                           onChange={(e) => setText(e.target.value)} />
                <TextField label="Empfängername" value={recipient}
                           onChange={(e) => setRecipient(e.target.value)} />
                <Button type="submit">Privat senden</Button>
                <Button type="button" onClick={sendBroadcast}>An alle senden</Button>
            </Box>
            <Divider />
            <Box component="form" onSubmit={handleSetName}>
                <Typography variant="h6" component="h2">
                    Name eingeben:
                </Typography>
                <TextField label="Neuer Name" value={name}
                           onChange={(e) => setName(e.target.value)}>
                </TextField>
                <Button type="submit" variant="outlined">Name setzen</Button>
            </Box>
        </>
);
};

export default Chat;