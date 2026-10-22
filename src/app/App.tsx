import { AppBar, Button, Container, Toolbar, Typography } from '@mui/material'
import LoginPage from '../features/auth/pages/LoginPage.tsx'
import { useAuth } from '../features/auth/AuthContext.tsx'

export default function App() {
    const { session, logout } = useAuth()

    return (
        <>
            <AppBar position="static">
                <Container maxWidth="md">
                    <Toolbar disableGutters>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Energy Management
                        </Typography>
                    </Toolbar>
                </Container>
            </AppBar>
            <Container component="main" maxWidth="md" sx={{ py: { xs: 3, sm: 5 } }}>
                {session === null ? (
                    <LoginPage />
                ) : (
                    <>
                        <Typography sx={{ mb: 2 }}>
                            Logged in as {session.username} ({session.role}), id {session.userId}
                        </Typography>
                        <Button variant="outlined" onClick={logout}>
                            Log out
                        </Button>
                    </>
                )}
            </Container>
        </>
    )
}