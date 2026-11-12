import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import { Link } from 'react-router'
import type { Device } from '../types.ts'

interface MyDeviceTableProps {
    devices: Device[]
}

export default function MyDeviceTable({ devices }: MyDeviceTableProps) {
    return (
        <Paper variant="outlined">
            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Max consumption</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {devices.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5}>No devices are assigned to you yet.</TableCell>
                            </TableRow>
                        )}
                        {devices.map((device) => (
                            <TableRow key={device.id}>
                                <TableCell>{device.name}</TableCell>
                                <TableCell>{device.max_consumption}</TableCell>
                                <TableCell>{device.description ?? '—'}</TableCell>
                                <TableCell>{device.location ?? '—'}</TableCell>
                                <TableCell align="right">
                                    <Button
                                        size="small"
                                        component={Link}
                                        to={`/my-devices/${device.id}/consumption`}
                                        state={{ deviceName: device.name }}
                                    >
                                        Consumption
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    )
}