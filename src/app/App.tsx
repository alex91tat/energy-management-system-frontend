import { AppBar, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from '../features/auth/AuthContext.tsx'
import AppRoutes from './routes.tsx'
import NotificationSnackbar from '../features/realtime/components/NotificationSnackbar.tsx'
import { useRealtime } from '../features/realtime/RealtimeContext.tsx'

const navButtonStyle = { '&.active': { backgroundColor: 'rgba(255, 255, 255, 0.18)' } }

export default function App() {
    const { session, logout } = useAuth()
    const navigate = useNavigate()
    const { supportAdmin } = useRealtime()

    function handleLogout() {
        logout()
        navigate('/login', { replace: true })
    }

    return (
        <>
            <AppBar position="static">
                <Container maxWidth="md">
                    <Toolbar disableGutters sx={{ gap: 0.5 }}>
                        <Typography
                            component={Link}
                            to="/"
                            variant="h6"
                            noWrap
                            sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none', fontWeight: 600 }}>
                            Energy Management
                        </Typography>
                        {session?.role === 'ADMIN' && (
                            <>
                                <Button color="inherit" size="small" component={NavLink} to="/admin/users" sx={navButtonStyle}>
                                    Users
                                </Button>
                                <Button color="inherit" size="small" component={NavLink} to="/admin/devices" sx={navButtonStyle}>
                                    Devices
                                </Button>
                                {supportAdmin && (
                                    <Button color="inherit" size="small" component={NavLink} to="/admin/support" sx={navButtonStyle}>
                                        Support
                                    </Button>
                                )}
                            </>
                        )}
                        {session?.role === 'CLIENT' && (
                            <>
                                <Button color="inherit" size="small" component={NavLink} to="/my-devices" sx={navButtonStyle}>
                                    My devices
                                </Button>
                                <Button color="inherit" size="small" component={NavLink} to="/support" sx={navButtonStyle}>
                                    Support
                                </Button>
                            </>
                        )}
                        {session !== null && (
                            <>
                                <Typography variant="body2" sx={{ mx: 1, display: { xs: 'none', sm: 'block' } }}>
                                    {session.username}
                                </Typography>
                                <Button color="inherit" size="small" onClick={handleLogout}>
                                    Log out
                                </Button>
                            </>
                        )}
                    </Toolbar>
                </Container>
            </AppBar>
            <Container component="main" maxWidth="md" sx={{ py: { xs: 3, sm: 5 } }}>
                <AppRoutes />
            </Container>
            <NotificationSnackbar />
        </>
    )
}