import { AppBar, Toolbar, Typography, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function Topbar() {
  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
        zIndex: 1200,
        left: "250px",                    // COMMENCE APRÈS LA SIDEBAR
        width: "calc(100% - 250px)",      // LARGEUR AJUSTÉE
        right: 0                          // COLLER À DROITE
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ color: "#0c1e35", fontWeight: 600 }}>
          Dashboard
        </Typography>
        
        <TextField
          placeholder="Rechercher..."
          size="small"
          sx={{ 
            width: 350,
            backgroundColor: "#f5f6fa",
            borderRadius: 2,
            "& .MuiOutlinedInput-root": {
              "& fieldset": { border: "none" }
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#999" }} />
              </InputAdornment>
            ),
          }}
        />
      </Toolbar>
    </AppBar>
  );
}