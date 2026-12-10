import { Chip, List, ListItemButton, ListItemText, Paper, Typography } from '@mui/material'
import type { Conversation } from '../../realtime/types.ts'

interface ConversationListProps {
    conversations: Conversation[]
    selectedId: number | null
    onSelect: (userId: number) => void
}

function preview(conversation: Conversation): string {
    const text = conversation.messages.at(-1)?.text ?? ''
    return text.length > 40 ? `${text.slice(0, 40)}…` : text
}

export default function ConversationList({ conversations, selectedId, onSelect }: ConversationListProps) {
    if (conversations.length === 0) {
        return <Typography color="text.secondary">No conversations yet.</Typography>
    }

    return (
        <Paper variant="outlined">
            <List disablePadding>
                {conversations.map(conversation => (
                    <ListItemButton
                        key={conversation.user_id}
                        selected={conversation.user_id === selectedId}
                        onClick={() => onSelect(conversation.user_id)}>
                        <ListItemText primary={`User ${conversation.user_id}`} secondary={preview(conversation)} />
                        {conversation.escalated && <Chip label="Escalated" color="warning" size="small" />}
                    </ListItemButton>
                ))}
            </List>
        </Paper>
    )
}