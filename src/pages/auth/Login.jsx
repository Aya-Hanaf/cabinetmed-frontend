import { useState } from "react";
import { Box, TextField, Typography, Button } from "@mui/material";
import BgImage from "../../assets/enquete-medecins.png";
import LogoLeft from "../../assets/medical-team.png";
import LogoTop from "../../assets/medicine.png";

import { loginRequest } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin() {
    try {
      const data = await loginRequest(login, password);

      // 1️⃣ Token
      localStorage.setItem("token", data.token);

      // 2️⃣ USER COMPLET (INCLUS SIGNATURE !)
      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: data.userId,
          role: data.role,
          nom: data.nom,
          prenom: data.prenom,
          cabinetId: data.cabinetId,
          cabinetNom: data.cabinetNom,       
          cabinetLogo: data.cabinetLogo,     
          signatureUrl: data.signatureUrl   
        })
      );

      // 3️⃣ Redirection
      if (data.role === "ADMIN") navigate("/admin/dashboard");
      if (data.role === "SECRETAIRE") navigate("/dashboard");
      if (data.role === "MEDECIN") navigate("/dashboard");

    } catch (error) {
      alert("Login ou mot de passe incorrect");
    }
  }


  return (
    <Box sx={{ display: "flex", height: "100vh" }}>

      {/* ----------- GAUCHE : IMAGE ------------- */}
      <Box
        sx={{
          width: "50%",
          backgroundImage: `url(${BgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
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

      {/* ----------- DROITE : FORMULAIRE LOGIN ------------- */}
      <Box
        sx={{
          width: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box sx={{ width: "75%", maxWidth: 380 }}>

          {/* Logo + titre */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <img src={LogoLeft} width={65} />

            <Typography variant="h4" fontWeight={600} mt={2}>
              Login
            </Typography>

            <Typography color="gray" fontSize={14}>
              Log in to your account.
            </Typography>
          </Box>

          {/* LOGIN */}
          <TextField
            label="Login"
            fullWidth
            margin="normal"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />

          {/* PASSWORD */}
          <TextField
            label="Password"
            fullWidth
            margin="normal"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* BUTTON */}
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
            onClick={handleLogin}
          >
            Log In
          </Button>

        </Box>
      </Box>
    </Box>
  );
}
