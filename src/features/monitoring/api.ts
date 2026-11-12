import { request } from '../../shared/api/client.ts'
import type { DailyConsumption } from './types.ts'

export function getDailyConsumption(deviceId: string, date: string): Promise<DailyConsumption> {
    const query = new URLSearchParams({ date })
    return request<DailyConsumption>(`/monitoring/devices/${encodeURIComponent(deviceId)}/consumption?${query}`)
}