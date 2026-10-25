import { request } from '../../shared/api/client.ts'
import type { Device, DeviceInput } from './types.ts'

export function listDevices(): Promise<Device[]> {
    return request<Device[]>('/devices')
}

export function getDevice(id: string): Promise<Device> {
    return request<Device>(`/devices/${encodeURIComponent(id)}`)
}

export function createDevice(device: DeviceInput): Promise<Device> {
    return request<Device>('/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(device),
    })
}

export function updateDevice(id: number, device: DeviceInput): Promise<Device> {
    return request<Device>(`/devices/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(device),
    })
}

export function deleteDevice(id: number): Promise<void> {
    return request<void>(`/devices/${id}`, { method: 'DELETE' })
}

export function listDevicesByUser(userId: string): Promise<Device[]> {
    const query = new URLSearchParams({ user_id: userId })
    return request<Device[]>(`/devices?${query}`)
}