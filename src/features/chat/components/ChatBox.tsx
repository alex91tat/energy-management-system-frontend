import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { ChatMessage, Sender } from '../../realtime/types.ts'

const MAX_LENGTH = 1000

const senderLabels: Record<Sender, string> = {
    client: 'Client',
    bot: 'Assistant',
    ai: 'AI assistant',
    admin: 'Admin',
}

interface ChatBoxProps {
    messages: ChatMessage[]
    ownSender: Sender
    disabled: boolean
    onSend: (text: string) => void
}

function formatTime(timestamp: string): string {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function ChatBox({ messages, ownSender, disabled, onSend }: ChatBoxProps) {
    const [text, setText] = useState('')
    const endRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const trimmed = text.trim()
        if (trimmed === '' || disabled) return
        onSend(trimmed)
        setText('')
    }

    return (
        <Paper variant="outlined">
            <Stack spacing={1.5} sx={{ height: 420, overflowY: 'auto', p: 2 }}>
                {messages.length === 0 && (
                    <Typography color="text.secondary">
                        Ask a question about your devices, consumption or account.
                    </Typography>
                )}
                {messages.map((message, index) => {
                    const own = message.sender === ownSender
                    return (
                        <Box key={`${message.timestamp}-${index}`} sx={{ alignSelf: own ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
                            <Typography variant="caption" color="text.secondary">
                                {own ? 'You' : senderLabels[message.sender]} · {formatTime(message.timestamp)}
                            </Typography>
                            <Paper
                                elevation={0}
                                sx={{
                                    px: 1.5,
                                    py: 1,
                                    bgcolor: own ? 'primary.main' : 'grey.100',
                                    color: own ? 'primary.contrastText' : 'text.primary',
                                }}>
                                <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                                    {message.text}
                                </Typography>
                            </Paper>
                        </Box>
                    )
                })}
                <div ref={endRef} />
            </Stack>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, p: 2, borderTop: 1, borderColor: 'divider' }}>
                <TextField
                    size="small"
                    fullWidth
                    placeholder="Type a message"
                    value={text}
                    disabled={disabled}
                    onChange={(event) => setText(event.target.value)}
                    slotProps={{ htmlInput: { maxLength: MAX_LENGTH } }}
                />
                <Button type="submit" variant="contained" disabled={disabled || text.trim() === ''}>
                    Send
                </Button>
            </Box>
        </Paper>
    )
}