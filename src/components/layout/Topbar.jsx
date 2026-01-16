// src/components/Topbar.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Button,
  Box,
} from "@mui/material";

import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

const API_BASE = "http://localhost:8080/api/demandes-entree";

export default function Topbar() {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const isMedecin = user?.role === "MEDECIN";

  const [demandes, setDemandes] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);

  // ===================== LOAD DEMANDES =====================
  const loadDemandes = async () => {
    if (!isMedecin) return;

    try {
      const res = await axios.get(`${API_BASE}/en-attente`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setDemandes(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Erreur chargement demandes:", err);
      setDemandes([]);
    }
  };

  useEffect(() => {
    loadDemandes();

    // refresh auto toutes les 10 secondes
    const interval = setInterval(loadDemandes, 10000);
    return () => clearInterval(interval);
  }, []);

  // ===================== ACTIONS =====================
  const accepterDemande = async (demandeId) => {
    try {
      await axios.post(
        `${API_BASE}/${demandeId}/accepter`,
        null,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // 🔄 recharge → badge se met à jour automatiquement
      loadDemandes();
    } catch (err) {
      console.error("Erreur acceptation:", err);
    }
  };

  const refuserDemande = async (demandeId) => {
    try {
      await axios.post(
        `${API_BASE}/${demandeId}/refuser`,
        null,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      loadDemandes();
    } catch (err) {
      console.error("Erreur refus:", err);
    }
  };

  // ===================== MENU =====================
  const openMenu = (event) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
        zIndex: 1200,
        left: "250px",
        width: "calc(100% - 250px)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: 3 }}>
        {/* TITRE STYLISÉ DU DASHBOARD */}
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#0a1d44",
              textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
            }}
          >
           Bienvenue
          </Typography>
          <Typography 
            variant="subtitle1" 
            color="text.secondary" 
            sx={{ mt: 1 }}
          >
            {user?.role === "MEDECIN" ? "Dr. " : ""}{user?.nom} {user?.prenom}
          </Typography>
        </Box>

        {/* 🔔 Notifications MÉDECIN uniquement */}
        {isMedecin && (
          <>
            <IconButton onClick={openMenu}>
              <Badge badgeContent={demandes.length} color="error">
                <NotificationsActiveIcon sx={{ color: "#0c1e35" }} />
              </Badge>
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={closeMenu}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              sx={{ mt: 1 }}
            >
              {demandes.length === 0 ? (
                <MenuItem>Aucune demande en attente</MenuItem>
              ) : (
                demandes.map((d) => (
                  <MenuItem key={d.id} disableRipple>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                      <Typography fontWeight={600}>
                        🧑‍⚕️ {d.patientNom} {d.patientPrenom}
                      </Typography>

                      <Typography fontSize="0.85rem" color="text.secondary">
                        CIN : {d.patientCin}
                      </Typography>

                      <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                        <Button
                          size="small"
                          color="success"
                          variant="contained"
                          onClick={() => accepterDemande(d.id)}
                        >
                          Accepter
                        </Button>

                        <Button
                          size="small"
                          color="error"
                          variant="outlined"
                          onClick={() => refuserDemande(d.id)}
                        >
                          Refuser
                        </Button>
                      </Box>
                    </Box>
                  </MenuItem>
                ))
              )}
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}