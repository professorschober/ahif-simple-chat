export interface BroadcastTextMessage {
    type: "broadcast",
    text: string;
}

export interface SetNameMessage {
    type: "set-name",
    name: string
}

export interface ChatTextMessage {
    type: "message",
    to: string,
    text: string
}

export type ClientMessage = BroadcastTextMessage | SetNameMessage | ChatTextMessage;