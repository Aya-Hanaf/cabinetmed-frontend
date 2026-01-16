import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";

import ProtectedRoute from "./components/layout/ProtectedRoute";

import DashboardLayout from "./components/layout/DashboardLayout";
import AdminDashboardLayout from "./components/layout/AdminDashboardLayout";

import Dashboard from "./pages/dashboard/Dashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import Login from "./pages/auth/Login";

import Patients from "./pages/patients/Patients";
import Rdv from "./pages/rdv/Rdv";
import Consultations from "./pages/consultations/Consultations";
import Factures from "./pages/factures/Factures";
import Dossiers from "./pages/dossiers/Dossiers";

import AdminCabinets from "./pages/admin/AdminCabinets";
import AdminMedicaments from "./pages/admin/AdminMedicaments";
import AdminUsers from "./pages/admin/AdminUsers";

function App() {
  return (
    <Box sx={{ margin: 0, padding: 0, width: "100%", overflow: "hidden" }}>
      <BrowserRouter>
        <Routes>

          {/* ===== LOGIN ===== */}
          <Route path="/" element={<Login />} />

          {/* ===== DASHBOARD MÉDECIN / SECRÉTAIRE ===== */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/patients"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Patients />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/rdv"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Rdv />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/consultations"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Consultations />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/factures"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Factures />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/dossiers"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dossiers />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* ===== DASHBOARD ADMIN ===== */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboardLayout>
                  <AdminDashboard />
                </AdminDashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/cabinets"
            element={
              <ProtectedRoute>
                <AdminDashboardLayout>
                  <AdminCabinets />
                </AdminDashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/medicaments"
            element={
              <ProtectedRoute>
                <AdminDashboardLayout>
                  <AdminMedicaments />
                </AdminDashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute>
                <AdminDashboardLayout>
                  <AdminUsers />
                </AdminDashboardLayout>
              </ProtectedRoute>
            }
          />

        </Routes>
      </BrowserRouter>
    </Box>
  );
}

export default App;
