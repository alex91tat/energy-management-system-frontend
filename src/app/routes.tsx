import { Navigate, Route, Routes } from 'react-router'
import { useAuth } from '../features/auth/AuthContext.tsx'
import RequireRole from '../features/auth/components/RequireRole.tsx'
import LoginPage from '../features/auth/pages/LoginPage.tsx'
import { homePath } from '../features/auth/session.ts'
import NotFoundPage from '../shared/pages/NotFoundPage.tsx'
import EditUserPage from '../features/users/pages/EditUserPage.tsx'
import NewUserPage from '../features/users/pages/NewUserPage.tsx'
import UserListPage from '../features/users/pages/UserListPage.tsx'
import DeviceListPage from '../features/devices/pages/DeviceListPage.tsx'
import EditDevicePage from '../features/devices/pages/EditDevicePage.tsx'
import NewDevicePage from '../features/devices/pages/NewDevicePage.tsx'
import MyDevicesPage from '../features/devices/pages/MyDevicesPage.tsx'
import ConsumptionPage from "../features/monitoring/pages/ConsumptionPage.tsx";
import SupportChatPage from '../features/chat/pages/SupportChatPage.tsx'
import AdminSupportPage from '../features/chat/pages/AdminSupportPage.tsx'

export default function AppRoutes() {
    const { session } = useAuth()
    const home = session === null ? '/login' : homePath(session.role)

    return (
        <Routes>
            <Route path="/" element={<Navigate to={home} replace />} />
            <Route path="/login" element={session === null ? <LoginPage /> : <Navigate to={home} replace />} />

            <Route element={<RequireRole role="ADMIN" />}>
                <Route path="/admin/users" element={<UserListPage />} />
                <Route path="/admin/users/new" element={<NewUserPage />} />
                <Route path="/admin/users/:id" element={<EditUserPage />} />
                <Route path="/admin/devices" element={<DeviceListPage />} />
                <Route path="/admin/devices/new" element={<NewDevicePage />} />
                <Route path="/admin/devices/:id" element={<EditDevicePage />} />
                <Route path="/admin/devices/:id/consumption" element={<ConsumptionPage backPath="/admin/devices" />} />
                <Route path="/admin/support" element={<AdminSupportPage />} />
            </Route>

            <Route element={<RequireRole role="CLIENT" />}>
                <Route path="/my-devices" element={<MyDevicesPage />} />
                <Route path="/my-devices/:id/consumption" element={<ConsumptionPage backPath="/my-devices" />} />
                <Route path="/support" element={<SupportChatPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}