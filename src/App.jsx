import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";

import DashboardLayout from "./components/layout/DashboardLayout";
import AdminDashboardLayout from "./components/layout/AdminDashboardLayout";
import Consultations from "./pages/consultations/Consultations";
import Dashboard from "./pages/dashboard/Dashboard";
import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import Factures from "./pages/factures/Factures";
import Dossiers from "./pages/dossiers/Dossiers";
import Patients from "./pages/patients/Patients";
import Rdv from "./pages/rdv/Rdv";   // <-- AJOUT IMPORTANT
import AdminCabinets from "./pages/admin/AdminCabinets";
import AdminMedicaments from "./pages/admin/AdminMedicaments";
import AdminUsers from "./pages/admin/AdminUsers";

function App() {
  return (
    <Box sx={{ margin: 0, padding: 0, width: "100%", overflow: "hidden" }}>
      <BrowserRouter>
        <Routes>

          {/* --- PAGE LOGIN --- */}
          <Route path="/" element={<Login />} />

          {/* --- DASHBOARD MÉDECIN / SECRÉTAIRE --- */}
          <Route
            path="/dashboard"
            element={
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            }
          />

          {/* --- PAGE PATIENTS --- */}
          <Route
            path="/patients"
            element={<Patients />}
          />

          {/* --- PAGE RENDEZ-VOUS (RDV) --- */}
          <Route
            path="/rdv"
            element={<Rdv />}
          />
          <Route path="/consultations" element={<Consultations />} />
          <Route path="/factures" element={<Factures />} />
          <Route
            path="/dossiers"
            element={
              <Dossiers />
            }
          />

          {/* --- DASHBOARD ADMIN --- */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminDashboardLayout>
                <AdminDashboard />
              </AdminDashboardLayout>
            }
          />
          <Route
            path="/admin/cabinets"
            element={
              <AdminCabinets />
            }
          />
          <Route
            path="/admin/medicaments"
            element={
              <AdminMedicaments />
            }
          />
          <Route
            path="/admin/users"
            element={
            <AdminUsers />
            }
          />
        </Routes>
      </BrowserRouter>
    </Box>
  );
}

export default App;
