import { request } from '../../shared/api/client.ts'
import type { Credentials, LoginResponse } from './types.ts'

export function login(credentials: Credentials): Promise<LoginResponse> {
    return request<LoginResponse>('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
    })
}