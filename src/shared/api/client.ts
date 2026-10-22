import { networkError, toApiError } from './errors.ts'

const BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? ''

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
    let response: Response
    try {
        response = await fetch(`${BASE_URL}${path}`, init)
    } catch {
        throw networkError()
    }
    if (!response.ok) {
        throw await toApiError(response)
    }
    const text = await response.text()
    return (text === '' ? undefined : JSON.parse(text)) as T
}