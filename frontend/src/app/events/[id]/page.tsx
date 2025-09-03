"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Box, Typography, Chip, Button, Paper } from "@mui/material";

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const [event, setEvent] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEvent();
  }, [id]);

  async function fetchEvent() {
    const res = await fetch(`http://localhost:3001/logs/${id}`);
    if (res.ok) setEvent(await res.json());
    else setError("Evento não encontrado.");
  }

  if (error) return <Box p={4}><Typography color="error">{error}</Typography></Box>;
  if (!event) return <Box p={4}>Carregando...</Box>;

  return (
    <Box maxWidth={600} mx="auto" mt={4}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700} mb={2}>Detalhes do Evento</Typography>
        <Typography mb={1}><b>Tipo:</b> {event.type}</Typography>
        <Typography mb={1}><b>Severidade:</b> <Chip label={event.severity} color={event.severity === "critical" ? "error" : "primary"} /></Typography>
        <Typography mb={1}><b>Dispositivo:</b> {event.device?.name || event.device?.id || '-'}</Typography>
        <Typography mb={1}><b>Mensagem:</b> {event.message}</Typography>
        <Typography mb={1}><b>Data/Hora:</b> {new Date(event.timestamp).toLocaleString()}</Typography>
        <Typography mb={1}><b>Reconhecido:</b> {event.acknowledged ? "Sim" : "Não"}</Typography>
        <Typography mt={2} mb={1}><b>Dados Adicionais:</b></Typography>
        <pre style={{ background: '#f5f5f5', padding: 12, borderRadius: 6 }}>{JSON.stringify(event.data, null, 2)}</pre>
        <Box mt={3} display="flex" gap={2} justifyContent="flex-end">
          <Button variant="outlined" color="primary" onClick={() => router.push(`/events/${id}/edit`)}>Editar</Button>
          <Button variant="contained" color="error" onClick={() => router.push(`/events/${id}/delete`)}>Excluir</Button>
          <Button variant="text" onClick={() => router.push("/events")}>Voltar</Button>
        </Box>
      </Paper>
    </Box>
  );
}
