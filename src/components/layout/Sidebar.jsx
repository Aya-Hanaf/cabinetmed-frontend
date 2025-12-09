import { Drawer, Box, Typography, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import EventIcon from "@mui/icons-material/Event";
import FolderIcon from "@mui/icons-material/Folder";
import MedicationIcon from "@mui/icons-material/Medication";
import ReceiptIcon from "@mui/icons-material/Receipt";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { label: "Patients", icon: <PeopleIcon />, path: "/patients" },
    { label: "Rendez-vous", icon: <EventIcon />, path: "/rdv" },
    { label: "Consultations", icon: <MedicationIcon />, path: "/consultations" },
    { label: "Dossiers Médicaux", icon: <FolderIcon />, path: "/dossiers" },
    { label: "Factures", icon: <ReceiptIcon />, path: "/factures" }
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 250,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 250,
          backgroundColor: "#083cadff",
          color: "white",
          border: "none",
          position: "fixed",
          left: 0,
          top: 0,
          height: "100vh",
          zIndex: 1300,
          paddingTop: 0,  // ENLEVER TOUT PADDING EN HAUT
          margin: 0
        }
      }}
    >
      {/* LOGO DU CABINET EN HAUT */}
      <Box sx={{ 
        textAlign: "center", 
        p: 3,
        pt: 2,  // PADDING TOP RÉDUIT
        borderBottom: "1px solid rgba(255,255,255,0.1)"
      }}>
        <LocalHospitalIcon sx={{ fontSize: 50, color: "#3751FF", mb: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Cabinet Médical
        </Typography>
      </Box>

      {/* MENU ITEMS */}
      <List sx={{ px: 1, pt: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.label}
            component={Link}
            to={item.path}
            sx={{ 
              borderRadius: 2,
              mb: 0.5,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" } 
            }}
          >
            <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}

        <ListItemButton 
          sx={{ 
            borderRadius: 2,
            mt: 3,
            "&:hover": { backgroundColor: "rgba(255,82,82,0.1)" } 
          }}
        >
          <ListItemIcon sx={{ color: "#ff5252", minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Se déconnecter" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}