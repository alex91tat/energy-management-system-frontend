import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { login as loginRequest } from './api.ts'
import { clearSession, createSession, loadSession, saveSession } from './session.ts'
import type { Credentials, Session } from './types.ts'

interface AuthContextValue {
    session: Session | null
    login: (credentials: Credentials) => Promise<Session>
    logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [session, setSession] = useState<Session | null>(loadSession)

    async function login(credentials: Credentials): Promise<Session> {
        const response = await loginRequest(credentials)
        const newSession = createSession(response.access_token, credentials.username)
        saveSession(newSession)
        setSession(newSession)
        return newSession
    }

    function logout() {
        clearSession()
        setSession(null)
    }

    return <AuthContext.Provider value={{ session, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
    const value = useContext(AuthContext)
    if (value === null) {
        throw new Error('useAuth must be used inside AuthProvider')
    }
    return value
}