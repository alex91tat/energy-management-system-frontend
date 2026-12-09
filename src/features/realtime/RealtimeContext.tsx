import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { BASE_URL } from '../../shared/api/client.ts'
import { useAuth } from '../auth/AuthContext.tsx'
import type { OverconsumptionNotification, ServerMessage } from './types.ts'

interface RealtimeContextValue {
    notifications: OverconsumptionNotification[]
    dismissNotification: () => void
}

const RealtimeContext = createContext<RealtimeContextValue | null>(null)

function socketUrl(): string {
    const base = BASE_URL !== '' ? BASE_URL : window.location.origin
    return `${base.replace(/^http/, 'ws')}/ws`
}

export function RealtimeProvider({ children }: { children: ReactNode }) {
    const { session } = useAuth()
    const token = session?.token ?? null
    const [notifications, setNotifications] = useState<OverconsumptionNotification[]>([])

    useEffect(() => {
        if (token === null) return

        const socket = new WebSocket(socketUrl())
        socket.onopen = () => socket.send(JSON.stringify({ type: 'auth', token }))
        socket.onmessage = event => {
            const message = JSON.parse(String(event.data)) as ServerMessage
            if (message.type === 'notification') {
                setNotifications(previous => [...previous, message])
            }
        }

        return () => {
            socket.onopen = null
            socket.onmessage = null
            socket.close()
            setNotifications([])
        }
    }, [token])

    function dismissNotification() {
        setNotifications(previous => previous.slice(1))
    }

    return (
        <RealtimeContext.Provider value={{ notifications, dismissNotification }}>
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