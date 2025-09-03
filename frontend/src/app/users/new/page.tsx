"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Checkbox, FormControl, FormControlLabel, Grid, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';

export default function UserNewPage() {
  const [user, setUser] = useState<any>({ email: '', name: '', role: 'user', isActive: true });
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error('Erro ao criar usuário');
      router.push('/users');
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <Box maxWidth={500} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2}>
      <Typography variant="h4" fontWeight={700} mb={3} align="center">Novo Usuário</Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              label="Email"
              type="email"
              value={user.email}
              onChange={e => setUser({ ...user, email: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Nome"
              type="text"
              value={user.name}
              onChange={e => setUser({ ...user, name: e.target.value })}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Senha"
              type="password"
              value={user.password || ''}
              onChange={e => setUser({ ...user, password: e.target.value })}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel id="role-label">Papel</InputLabel>
              <Select
                labelId="role-label"
                value={user.role}
                label="Papel"
                onChange={e => setUser({ ...user, role: e.target.value })}
              >
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="user">Usuário</MenuItem>
                <MenuItem value="manager">Gerente</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel
              control={<Checkbox checked={user.isActive} onChange={e => setUser({ ...user, isActive: e.target.checked })} />}
              label="Ativo"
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
