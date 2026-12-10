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

export interface Conversation {
    user_id: number,
    escalated: boolean,
    messages: ChatMessage[]
}

export type ServerMessage =
    | { type: 'auth_ok', user_id: number, role: Role, support_admin: boolean }
    | { type: 'error', error: string }
    | OverconsumptionNotification
    | ChatMessage
    | ({ type: 'chat_history' } & Conversation)
    | { type: 'conversations', conversations: Conversation[] }
    | { type: 'conversation_status', user_id: number, escalated: boolean }