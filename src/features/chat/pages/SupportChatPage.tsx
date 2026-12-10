import { Typography } from '@mui/material'
import { useAuth } from '../../auth/AuthContext.tsx'
import { useRealtime } from '../../realtime/RealtimeContext.tsx'
import ChatBox from '../components/ChatBox.tsx'

export default function SupportChatPage() {
    const { session } = useAuth()
    const { connected, conversations, sendChat } = useRealtime()
    const messages = conversations[Number(session?.userId)] ?? []

    return (
        <>
            <Typography variant="h1" sx={{ mb: 3 }}>
                Support
            </Typography>
            <ChatBox messages={messages} ownSender="client" disabled={!connected} onSend={sendChat} />
        </>
    )
}