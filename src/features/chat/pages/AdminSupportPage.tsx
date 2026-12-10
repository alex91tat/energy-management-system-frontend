import { Box, Button, Typography } from '@mui/material'
import { useState } from 'react'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { useRealtime } from '../../realtime/RealtimeContext.tsx'
import type { Conversation } from '../../realtime/types.ts'
import ChatBox from '../components/ChatBox.tsx'
import ConversationList from '../components/ConversationList.tsx'

function lastTimestamp(conversation: Conversation): string {
    return conversation.messages.at(-1)?.timestamp ?? ''
}

function sortConversations(conversations: Conversation[]): Conversation[] {
    return [...conversations].sort((first, second) =>
        Number(second.escalated) - Number(first.escalated) || lastTimestamp(second).localeCompare(lastTimestamp(first)))
}

export default function AdminSupportPage() {
    const { connected, supportAdmin, conversations, sendAdminReply, endChat } = useRealtime()
    const [selectedId, setSelectedId] = useState<number | null>(null)
    const selected = selectedId === null ? undefined : conversations[selectedId]

    return (
        <>
            <Typography variant="h1" sx={{ mb: 3 }}>
                Support
            </Typography>
            {!connected && <LoadingIndicator />}
            {connected && !supportAdmin && (
                <Typography color="text.secondary">Only the support administrator can answer clients.</Typography>
            )}
            {connected && supportAdmin && (
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '240px 1fr' }, gap: 2, alignItems: 'start' }}>
                    <ConversationList
                        conversations={sortConversations(Object.values(conversations))}
                        selectedId={selectedId}
                        onSelect={setSelectedId}
                    />
                    {selected === undefined ? (
                        <Typography color="text.secondary">Select a conversation.</Typography>
                    ) : (
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                                <Typography variant="h6">User {selected.user_id}</Typography>
                                {selected.escalated && (
                                    <Button variant="outlined" color="warning" size="small" onClick={() => endChat(selected.user_id)}>
                                        End
                                    </Button>
                                )}
                            </Box>
                            <ChatBox
                                messages={selected.messages}
                                ownSender="admin"
                                disabled={!connected}
                                onSend={text => sendAdminReply(selected.user_id, text)}
                            />
                        </Box>
                    )}
                </Box>
            )}
        </>
    )
}