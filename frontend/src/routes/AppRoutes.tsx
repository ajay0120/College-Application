import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";

import { ROLES } from "../constants/roles";

import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";

import StudentDashboard from "../pages/student/Dashboard";
import FacultyDashboard from "../pages/faculty/Dashboard";
import AdminDashboard from "../pages/admin/Dashboard";

import OAuthSuccess from "../pages/public/OAuthSuccess";
import ExperienceList from "../pages/student/experiences/ExperienceList";
import ExperienceDetails from "../pages/student/experiences/ExperienceDetails";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route
                        path="/auth/success"
                        element={<OAuthSuccess />}
                    />
                </Route>

                <Route
                    path="/student/experiences"
                    element={<ExperienceList />}
                />

                <Route
                    path="/student/experiences/:id"
                    element={<ExperienceDetails />}
                />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>

                    <Route element={<DashboardLayout />}>

                        <Route
                            element={
                                <RoleBasedRoute
                                    allowedRoles={[ROLES.STUDENT]}
                                />
                            }
                        >
                            <Route
                                path="/student/dashboard"
                                element={<StudentDashboard />}
                            />
                        </Route>

                        <Route
                            element={
                                <RoleBasedRoute
                                    allowedRoles={[ROLES.FACULTY]}
                                />
                            }
                        >
                            <Route
                                path="/faculty/dashboard"
                                element={<FacultyDashboard />}
                            />
                        </Route>

                        <Route
                            element={
                                <RoleBasedRoute
                                    allowedRoles={[ROLES.ADMIN]}
                                />
                            }
                        >
                            <Route
                                path="/admin/dashboard"
                                element={<AdminDashboard />}
                            />
                        </Route>

                    </Route>

                </Route>

            </Routes>
        </BrowserRouter>
    );
}