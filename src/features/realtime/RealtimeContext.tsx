import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BASE_URL } from '../../shared/api/client.ts'
import { useAuth } from '../auth/AuthContext.tsx'
import type { ChatMessage, OverconsumptionNotification, ServerMessage } from './types.ts'

interface RealtimeContextValue {
    connected: boolean
    notifications: OverconsumptionNotification[]
    dismissNotification: () => void
    conversations: Record<number, ChatMessage[]>
    sendChat: (text: string) => void
}

const RealtimeContext = createContext<RealtimeContextValue | null>(null)

function socketUrl(): string {
    const base = BASE_URL !== '' ? BASE_URL : window.location.origin
    return `${base.replace(/^http/, 'ws')}/ws`
}

export function RealtimeProvider({ children }: { children: ReactNode }) {
    const { session } = useAuth()
    const token = session?.token ?? null
    const socketRef = useRef<WebSocket | null>(null)
    const [connected, setConnected] = useState(false)
    const [notifications, setNotifications] = useState<OverconsumptionNotification[]>([])
    const [conversations, setConversations] = useState<Record<number, ChatMessage[]>>({})

    useEffect(() => {
        if (token === null) return

        const socket = new WebSocket(socketUrl())
        socketRef.current = socket
        socket.onopen = () => socket.send(JSON.stringify({ type: 'auth', token }))
        socket.onclose = () => setConnected(false)
        socket.onmessage = event => {
            const message = JSON.parse(String(event.data)) as ServerMessage
            if (message.type === 'auth_ok') {
                setConnected(true)
            } else if (message.type === 'notification') {
                setNotifications(previous => [...previous, message])
            } else if (message.type === 'chat_history') {
                setConversations(previous => ({ ...previous, [message.user_id]: message.messages }))
            } else if (message.type === 'chat') {
                setConversations(previous => ({
                    ...previous,
                    [message.user_id]: [...(previous[message.user_id] ?? []), message],
                }))
            }
        }

        return () => {
            socket.onopen = null
            socket.onclose = null
            socket.onmessage = null
            socket.close()
            socketRef.current = null
            setConnected(false)
            setNotifications([])
            setConversations({})
        }
    }, [token])

    function dismissNotification() {
        setNotifications(previous => previous.slice(1))
    }

    function sendChat(text: string) {
        const socket = socketRef.current
        if (socket !== null && socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ type: 'chat', text }))
        }
    }

    return (
        <RealtimeContext.Provider value={{ connected, notifications, dismissNotification, conversations, sendChat }}>
            {children}
        </RealtimeContext.Provider>
    )
}

export function useRealtime(): RealtimeContextValue {
    const value = useContext(RealtimeContext)
    if (value === null) {
        throw new Error('useRealtime must be used inside RealtimeProvider')
    }
    return value
}