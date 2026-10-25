export interface Device {
    id: number
    name: string
    max_consumption: number
    description: string | null
    location: string | null
    user_id: number | null
    username: string | null
}

export interface DeviceInput {
    name: string
    max_consumption: number
    description: string | null
    location: string | null
    user_id: number | null
}