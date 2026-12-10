import type { Role } from '../auth/types.ts'

export type Sender = 'client' | 'bot' | 'ai' | 'admin'

export interface OverconsumptionNotification {
    type: 'notification',
    device_id: number,
    user_id: number,
    hour_start: string,
    total_kwh: number,
    max_consumption: number
}

export interface ChatMessage {
    type: 'chat',
    user_id: number,
    sender: Sender,
    text: string,
    timestamp: string
}

export interface ChatHistory {
    type: 'chat_history',
    user_id: number,
    messages: ChatMessage[]
}

export type ServerMessage =
    | { type: 'auth_ok', user_id: number, role: Role }
    | { type: 'error', error: string }
    | OverconsumptionNotification
    | ChatMessage
    | ChatHistory