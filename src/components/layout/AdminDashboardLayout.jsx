// src/components/layout/AdminDashboardLayout.jsx

import { Box } from "@mui/material";
import ASidebar from "./ASidebar";
import Topbar from "./Topbar";

import bgImage from "../../assets/image1.png";   // ⬅️ même background que tes autres pages

export default function AdminDashboardLayout({ children }) {
  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>

      {/* SIDEBAR */}
      <ASidebar isAdmin={true} />

      {/* CONTENU PRINCIPAL */}
      <Box
        sx={{
          flexGrow: 1,
          position: "relative",
          paddingTop: "80px",
          paddingLeft: "0px",
          overflowY: "auto",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed", // ⬅️ effet fond fixe
        }}
      >
        <Topbar />

        {/* Zone centrale */}
        <Box sx={{ padding: "30px 40px" }}>
          {children}
        </Box>
      </Box>

    </Box>
  );
}
