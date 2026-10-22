export type Role = 'ADMIN' | 'CLIENT'

export interface Credentials {
    username: string,
    password: string
}

export interface LoginResponse {
    access_token: string,
    token_type: string
}

export interface Session {
    token: string,
    userId: string,
    role: Role,
    username: string,
    expiresAt: number
}