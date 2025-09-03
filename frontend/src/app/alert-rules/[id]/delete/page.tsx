"use client";
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, Typography, Button, CircularProgress, Alert } from '@mui/material';

export default function DeleteAlertRulePage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rule, setRule] = useState<any>(null);

  useEffect(() => {
    async function fetchRule() {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/alert-rules/${params.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setRule(data);
    }
    fetchRule();
  }, [params.id]);

  const handleDelete = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('token');
    const res = await fetch(`http://localhost:3001/alert-rules/${params.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      router.push('/alert-rules');
    } else {
      setError('Erro ao excluir regra.');
    }
    setLoading(false);
  };

  if (!rule) return <Box display="flex" justifyContent="center" alignItems="center" height="60vh"><CircularProgress /></Box>;

  return (
    <Box maxWidth={500} mx="auto" mt={4}>
      <Typography variant="h5" fontWeight={700} mb={2}>Excluir Regra de Alerta</Typography>
      <Typography mb={2}>Tem certeza que deseja excluir a regra <b>{rule.dataType}</b> ({rule.condition} {rule.value})?</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box display="flex" gap={2} justifyContent="flex-end">
        <Button variant="outlined" color="primary" onClick={() => router.push('/alert-rules')}>Cancelar</Button>
        <Button variant="contained" color="error" onClick={handleDelete} disabled={loading}>{loading ? <CircularProgress size={24} /> : 'Excluir'}</Button>
      </Box>
    </Box>
  );
}
