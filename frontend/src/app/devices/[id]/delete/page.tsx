"use client";
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function DeviceDeletePage() {
  const { id } = useParams();
  const [device, setDevice] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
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

  async function handleDelete() {
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/devices/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erro ao excluir dispositivo');
      router.push('/devices');
    } catch (err: any) {
      setError(err.message);
    }
  }

  if (loading) return   <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
      <CircularProgress color="primary" size={48} thickness={5} />
    </Box>;
  if (!device) return <Typography align="center" color="error">Dispositivo não encontrado.</Typography>;

  return (
    <Box maxWidth={500} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2} textAlign="center">
      <Typography variant="h5" fontWeight={700} mb={2}>Excluir Dispositivo</Typography>
      <Typography mb={3}>Tem certeza que deseja excluir o dispositivo <b>{device.name}</b>?</Typography>
      {error && <Typography color="error" variant="body2" mb={2}>{error}</Typography>}
      <Button variant="contained" color="error" onClick={handleDelete} sx={{ fontWeight: 700, mr: 2 }}>Excluir</Button>
      <Button variant="outlined" color="primary" onClick={() => router.push(`/devices/${id}`)}>Cancelar</Button>
    </Box>
  );
}
