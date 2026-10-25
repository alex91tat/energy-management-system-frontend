import { Paper, Typography } from '@mui/material'
import { useNavigate } from 'react-router'
import { createUser } from '../api.ts'
import UserForm from '../components/UserForm.tsx'
import { toNewUser } from '../validation.ts'
import type { FormValues } from '../validation.ts'

export default function NewUserPage() {
    const navigate = useNavigate()

    async function handleSubmit(values: FormValues) {
        await createUser(toNewUser(values))
        navigate('/admin/users')
    }

    return (
        <>
            <Typography variant="h1" sx={{ mb: 3 }}>
                New user
            </Typography>
            <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
                <UserForm mode="create" submitLabel="Create user" onSubmit={handleSubmit} />
            </Paper>
        </>
    )
}