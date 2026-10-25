import { Paper, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import type { RequestState } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { listClients } from '../../users/api.ts'
import type { User } from '../../users/types.ts'
import { createDevice } from '../api.ts'
import DeviceForm from '../components/DeviceForm.tsx'
import { toDeviceInput } from '../validation.ts'
import type { FormValues } from '../validation.ts'

export default function NewDevicePage() {
    const navigate = useNavigate()
    const [state, setState] = useState<RequestState<User[]>>({ status: 'loading' })

    useEffect(() => {
        let ignore = false
        listClients()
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

    async function handleSubmit(values: FormValues) {
        await createDevice(toDeviceInput(values))
        navigate('/admin/devices')
    }

    return (
        <>
            <Typography variant="h1" sx={{ mb: 3 }}>
                New device
            </Typography>
            {state.status === 'loading' && <LoadingIndicator />}
            {state.status === 'error' && <ErrorMessage>{state.message}</ErrorMessage>}
            {state.status === 'success' && (
                <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
                    <DeviceForm clients={state.data} submitLabel="Create device" onSubmit={handleSubmit} />
                </Paper>
            )}
        </>
    )
}