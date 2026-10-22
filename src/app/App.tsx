import { AppBar, Container, Toolbar, Typography } from '@mui/material'

export default function App() {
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
                <Typography variant="h1">It works</Typography>
            </Container>
        </>
    )
}