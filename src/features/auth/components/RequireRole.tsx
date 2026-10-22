import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../AuthContext.tsx'
import { homePath } from '../session.ts'
import type { Role } from '../types.ts'

interface RequireRoleProps {
    role: Role
}

export default function RequireRole({ role }: RequireRoleProps) {
    const { session } = useAuth()

    if (session === null) {
        return <Navigate to="/login" replace />
    }
    if (session.role !== role) {
        return <Navigate to={homePath(session.role)} replace />
    }
    return <Outlet />
}