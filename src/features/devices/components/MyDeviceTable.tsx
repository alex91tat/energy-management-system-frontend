import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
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
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {devices.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4}>No devices are assigned to you yet.</TableCell>
                            </TableRow>
                        )}
                        {devices.map((device) => (
                            <TableRow key={device.id}>
                                <TableCell>{device.name}</TableCell>
                                <TableCell>{device.max_consumption}</TableCell>
                                <TableCell>{device.description ?? '—'}</TableCell>
                                <TableCell>{device.location ?? '—'}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    )
}