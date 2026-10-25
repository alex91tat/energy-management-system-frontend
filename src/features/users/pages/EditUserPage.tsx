import { Paper, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import type { RequestState } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { getUser, updateUser } from '../api.ts'
import UserForm from '../components/UserForm.tsx'
import type { User } from '../types.ts'
import { toFormValues, toProfile } from '../validation.ts'
import type { FormValues } from '../validation.ts'

export default function EditUserPage() {
    const { id = '' } = useParams()
    const navigate = useNavigate()
    const [state, setState] = useState<RequestState<User>>({ status: 'loading' })

    useEffect(() => {
        let ignore = false
        getUser(id)
            .then((data) => {
                if (!ignore) setState({ status: 'success', data })
            })
            .catch((error: Error) => {
                if (!ignore) setState({ status: 'error', message: error.message })
            })
        return () => {
            ignore = true
        }
    }, [id])

    async function handleSubmit(values: FormValues) {
        if (state.status !== 'success') return
        await updateUser(state.data.id, toProfile(values))
        navigate('/admin/users')
    }

    return (
        <>
            <Typography variant="h1" sx={{ mb: 3 }}>
                Edit user
            </Typography>
            {state.status === 'loading' && <LoadingIndicator />}
            {state.status === 'error' && <ErrorMessage>{state.message}</ErrorMessage>}
            {state.status === 'success' && (
                <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
                    <UserForm
                        mode="edit"
                        initialValues={toFormValues(state.data)}
                        submitLabel="Save changes"
                        onSubmit={handleSubmit}
                    />
                </Paper>
            )}
        </>
    )
}