import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RootLayout } from "./layout/RootLayout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Login } from "@/features/auth/page/LoginPage";
import { ForgotPassword } from "@/features/auth/page/ForgotPasswordPage";
import { DashboardPage } from "@/features/dashboard/page/DashboardPage";
import { EventsPage } from "@/features/events/page/EventsPage";
import { StudentsPage } from "@/features/students/page/StudentsPage";
import { OfficersPage } from "@/features/officers/page/OfficersPage";
import { ReportsPage } from "@/features/reports/page/ReportsPage";
import { NotificationsPage } from "@/features/notifications/page/NotificationsPage";
import { SettingsPage } from "@/features/settings/page/SettingsPage";
import { ChangePassword } from "@/features/auth/page/ChangePasswordPage";
import { FlagCeremonyPage } from "./features/flag-ceremony/FlagCeremonyPage";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/change-password" element={<ChangePassword />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<RootLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/flag-ceremony" element={<FlagCeremonyPage />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/officers" element={<OfficersPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}