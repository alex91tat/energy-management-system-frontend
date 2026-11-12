import { Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import type { RequestState } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import LoadingIndicator from '../../../shared/ui/LoadingIndicator.tsx'
import { getDailyConsumption } from '../api.ts'
import ConsumptionChart from '../components/ConsumptionChart.tsx'
import type { DailyConsumption } from '../types.ts'

interface ConsumptionPageProps {
    backPath: string
}

function today(): string {
    const now = new Date()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${now.getFullYear()}-${month}-${day}`
}

export default function ConsumptionPage({ backPath }: ConsumptionPageProps) {
    const { id = '' } = useParams()
    const location = useLocation()
    const deviceName = (location.state as { deviceName?: string } | null)?.deviceName ?? `Device #${id}`

    const [date, setDate] = useState(today)
    const [state, setState] = useState<RequestState<DailyConsumption>>({ status: 'loading' })

    useEffect(() => {
        if (date === '') return
        let ignore = false
        setState({ status: 'loading' })
        getDailyConsumption(id, date)
            .then((data) => {
                if (!ignore) setState({ status: 'success', data })
            })
            .catch((error: Error) => {
                if (!ignore) setState({ status: 'error', message: error.message })
            })
        return () => {
            ignore = true
        }
    }, [id, date])

    return (
        <>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h1">Consumption: {deviceName}</Typography>
                <Button component={Link} to={backPath}>
                    Back
                </Button>
            </Stack>

            <TextField
                type="date"
                label="Day"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{ mb: 3 }}
            />

            {date === '' && <Typography sx={{ color: 'text.secondary' }}>Choose a day to see its consumption.</Typography>}
            {date !== '' && state.status === 'loading' && <LoadingIndicator />}
            {date !== '' && state.status === 'error' && <ErrorMessage>{state.message}</ErrorMessage>}
            {date !== '' && state.status === 'success' && (
                <Paper variant="outlined" sx={{ p: 2 }}>
                    <ConsumptionChart hours={state.data.hours} />
                </Paper>
            )}
        </>
    )
}