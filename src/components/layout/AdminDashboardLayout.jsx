// src/components/layout/AdminDashboardLayout.jsx

import { Box } from "@mui/material";
import ASidebar from "./ASidebar";
import Topbar from "./Topbar";

export default function AdminDashboardLayout({ children }) {
  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>

      {/* SIDEBAR ADMIN */}
      <ASidebar isAdmin={true} />

      {/* CONTENU PRINCIPAL */}
      <Box
        sx={{
          flexGrow: 1,
          backgroundColor: "#f5f6fa",
          position: "relative",
          paddingTop: "80px",       // ⬅️ espace sous le Topbar
          paddingLeft: "0px",
          overflowY: "auto"
        }}
      >
        <Topbar />

        {/* Zone du dashboard */}
        <Box sx={{ padding: 3 }}>
          {children}
        </Box>
      </Box>

    </Box>
  );
}
