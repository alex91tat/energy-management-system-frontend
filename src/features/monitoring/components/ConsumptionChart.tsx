import { Typography } from '@mui/material'
import { BarChart } from '@mui/x-charts/BarChart'
import type { HourlyConsumption } from '../types.ts'

const HOURS = Array.from({ length: 24 }, (_, hour) => hour)

interface ConsumptionChartProps {
    hours: HourlyConsumption[]
}

export default function ConsumptionChart({ hours }: ConsumptionChartProps) {
    if (hours.length === 0) {
        return <Typography sx={{ color: 'text.secondary' }}>No consumption data for this day.</Typography>
    }

    const values = HOURS.map((hour) => hours.find((entry) => entry.hour === hour)?.total_kwh ?? null)

    return (
        <BarChart
            height={360}
            xAxis={[{ scaleType: 'band', data: HOURS.map((hour) => `${String(hour).padStart(2, '0')}:00`), label: 'Hour' }]}
            yAxis={[{ label: 'Energy (kWh)' }]}
            series={[{ data: values, label: 'Hourly consumption (kWh)' }]}
        />
    )
}