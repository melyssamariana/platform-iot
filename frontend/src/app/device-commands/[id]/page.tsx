"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, Typography, Button, Divider, CircularProgress } from '@mui/material';

export default function DeviceCommandViewPage() {
  const { id } = useParams();
  const [command, setCommand] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchCommand() {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/device-commands/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCommand(data);
      setLoading(false);
    }
    fetchCommand();
  }, [id]);

  if (loading) return   <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
      <CircularProgress color="primary" size={48} thickness={5} />
    </Box>;
  if (!command) return <Typography align="center" color="#222831">Comando não encontrado.</Typography>;

  return (
    <Box maxWidth={500} mx="auto" bgcolor="#fff" p={4} borderRadius={2} boxShadow={2}>
      <Typography variant="h5" fontWeight={700} mb={2} color="#222831" align="center">{command.command}</Typography>
      <Divider sx={{ mb: 2 }} />
      <Typography mb={1} color="#222831"><b>Status:</b> {command.status}</Typography>
      <Typography mb={1} color="#222831"><b>Dispositivo:</b> {command.device?.name}</Typography>
      <Typography mb={1} color="#222831"><b>Usuário:</b> {command.user?.email}</Typography>
      <Typography mb={1} color="#222831"><b>Parâmetros:</b> {command.parameters}</Typography>
      <Typography mb={1} color="#222831"><b>Resultado:</b> {command.result}</Typography>
      <Typography mb={1} color="#222831"><b>Erro:</b> {command.error}</Typography>
      <Typography mb={1} color="#222831"><b>Auditado por:</b> {command.auditedBy}</Typography>
      <Typography mb={1} color="#222831"><b>Data de auditoria:</b> {command.auditTimestamp}</Typography>
      <Button variant="contained" color="primary" fullWidth sx={{ mt: 3, fontWeight: 700 }} onClick={() => router.push(`/device-commands/${id}/edit`)}>
        Editar
      </Button>
    </Box>
  );
}
