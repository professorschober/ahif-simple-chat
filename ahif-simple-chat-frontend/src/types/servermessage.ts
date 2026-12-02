export type WelcomeMessage = { type: "welcome", cliendId: string };

export type UserJoinedMessage = { type: "user-joined", id: string, name: string };

export type GetusersMessage = { type: "get-users", users: string[] };

export type BroadcastTextMessage = { type: "broadcast", from: string, text: string }

export type ChatTextMessage = { type: "message", from: string, name?: string,
    to: string, text: string }

export type LeaveMessage = { type: "leave", clientId: string, name: string }

export type ServerMessage = WelcomeMessage | UserJoinedMessage | GetusersMessage |
    BroadcastTextMessage | ChatTextMessage | LeaveMessage;