import { Box, Button, CircularProgress, Paper, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import { useAuth } from '../AuthContext.tsx'
import { homePath } from '../session.ts'

export default function LoginPage() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (username === '' || password === '') {
            setError('Enter your username and password.')
            return
        }
        setError(null)
        setSubmitting(true)
        try {
            const session = await login({ username, password })
            navigate(homePath(session.role), { replace: true })
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
            setSubmitting(false)
        }
    }

    return (
        <Paper variant="outlined" sx={{ maxWidth: 400, mx: 'auto', p: { xs: 3, sm: 4 } }}>
            <Typography variant="h1" sx={{ mb: 3 }}>
                Log in
            </Typography>
            <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2.5}>
                    <TextField
                        id="username"
                        label="Username"
                        autoComplete="username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
                    <TextField
                        id="password"
                        label="Password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                    {error && <ErrorMessage>{error}</ErrorMessage>}
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={submitting}
                        startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : undefined}
                    >
                        {submitting ? 'Logging in…' : 'Log in'}
                    </Button>
                </Stack>
            </Box>
        </Paper>
    )
}