import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BASE_URL } from '../../shared/api/client.ts'
import { useAuth } from '../auth/AuthContext.tsx'
import type { Conversation, OverconsumptionNotification, ServerMessage } from './types.ts'

interface RealtimeContextValue {
    connected: boolean
    supportAdmin: boolean
    notifications: OverconsumptionNotification[]
    dismissNotification: () => void
    conversations: Record<number, Conversation>
    sendChat: (text: string) => void
    sendAdminReply: (userId: number, text: string) => void
    endChat: (userId: number) => void
}

const RealtimeContext = createContext<RealtimeContextValue | null>(null)

const RECONNECT_DELAY_MS = 3000
const POLICY_VIOLATION = 1008

function socketUrl(): string {
    const base = BASE_URL !== '' ? BASE_URL : window.location.origin
    return `${base.replace(/^http/, 'ws')}/ws`
}

function emptyConversation(userId: number): Conversation {
    return { user_id: userId, escalated: false, messages: [] }
}

export function RealtimeProvider({ children }: { children: ReactNode }) {
    const { session } = useAuth()
    const token = session?.token ?? null
    const socketRef = useRef<WebSocket | null>(null)
    const [connected, setConnected] = useState(false)
    const [supportAdmin, setSupportAdmin] = useState(false)
    const [notifications, setNotifications] = useState<OverconsumptionNotification[]>([])
    const [conversations, setConversations] = useState<Record<number, Conversation>>({})

    useEffect(() => {
        if (token === null) return

        let stopped = false
        let retryTimer: number | undefined

        function connect() {
            const socket = new WebSocket(socketUrl())
            socketRef.current = socket
            socket.onopen = () => socket.send(JSON.stringify({ type: 'auth', token }))
            socket.onclose = event => {
                setConnected(false)
                if (!stopped && event.code !== POLICY_VIOLATION) {
                    retryTimer = window.setTimeout(connect, RECONNECT_DELAY_MS)
                }
            }
            socket.onmessage = event => {
                const message = JSON.parse(String(event.data)) as ServerMessage
                switch (message.type) {
                    case 'auth_ok':
                        setConnected(true)
                        setSupportAdmin(message.support_admin)
                        break
                    case 'notification':
                        setNotifications(previous => [...previous, message])
                        break
                    case 'chat_history':
                        setConversations(previous => ({
                            ...previous,
                            [message.user_id]: { user_id: message.user_id, escalated: message.escalated, messages: message.messages },
                        }))
                        break
                    case 'conversations':
                        setConversations(Object.fromEntries(message.conversations.map(conversation => [conversation.user_id, conversation])))
                        break
                    case 'conversation_status':
                        setConversations(previous => ({
                            ...previous,
                            [message.user_id]: { ...(previous[message.user_id] ?? emptyConversation(message.user_id)), escalated: message.escalated },
                        }))
                        break
                    case 'chat':
                        setConversations(previous => {
                            const current = previous[message.user_id] ?? emptyConversation(message.user_id)
                            return { ...previous, [message.user_id]: { ...current, messages: [...current.messages, message] } }
                        })
                        break
                }
            }
        }

        connect()

        return () => {
            stopped = true
            window.clearTimeout(retryTimer)
            const socket = socketRef.current
            if (socket !== null) {
                socket.onopen = null
                socket.onclose = null
                socket.onmessage = null
                socket.close()
            }
            socketRef.current = null
            setConnected(false)
            setSupportAdmin(false)
            setNotifications([])
            setConversations({})
        }
    }, [token])

    function send(message: object) {
        const socket = socketRef.current
        if (socket !== null && socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify(message))
        }
    }

    function dismissNotification() {
        setNotifications(previous => previous.slice(1))
    }

    function sendChat(text: string) {
        send({ type: 'chat', text })
    }

    function sendAdminReply(userId: number, text: string) {
        send({ type: 'admin_reply', user_id: userId, text })
    }

    function endChat(userId: number) {
        send({ type: 'end_chat', user_id: userId })
    }

    return (
        <RealtimeContext.Provider
            value={{ connected, supportAdmin, notifications, dismissNotification, conversations, sendChat, sendAdminReply, endChat }}>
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