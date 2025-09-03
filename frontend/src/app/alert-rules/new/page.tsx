"use client";
import { useState, useEffect } from 'react';
import { Box, Typography, TextField, Button, Select, MenuItem, FormControl, InputLabel, Switch, FormControlLabel, CircularProgress, Alert } from '@mui/material';
import { useRouter } from 'next/navigation';

interface Device {
  id: string;
  name: string;
}

export default function NewAlertRulePage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [deviceId, setDeviceId] = useState('');
  const [groupId, setGroupId] = useState('');
  const [dataType, setDataType] = useState('');
  const [condition, setCondition] = useState('>');
  const [value, setValue] = useState('');
  const [action, setAction] = useState('email');
  const [active, setActive] = useState(true);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function fetchDevices() {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/devices', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDevices(Array.isArray(data) ? data : []);
    }
    fetchDevices();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError('');
    if (!dataType || !condition || !value || !action) {
      setError('Preencha todos os campos obrigatórios.');
      return;
    }
    setLoading(true);
    const token = localStorage.getItem('token');
    const body: any = {
      dataType,
      condition,
      value: parseFloat(value),
      action,
      active,
      description,
    };
    if (deviceId) body.device = { id: deviceId };
    if (groupId) body.groupId = groupId;
    const res = await fetch('http://localhost:3001/alert-rules', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      router.push('/alert-rules');
    } else {
      setError('Erro ao criar regra.');
    }
    setLoading(false);
  };

  return (
    <Box maxWidth={500} mx="auto" mt={4} sx={{ padding: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
      <Typography variant="h5" fontWeight={700} mb={2}>Nova Regra de Alerta</Typography>
      <form onSubmit={handleSubmit}>
        <FormControl fullWidth margin="normal">
          <InputLabel>Dispositivo</InputLabel>
          <Select value={deviceId} label="Dispositivo" onChange={e => setDeviceId(e.target.value)}>
            <MenuItem value=""><em>Nenhum</em></MenuItem>
            {devices.map(d => (
              <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField label="Grupo (opcional)" fullWidth margin="normal" value={groupId} onChange={e => setGroupId(e.target.value)} />
        <TextField label="Tipo de Dado" fullWidth margin="normal" required value={dataType} onChange={e => setDataType(e.target.value)} />
        <FormControl fullWidth margin="normal">
          <InputLabel>Condição</InputLabel>
          <Select value={condition} label="Condição" onChange={e => setCondition(e.target.value)} required>
            <MenuItem value=">">Maior que</MenuItem>
            <MenuItem value="<">Menor que</MenuItem>
            <MenuItem value="=">Igual a</MenuItem>
            <MenuItem value=">=">Maior ou igual</MenuItem>
            <MenuItem value="<=">Menor ou igual</MenuItem>
          </Select>
        </FormControl>
        <TextField label="Valor" type="number" fullWidth margin="normal" required value={value} onChange={e => setValue(e.target.value)} />
        <FormControl fullWidth margin="normal">
          <InputLabel>Ação</InputLabel>
          <Select value={action} label="Ação" onChange={e => setAction(e.target.value)} required>
            <MenuItem value="email">Enviar e-mail</MenuItem>
            <MenuItem value="visual">Exibir alerta visual</MenuItem>
            <MenuItem value="webhook">Chamar webhook</MenuItem>
          </Select>
        </FormControl>
        <FormControlLabel control={<Switch checked={active} onChange={e => setActive(e.target.checked)} />} label="Ativa" />
        <TextField label="Descrição" fullWidth margin="normal" multiline minRows={2} value={description} onChange={e => setDescription(e.target.value)} />
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button type="submit" variant="contained" color="primary" disabled={loading}>{loading ? <CircularProgress size={24} /> : 'Criar Regra'}</Button>
        </Box>
      </form>
    </Box>
  );
}
