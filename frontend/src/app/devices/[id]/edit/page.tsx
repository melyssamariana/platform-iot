"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, Button, Checkbox, CircularProgress, FormControlLabel, Grid, TextField, Typography } from '@mui/material';

export default function DeviceEditPage() {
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/devices/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(device),
      });
      if (!res.ok) throw new Error('Erro ao atualizar dispositivo');
      router.push(`/devices/${id}`);
    } catch (err: any) {
      setError(err.message);
    }
  }

  if (loading) return   <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
      <CircularProgress color="primary" size={48} thickness={5} />
    </Box>;
  if (!device) return <Typography align="center" color="error">Dispositivo não encontrado.</Typography>;

  return (
    <Box maxWidth={500} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2}>
      <Typography variant="h4" fontWeight={700} mb={3} align="center" sx={{color: '#222831!Important'}}>Editar Dispositivo</Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2} direction="column" alignItems="center" justifyContent="center">
          <Grid item xs={12} sx={{ width: '100%' }}>
            <TextField
              label="Nome"
              type="text"
              value={device.name}
              onChange={e => setDevice({ ...device, name: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12} sx={{ width: '100%' }}>
            <TextField
              label="Serial"
              type="text"
              value={device.serialNumber}
              onChange={e => setDevice({ ...device, serialNumber: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12} sx={{ width: '100%' }}>
            <TextField
              label="Tipo"
              type="text"
              value={device.type || ''}
              onChange={e => setDevice({ ...device, type: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sx={{ width: '100%' }}>
            <TextField
              label="Modelo"
              type="text"
              value={device.model || ''}
              onChange={e => setDevice({ ...device, model: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sx={{ width: '100%' }}>
            <TextField
              label="Firmware"
              type="text"
              value={device.firmwareVersion || ''}
              onChange={e => setDevice({ ...device, firmwareVersion: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sx={{ width: '100%' }}>
            <TextField
              label="Localização"
              type="text"
              value={device.location || ''}
              onChange={e => setDevice({ ...device, location: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sx={{ width: '100%' }}>
            <TextField
              label="Frequência de dados (s)"
              type="number"
              value={device.dataFrequency}
              onChange={e => setDevice({ ...device, dataFrequency: Number(e.target.value) })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sx={{ width: '100%' }}>
            <FormControlLabel
              control={<Checkbox checked={device.isActive} onChange={e => setDevice({ ...device, isActive: e.target.checked })} />}
              label="Ativo"
            />
          </Grid>
          {error && (
            <Grid item xs={12} sx={{ width: '100%' }}>
              <Typography color="error" variant="body2">{error}</Typography>
            </Grid>
          )}
          <Grid item xs={12} sx={{ width: '100%', mt: 4, display: 'flex', justifyContent: 'center' }}>
            <Button type="submit" variant="contained" color="primary" sx={{ fontWeight: 700, width: 200 }}>
              Salvar
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
