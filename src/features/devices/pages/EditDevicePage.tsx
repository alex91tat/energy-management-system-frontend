import { Paper, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import type { RequestState } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { listClients } from '../../users/api.ts'
import type { User } from '../../users/types.ts'
import { getDevice, updateDevice } from '../api.ts'
import DeviceForm from '../components/DeviceForm.tsx'
import type { Device } from '../types.ts'
import { toDeviceInput, toFormValues } from '../validation.ts'
import type { FormValues } from '../validation.ts'

interface EditData {
    device: Device
    clients: User[]
}

export default function EditDevicePage() {
    const { id = '' } = useParams()
    const navigate = useNavigate()
    const [state, setState] = useState<RequestState<EditData>>({ status: 'loading' })

    useEffect(() => {
        let ignore = false
        Promise.all([getDevice(id), listClients()])
            .then(([device, clients]) => {
                if (!ignore) setState({ status: 'success', data: { device, clients } })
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
        await updateDevice(state.data.device.id, toDeviceInput(values))
        navigate('/admin/devices')
    }

    return (
        <>
            <Typography variant="h1" sx={{ mb: 3 }}>
                Edit device
            </Typography>
            {state.status === 'loading' && <LoadingIndicator />}
            {state.status === 'error' && <ErrorMessage>{state.message}</ErrorMessage>}
            {state.status === 'success' && (
                <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
                    <DeviceForm
                        clients={state.data.clients}
                        initialValues={toFormValues(state.data.device)}
                        submitLabel="Save changes"
                        onSubmit={handleSubmit}
                    />
                </Paper>
            )}
        </>
    )
}