import type { Role } from '../auth/types.ts'

export interface User {
    id: number
    username: string
    role: Role
    full_name: string
    email: string
    address: string | null
}

export interface UserProfile {
    full_name: string
    email: string
    address: string | null
}

export interface NewUser extends UserProfile {
    username: string
    password: string
    role: Role
}