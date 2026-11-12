export interface HourlyConsumption {
    hour: number
    total_kwh: number
}

export interface DailyConsumption {
    device_id: number
    date: string
    hours: HourlyConsumption[]
}