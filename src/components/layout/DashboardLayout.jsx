import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({ children }) {
  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>

      {/* SIDEBAR FIXÉE */}
      <Sidebar />

      {/* CONTENU PRINCIPAL */}
      <Box
        sx={{
          flexGrow: 1,
          backgroundColor: "#f5f6fa",
          position: "relative",
          paddingTop: "80px",   
          overflowY: "auto"
        }}
      >
        {/* TOPBAR (fixe alignée) */}
        <Topbar isAdmin={false} />

        {/* DASHBOARD */}
        <Box sx={{ padding: 3 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
