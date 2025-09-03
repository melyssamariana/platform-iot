"use client";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";

export default function ClientMain({ children }: { children: React.ReactNode }) {
  const [isMap, setIsMap] = useState(false);

  useEffect(() => {
    setIsMap(window.location.href.includes("/map"));
  }, []);
  return (
    <Box component="main" sx={{ width: "100vw", height: "calc(100vh - 64px)", m: 0, p: 0 }}>
      {isMap ? children : <Box sx={{ mx: 10, mt: 2 }}>{children}</Box>}
    </Box>
  );
}
