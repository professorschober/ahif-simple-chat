import React, {useState, useRef, useEffect} from 'react';
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";

import type { ServerMessage } from "../types/servermessage";

const Chat = () => {
    const [username, setUsername] = useState("Guest");
    const [messages, setMessages] = useState<ServerMessage[]>([]);
    const [text, setText] = useState("");
    const [users, setUsers] = useState<string[]>([]);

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
                    break;
                case "get-users":
                    setUsers(msg.users);
                    break;
            }
        }
    }, []);

    return (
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
    );
};

export default Chat;