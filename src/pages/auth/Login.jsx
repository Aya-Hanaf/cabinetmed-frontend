import { Box, TextField, Typography, Button, Link } from "@mui/material";
import BgImage from "../../assets/enquete-medecins.png";
import LogoLeft from "../../assets/medical-team.png";
import LogoTop from "../../assets/medicine.png";

export default function Login() {
  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      
      {/* ---- GAUCHE : IMAGE ---- */}
      <Box
        sx={{
          width: "50%",
          backgroundImage: `url(${BgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* LOGO + TEXT EN BAS GAUCHE */}
        <Box
          sx={{
            position: "absolute",
            bottom: 40,
            left: 40,
            color: "white",
            maxWidth: 380,
          }}
        >
          <img src={LogoTop} width={140} />
        </Box>
      </Box>

      {/* ---- DROITE : FORMULAIRE LOGIN ---- */}
      <Box
        sx={{
          width: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box sx={{ width: "75%", maxWidth: 380 }}>

          {/* Icône + "Login" */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <img src={LogoLeft} width={65} />

            <Typography variant="h4" fontWeight={600} mt={2}>
              Login
            </Typography>

            <Typography color="gray" fontSize={14}>
              Log in to your account.
            </Typography>
          </Box>

          {/* EMAIL */}
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            type="email"
          />

          {/* PASSWORD */}
          <TextField
            label="Password"
            fullWidth
            margin="normal"
            type="password"
          />

          {/* LOGIN BUTTON */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              backgroundColor: "#3A7CA5",
              paddingY: 1.2,
              fontSize: 16,
              borderRadius: "25px",
              textTransform: "none",
            }}
          >
            Log In
          </Button>

        </Box>
      </Box>
    </Box>
  );
}
