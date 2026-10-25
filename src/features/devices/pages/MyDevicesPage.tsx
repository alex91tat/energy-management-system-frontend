import { Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import type { RequestState } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { useAuth } from '../../auth/AuthContext.tsx'
import { listDevicesByUser } from '../api.ts'
import MyDeviceTable from '../components/MyDeviceTable.tsx'
import type { Device } from '../types.ts'

export default function MyDevicesPage() {
    const { session } = useAuth()
    const userId = session?.userId ?? ''
    const [state, setState] = useState<RequestState<Device[]>>({ status: 'loading' })

    useEffect(() => {
        let ignore = false
        listDevicesByUser(userId)
            .then((data) => {
                if (!ignore) setState({ status: 'success', data })
            })
            .catch((error: Error) => {
                if (!ignore) setState({ status: 'error', message: error.message })
            })
        return () => {
            ignore = true
        }
    }, [userId])

    return (
        <>
            <Typography variant="h1" sx={{ mb: 3 }}>
                My devices
            </Typography>
            {state.status === 'loading' && <LoadingIndicator />}
            {state.status === 'error' && <ErrorMessage>{state.message}</ErrorMessage>}
            {state.status === 'success' && <MyDeviceTable devices={state.data} />}
        </>
    )
}