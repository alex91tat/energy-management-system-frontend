import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import { Link } from 'react-router'
import type { User } from '../types.ts'

interface UserTableProps {
    users: User[]
    currentUserId: string
    deletingId: number | null
    onDelete: (user: User) => void
}

export default function UserTable({ users, currentUserId, deletingId, onDelete }: UserTableProps) {
    return (
        <Paper variant="outlined">
            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Username</TableCell>
                            <TableCell>Full name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Role</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5}>No users yet.</TableCell>
                            </TableRow>
                        )}
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.username}</TableCell>
                                <TableCell>{user.full_name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.role}</TableCell>
                                <TableCell align="right">
                                    <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                                        <Button size="small" component={Link} to={`/admin/users/${user.id}`}>
                                            Edit
                                        </Button>
                                        <Button
                                            size="small"
                                            color="error"
                                            disabled={String(user.id) === currentUserId || deletingId === user.id}
                                            onClick={() => onDelete(user)}
                                        >
                                            Delete
                                        </Button>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    )
}