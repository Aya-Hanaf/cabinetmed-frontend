import { useNavigate, Link } from "react-router-dom";
import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import BusinessIcon from "@mui/icons-material/Business";
import MedicationIcon from "@mui/icons-material/Medication";
import PeopleIcon from "@mui/icons-material/People";
import LogoutIcon from "@mui/icons-material/Logout";

import LogoTop from "../../assets/medicine1.png";

export default function ASidebar() {
  const navigate = useNavigate();

  const adminMenu = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/admin/dashboard" },
    { label: "Cabinets", icon: <BusinessIcon />, path: "/admin/cabinets" },
    { label: "Médicaments", icon: <MedicationIcon />, path: "/admin/medicaments" },
    { label: "Utilisateurs", icon: <PeopleIcon />, path: "/admin/users" },
  ];

  // ✅ EXACTEMENT LA MÊME LOGIQUE QUE MEDECIN / SECRETAIRE
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 250,
        "& .MuiDrawer-paper": {
          width: 250,
          backgroundColor: "#083cadff",
          color: "white",
          border: "none",
        }
      }}
    >
      {/* ===== HEADER ADMIN ===== */}
      <Box
        sx={{
          textAlign: "center",
          p: 3,
          borderBottom: "2px solid rgba(255,255,255,0.15)",
        }}
      >
        <Avatar
          src={LogoTop}
          alt="Admin"
          sx={{ width: 70, height: 70, margin: "0 auto 12px" }}
        />
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Admin
        </Typography>
      </Box>

      {/* ===== MENU ===== */}
      <List sx={{ px: 1.5, pt: 2, flex: 1 }}>
        {adminMenu.map((item) => (
          <ListItemButton
            key={item.label}
            component={Link}
            to={item.path}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
            }}
          >
            <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      {/* ===== LOGOUT ===== */}
      <Box sx={{ p: 1.5 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            backgroundColor: "rgba(255,82,82,0.15)",
          }}
        >
          <ListItemIcon sx={{ color: "#ff5252" }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Se déconnecter" />
        </ListItemButton>
      </Box>
    </Drawer>
  );
}
