"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Grid, TextField, Typography } from '@mui/material';

export default function DeviceDataNewPage() {
  const [data, setData] = useState<any>({ deviceId: '', timestamp: '', data: {} });
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/device-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Erro ao criar dado');
      router.push('/device-data');
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <Box maxWidth={500} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2}>
      <Typography variant="h4" fontWeight={700} mb={3} align="center">Novo Dado do Dispositivo</Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              label="ID do Dispositivo"
              type="text"
              value={data.deviceId}
              onChange={e => setData({ ...data, deviceId: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Timestamp"
              type="datetime-local"
              value={data.timestamp}
              onChange={e => setData({ ...data, timestamp: e.target.value })}
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Dados (JSON)"
              multiline
              minRows={6}
              value={JSON.stringify(data.data, null, 2)}
              onChange={e => {
                try {
                  setData({ ...data, data: JSON.parse(e.target.value) });
                } catch {
                  setError('JSON inválido');
                }
              }}
              fullWidth
              required
            />
          </Grid>
          {error && (
            <Grid item xs={12}>
              <Typography color="error" variant="body2">{error}</Typography>
            </Grid>
          )}
          <Grid item xs={12}>
            <Button type="submit" variant="contained" color="primary" fullWidth sx={{ fontWeight: 700 }}>
              Criar
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
