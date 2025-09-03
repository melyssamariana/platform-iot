"use client";
import { useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("../../components/DeviceMap"), { ssr: false });

export default function MapPage() {
  // Adiciona uma propriedade para identificar a página de mapas
  if (typeof window !== 'undefined') {
    window.__isMapPage = true;
  }
  const [devices, setDevices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDevices() {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:3001/devices", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDevices(data);
      setLoading(false);
    }
    fetchDevices();
  }, []);

  return (
    <Box sx={{ width: "100vw", height: "calc(100vh - 64px - 30px)", position: "relative", mt: " 0px", p: 0, bgcolor: '#393E46', color: '#ffffff' }}>
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="100%">
          <CircularProgress />
        </Box>
      ) : (
        <Map devices={devices} />
      )}
    </Box>
  );
}
