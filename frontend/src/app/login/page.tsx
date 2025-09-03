"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Grid, TextField, Typography } from '@mui/material';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:3001/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error('Credenciais inválidas');
      const { token } = await res.json();
      localStorage.setItem('token', token);
      router.push('/devices');
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <Box maxWidth={400} mx="auto" bgcolor="white" p={4} borderRadius={2} boxShadow={2} display="flex" flexDirection="column" alignItems="center">
      <img src="/logo-cerise.png" alt="Logo" style={{ height: 48, marginBottom: 32 }} />
      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={12}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Senha"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              fullWidth
              required
            />
          </Grid>
          {error && (
            <Grid item xs={12}>
              <Typography color="error" variant="body2">{error}</Typography>
            </Grid>
          )}
        </Grid>
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ fontWeight: 700, mt: 3 }}>
          Entrar
        </Button>
      </form>
    </Box>
  );
}
