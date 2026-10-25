import { Button, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { RequestState } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { deleteDevice, listDevices } from '../api.ts'
import DeviceTable from '../components/DeviceTable.tsx'
import type { Device } from '../types.ts'

export default function DeviceListPage() {
    const [state, setState] = useState<RequestState<Device[]>>({ status: 'loading' })
    const [deleteError, setDeleteError] = useState<string | null>(null)
    const [deletingId, setDeletingId] = useState<number | null>(null)

    useEffect(() => {
        let ignore = false
        listDevices()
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

    async function handleDelete(device: Device) {
        if (!window.confirm(`Delete device "${device.name}"?`)) return
        setDeleteError(null)
        setDeletingId(device.id)
        try {
            await deleteDevice(device.id)
            setState((current) =>
                current.status === 'success'
                    ? { status: 'success', data: current.data.filter((other) => other.id !== device.id) }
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
                <Typography variant="h1">Devices</Typography>
                <Button variant="contained" component={Link} to="/admin/devices/new">
                    New device
                </Button>
            </Stack>
            {deleteError && <ErrorMessage>{deleteError}</ErrorMessage>}
            {state.status === 'loading' && <LoadingIndicator />}
            {state.status === 'error' && <ErrorMessage>{state.message}</ErrorMessage>}
            {state.status === 'success' && (
                <DeviceTable devices={state.data} deletingId={deletingId} onDelete={handleDelete} />
            )}
        </>
    )
}