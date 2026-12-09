import { Alert, Snackbar } from '@mui/material'
import { useRealtime } from '../RealtimeContext.tsx'

export default function NotificationSnackbar() {
    const { notifications, dismissNotification } = useRealtime()
    const current = notifications[0]
    if (current === undefined) return null

    return (
        <Snackbar open anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
            <Alert severity="warning" variant="filled" onClose={dismissNotification}>
                Device {current.device_id} went over its limit: {current.total_kwh.toFixed(2)} kWh
                in the hour starting {current.hour_start.replace('T', ' ')} (limit {current.max_consumption} kWh).
            </Alert>
        </Snackbar>
    )
}