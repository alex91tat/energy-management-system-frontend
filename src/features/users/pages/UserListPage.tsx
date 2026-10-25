import { Button, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { RequestState } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { useAuth } from '../../auth/AuthContext.tsx'
import { deleteUser, listUsers } from '../api.ts'
import UserTable from '../components/UserTable.tsx'
import type { User } from '../types.ts'

export default function UserListPage() {
    const { session } = useAuth()
    const [state, setState] = useState<RequestState<User[]>>({ status: 'loading' })
    const [deleteError, setDeleteError] = useState<string | null>(null)
    const [deletingId, setDeletingId] = useState<number | null>(null)

    useEffect(() => {
        let ignore = false
        listUsers()
            .then((data) => {
                if (!ignore) setState({ status: 'success', data })
            })
            .catch((error: Error) => {
                if (!ignore) setState({ status: 'error', message: error.message })
            })
        return () => {
            ignore = true
        }
    }, [])

    async function handleDelete(user: User) {
        if (!window.confirm(`Delete user "${user.username}"?`)) return
        setDeleteError(null)
        setDeletingId(user.id)
        try {
            await deleteUser(user.id)
            setState((current) =>
                current.status === 'success'
                    ? { status: 'success', data: current.data.filter((other) => other.id !== user.id) }
                    : current,
            )
        } catch (error) {
            setDeleteError(error instanceof Error ? error.message : 'An unexpected error occurred.')
        } finally {
            setDeletingId(null)
        }
    }

    return (
        <>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h1">Users</Typography>
                <Button variant="contained" component={Link} to="/admin/users/new">
                    New user
                </Button>
            </Stack>
            {deleteError && <ErrorMessage>{deleteError}</ErrorMessage>}
            {state.status === 'loading' && <LoadingIndicator />}
            {state.status === 'error' && <ErrorMessage>{state.message}</ErrorMessage>}
            {state.status === 'success' && (
                <UserTable
                    users={state.data}
                    currentUserId={session?.userId ?? ''}
                    deletingId={deletingId}
                    onDelete={handleDelete}
                />
            )}
        </>
    )
}