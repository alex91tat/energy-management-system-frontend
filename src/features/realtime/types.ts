import type { Role } from '../auth/types.ts'

export interface OverconsumptionNotification {
    type: 'notification',
    device_id: number,
    user_id: number,
    hour_start: string,
    total_kwh: number,
    max_consumption: number
}

export type ServerMessage =
    | { type: 'auth_ok', user_id: number, role: Role }
    | { type: 'error', error: string }
    | OverconsumptionNotification