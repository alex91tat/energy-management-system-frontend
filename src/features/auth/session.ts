import type { Role, Session } from './types.ts'

const STORAGE_KEY = 'session'

interface TokenPayload {
    sub: string
    role: Role
    exp: number
}

function decodePayload(token: string): TokenPayload {
    const payload = token.split('.')[1]
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64)) as TokenPayload
}

export function createSession(token: string, username: string): Session {
    const payload = decodePayload(token)
    return {
        token,
        userId: String(payload.sub),
        role: payload.role,
        username,
        expiresAt: payload.exp * 1000,
    }
}

export function saveSession(session: Session): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function loadSession(): Session | null {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === null) return null
    try {
        const session = JSON.parse(stored) as Session
        if (session.expiresAt <= Date.now()) {
            clearSession()
            return null
        }
        return session
    } catch {
        clearSession()
        return null
    }
}

export function clearSession(): void {
    localStorage.removeItem(STORAGE_KEY)
}

export function homePath(role: Role): string {
    return role === 'ADMIN' ? '/admin/users' : '/my-devices'
}