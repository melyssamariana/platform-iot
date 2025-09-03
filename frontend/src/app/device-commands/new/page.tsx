"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';

export default function DeviceCommandNewPage() {
  const [command, setCommand] = useState<any>({ command: '', parameters: '', status: 'pending' });
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/device-commands', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(command),
      });
      if (!res.ok) throw new Error('Erro ao criar comando');
      router.push('/device-commands');
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <Box maxWidth={500} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2}>
      <Typography variant="h4" fontWeight={700} mb={3} align="center">Novo Comando</Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              label="Comando"
              type="text"
              value={command.command}
              onChange={e => setCommand({ ...command, command: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Parâmetros"
              type="text"
              value={command.parameters}
              onChange={e => setCommand({ ...command, parameters: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel id="status-label">Status</InputLabel>
              <Select
                labelId="status-label"
                value={command.status}
                label="Status"
                onChange={e => setCommand({ ...command, status: e.target.value })}
              >
                <MenuItem value="pending">Pendente</MenuItem>
                <MenuItem value="sent">Enviado</MenuItem>
                <MenuItem value="executed">Executado</MenuItem>
                <MenuItem value="failed">Falhou</MenuItem>
              </Select>
            </FormControl>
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
