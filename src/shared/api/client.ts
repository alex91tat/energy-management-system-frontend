import { clearSession, loadSession } from '../../features/auth/session.ts'
import { networkError, toApiError } from './errors.ts'

export const BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? ''

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const headers = new Headers(init?.headers)
    const session = loadSession()
    if (session !== null) {
        headers.set('Authorization', `Bearer ${session.token}`)
    }

    let response: Response
    try {
        response = await fetch(`${BASE_URL}${path}`, { ...init, headers })
    } catch {
        throw networkError()
    }
    if (!response.ok) {
        if (response.status === 401 && path !== '/auth/login') {
            clearSession()
            window.location.assign('/login')
        }
        throw await toApiError(response)
    }
    const text = await response.text()
    return (text === '' ? undefined : JSON.parse(text)) as T
}