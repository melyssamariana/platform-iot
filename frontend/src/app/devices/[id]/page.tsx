"use client";
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function DeviceViewPage() {
  const { id } = useParams();
  const [device, setDevice] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchDevice() {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/devices/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDevice(data);
      setLoading(false);
    }
    fetchDevice();
  }, [id]);

  if (loading) return   <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
      <CircularProgress color="primary" size={48} thickness={5} />
    </Box>;
  if (!device) return <Typography align="center" color="error">Dispositivo não encontrado.</Typography>;

  return (
    <Box maxWidth={500} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2}>
      <Typography variant="h4" fontWeight={700} mb={3} align="center">{device.name}</Typography>
      <Typography mb={1}><b>Serial:</b> {device.serialNumber}</Typography>
      <Typography mb={1}><b>Tipo:</b> {device.type}</Typography>
      <Typography mb={1}><b>Modelo:</b> {device.model}</Typography>
      <Typography mb={1}><b>Firmware:</b> {device.firmwareVersion}</Typography>
      <Typography mb={1}><b>Localização:</b> {device.location}</Typography>
      <Typography mb={1}><b>Status:</b> {device.status}</Typography>
      <Typography mb={1}><b>Última comunicação:</b> {device.lastCommunication}</Typography>
      <Typography mb={1}><b>Frequência de dados:</b> {device.dataFrequency} segundos</Typography>
      <Typography mb={2}><b>Ativo:</b> {device.isActive ? 'Sim' : 'Não'}</Typography>
      <Button variant="contained" color="primary" sx={{ fontWeight: 700, mt: 2 }} onClick={() => router.push(`/devices/${id}/edit`)}>
        Editar
      </Button>
    </Box>
  );
}
