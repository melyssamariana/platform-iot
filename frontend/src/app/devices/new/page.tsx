"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Checkbox, FormControlLabel, Grid, TextField, Typography } from '@mui/material';

export default function DeviceNewPage() {
  const [device, setDevice] = useState<any>({ name: '', serialNumber: '', type: '', model: '', firmwareVersion: '', location: '', dataFrequency: 60, isActive: true });
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(device),
      });
      if (!res.ok) throw new Error('Erro ao criar dispositivo');
      router.push('/devices');
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <Box maxWidth={500} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2} display="flex" flexDirection="column" alignItems="center">
      <Typography variant="h4" fontWeight={700} mb={3} align="center" color="#222831">Novo Dispositivo</Typography>
      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={12}>
            <TextField
              label="Nome"
              type="text"
              value={device.name}
              onChange={e => setDevice({ ...device, name: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Serial"
              type="text"
              value={device.serialNumber}
              onChange={e => setDevice({ ...device, serialNumber: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Tipo"
              type="text"
              value={device.type}
              onChange={e => setDevice({ ...device, type: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Modelo"
              type="text"
              value={device.model}
              onChange={e => setDevice({ ...device, model: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Firmware"
              type="text"
              value={device.firmwareVersion}
              onChange={e => setDevice({ ...device, firmwareVersion: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Localização"
              type="text"
              value={device.location}
              onChange={e => setDevice({ ...device, location: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Frequência de dados (s)"
              type="number"
              value={device.dataFrequency}
              onChange={e => setDevice({ ...device, dataFrequency: Number(e.target.value) })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel
              control={<Checkbox checked={device.isActive} onChange={e => setDevice({ ...device, isActive: e.target.checked })} />}
              label={<span style={{ color: '#222831', fontWeight: 500 }}>Ativo</span>}
            />
          </Grid>
          {error && (
            <Grid item xs={12}>
              <Typography color="error" variant="body2">{error}</Typography>
            </Grid>
          )}
        </Grid>
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ fontWeight: 700, mt: 3 }}>
          Criar
        </Button>
      </form>
    </Box>
  );
}
