import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import { Link } from 'react-router'
import type { Device } from '../types.ts'

interface DeviceTableProps {
    devices: Device[]
    deletingId: number | null
    onDelete: (device: Device) => void
}

export default function DeviceTable({ devices, deletingId, onDelete }: DeviceTableProps) {
    return (
        <Paper variant="outlined">
            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Max consumption</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Owner</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {devices.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5}>No devices yet.</TableCell>
                            </TableRow>
                        )}
                        {devices.map((device) => (
                            <TableRow key={device.id}>
                                <TableCell>{device.name}</TableCell>
                                <TableCell>{device.max_consumption}</TableCell>
                                <TableCell>{device.location ?? '—'}</TableCell>
                                <TableCell>
                                    {device.username ?? (
                                        <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
                                            Unassigned
                                        </Typography>
                                    )}
                                </TableCell>
                                <TableCell align="right">
                                    <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                                        <Button size="small" component={Link} to={`/admin/devices/${device.id}/consumption`}
                                            state={{ deviceName: device.name }}>
                                            Consumption
                                        </Button>
                                        <Button size="small" component={Link} to={`/admin/devices/${device.id}`}>
                                            Edit
                                        </Button>
                                        <Button
                                            size="small"
                                            color="error"
                                            disabled={deletingId === device.id}
                                            onClick={() => onDelete(device)}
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