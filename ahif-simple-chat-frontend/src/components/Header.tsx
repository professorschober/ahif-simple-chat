import React, {useEffect, useState} from 'react';
import axios from "axios";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const Header = () => {
    const [running, setRunning] = useState(false);

    useEffect(() => {
        async function checkHealth() {
            const response =
                await axios.get("http://localhost:3002/health")
            setRunning(response.data.ok);
        }
        checkHealth();
    }, []);

    return (
        <div>
            <Box component="header">
                <Typography variant="h4">
                    WebSocket-Chat
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Backend: { running ? "läuft" : "läuft nicht"}
                </Typography>
            </Box>
        </div>
    );
};

export default Header;