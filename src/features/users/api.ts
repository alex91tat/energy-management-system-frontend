import { request } from '../../shared/api/client.ts'
import type { NewUser, User, UserProfile } from './types.ts'

export function listUsers(): Promise<User[]> {
    return request<User[]>('/users')
}

export function getUser(id: string): Promise<User> {
    return request<User>(`/users/${encodeURIComponent(id)}`)
}

export function createUser(user: NewUser): Promise<User> {
    return request<User>('/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
    })
}

export function updateUser(id: number, profile: UserProfile): Promise<User> {
    return request<User>(`/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
    })
}

export function deleteUser(id: number): Promise<void> {
    return request<void>(`/users/${id}`, { method: 'DELETE' })
}

export function listClients(): Promise<User[]> {
    return listUsers().then((users) => users.filter((user) => user.role === 'CLIENT'))
}