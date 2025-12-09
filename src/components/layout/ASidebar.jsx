import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import BusinessIcon from "@mui/icons-material/Business";      // Cabinets
import MedicationIcon from "@mui/icons-material/Medication";  // Médicaments
import PeopleIcon from "@mui/icons-material/People";          // Utilisateurs
import LogoutIcon from "@mui/icons-material/Logout";          // Déconnexion

import LogoTop from "../../assets/caduceus-symbol.png";       // <--- IMAGE
import { Link } from "react-router-dom";

export default function ASidebar() {
  const adminMenu = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/admin/dashboard" },
    { label: "Cabinets", icon: <BusinessIcon />, path: "/admin/cabinets" },
    { label: "Médicaments", icon: <MedicationIcon />, path: "/admin/medicaments" },
    { label: "Utilisateurs", icon: <PeopleIcon />, path: "/admin/users" },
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
          paddingTop: 0,
          margin: 0
        }
      }}
    >
      {/* HEADER ADMIN */}
      <Box
        sx={{
          textAlign: "center",
          p: 3,
          pt: 2,
          borderBottom: "1px solid rgba(255,255,255,0.1)"
        }}
      >
        <img
          src={LogoTop}
          alt="Logo"
          style={{
            width: 60,
            height: 60,
            marginBottom: 10
          }}
        />

        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Admin Panel
        </Typography>
      </Box>

      {/* MENU ADMIN */}
      <List sx={{ px: 1, pt: 2 }}>
        {adminMenu.map((item) => (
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

        {/* LOGOUT */}
        <ListItemButton
          sx={{
            borderRadius: 2,
            mt: 3,
            "&:hover": { backgroundColor: "rgba(255,82,82,0.1)" }
          }}
          component={Link}
          to="/"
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
