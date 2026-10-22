import { createTheme } from '@mui/material/styles'

export default createTheme({
    palette: {
        primary: { main: '#1f6f4a' },
        secondary: { main: '#9f8f57' },
        error: { main: '#a32a12' },
        text: { primary: '#1c2b24', secondary: '#5a6b62' },
        background: { default: '#f5f8f6', paper: '#ffffff' },
        divider: '#d6e0da',
    },
    shape: { borderRadius: 6 },
    typography: {
        fontFamily: '"Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif',
        h1: { fontSize: '1.75rem', fontWeight: 600, lineHeight: 1.25 },
        button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
        MuiAppBar: { defaultProps: { elevation: 0 } },
        MuiButton: { defaultProps: { disableElevation: true } },
        MuiTableCell: { styleOverrides: { head: { fontWeight: 600 } } },
        MuiTextField: { defaultProps: { fullWidth: true } },
    },
})