"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Button, Typography } from "@mui/material";

export default function Home() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // Simulação: pegar o id do usuário do token/localStorage
    const token = localStorage.getItem("token");
    if (token) {
      // Exemplo: decodificar token para pegar id
      // Aqui, apenas simula um id
      setUserId("1");
    }
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: 'url(/fundo.gif)',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -1,
      }}
    >

        <Typography variant="h3" color="#fff" fontWeight={700} mb={2} align="center">Bem-vindo à Plataforma IoT</Typography>
        <Typography variant="h5" color="#fff!Important" mb={4} align="center">
          <small>Gerencie seus dispositivos e usuários de forma simples e eficiente.</small>
        </Typography>
      </Box>

  );
}
