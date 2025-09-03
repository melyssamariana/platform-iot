"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Box, Typography, Button, Chip } from "@mui/material";

export default function DeleteEventPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) fetchEvent();
  }, [id]);

  async function fetchEvent() {
    const res = await fetch(`http://localhost:3001/logs/${id}`);
    if (!res.ok) setError("Evento não encontrado.");
  }

  async function handleDelete() {
    const res = await fetch(`http://localhost:3001/logs/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSuccess(true);
      setTimeout(() => router.push("/events"), 1200);
    } else {
      setError("Erro ao deletar evento.");
    }
  }

  return (
    <Box maxWidth={400} mx="auto" mt={8} bgcolor="#fff" p={3} borderRadius={2} boxShadow={2}>
      <Typography variant="h6" fontWeight={700} mb={2}>Excluir Evento/Log</Typography>
      <Typography mb={2}>Tem certeza que deseja excluir este evento?</Typography>
      {error && <Typography color="error" mb={2}>{error}</Typography>}
      {success && <Chip label="Evento excluído!" color="success" sx={{ mb: 2 }} />}
      <Box display="flex" gap={2} justifyContent="flex-end">
        <Button variant="outlined" color="primary" onClick={() => router.push("/events")}>Cancelar</Button>
        <Button variant="contained" color="error" onClick={handleDelete}>Excluir</Button>
      </Box>
    </Box>
  );
}
