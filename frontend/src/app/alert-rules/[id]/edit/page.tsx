"use client";
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, Typography, TextField, Button, Select, MenuItem, FormControl, InputLabel, Switch, FormControlLabel, CircularProgress, Alert } from '@mui/material';

interface Device {
  id: string;
  name: string;
}

interface AlertRule {
  id: string;
  device?: Device;
  groupId?: string;
  dataType: string;
  condition: '>' | '<' | '=' | '>=' | '<=';
  value: number;
  action: 'email' | 'visual' | 'webhook';
  active: boolean;
  description?: string;
}

export default function EditAlertRulePage() {
  const params = useParams();
  const router = useRouter();
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rule, setRule] = useState<AlertRule | null>(null);

  // Extrai apenas o ID puro, ignorando /edit se presente
  const rawId = typeof params.id === 'string' ? params.id.replace(/\/edit$/, '')
    : Array.isArray(params.id) ? params.id[0] : '';

  useEffect(() => {
    async function fetchData() {
      const token = localStorage.getItem('token');
      const [devRes, ruleRes] = await Promise.all([
        fetch('http://localhost:3001/devices', { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`http://localhost:3001/alert-rules/${rawId}`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      const devData = await devRes.json();
      const ruleData = await ruleRes.json();
      setDevices(Array.isArray(devData) ? devData : []);
      setRule(ruleData);
      setLoading(false);
    }
    if (rawId) fetchData();
  }, [rawId]);

  const handleChange = (field: keyof AlertRule, value: any) => {
    if (!rule) return;
    setRule({ ...rule, [field]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError('');
    if (!rule?.dataType || !rule?.condition || rule.value === undefined || !rule?.action) {
      setError('Preencha todos os campos obrigatórios.');
      return;
    }
    setLoading(true);
    const token = localStorage.getItem('token');
    const body: any = {
      dataType: rule.dataType,
      condition: rule.condition,
      value: rule.value,
      action: rule.action,
      active: rule.active,
      description: rule.description,
      groupId: rule.groupId,
    };
    if (rule.device?.id) body.device = { id: rule.device.id };
    const res = await fetch(`http://localhost:3001/alert-rules/${rawId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      router.push('/alert-rules');
    } else {
      setError('Erro ao atualizar regra.');
    }
    setLoading(false);
  };

  if (loading || !rule) return <Box display="flex" justifyContent="center" alignItems="center" height="60vh"><CircularProgress /></Box>;

  return (
    <Box maxWidth={500} mx="auto" mt={4} sx={{ padding: 2, bgcolor: '#ffffff', borderRadius: 2 }}>
      <Typography variant="h5" fontWeight={700} mb={2}>Editar Regra de Alerta</Typography>
      <form onSubmit={handleSubmit}>
        <FormControl fullWidth margin="normal">
          <InputLabel>Dispositivo</InputLabel>
          <Select value={rule.device?.id || ''} label="Dispositivo" onChange={e => handleChange('device', devices.find(d => d.id === e.target.value))}>
            <MenuItem value=""><em>Nenhum</em></MenuItem>
            {devices.map(d => (
              <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField label="Grupo (opcional)" placeholder="ID do grupo" fullWidth margin="normal" value={rule.groupId || ''} onChange={e => handleChange('groupId', e.target.value)} />
        <TextField label="Tipo de Dado" placeholder="Ex: temperatura, umidade" fullWidth margin="normal" required value={rule.dataType} onChange={e => handleChange('dataType', e.target.value)} />
        <FormControl fullWidth margin="normal">
          <InputLabel>Condição</InputLabel>
          <Select value={rule.condition} label="Condição" onChange={e => handleChange('condition', e.target.value)} required>
            <MenuItem value=">">Maior que</MenuItem>
            <MenuItem value="<">Menor que</MenuItem>
            <MenuItem value="=">Igual a</MenuItem>
            <MenuItem value=">=">Maior ou igual</MenuItem>
            <MenuItem value="<=">Menor ou igual</MenuItem>
          </Select>
        </FormControl>
        <TextField label="Valor" type="number" placeholder="Valor de comparação" fullWidth margin="normal" required value={rule.value} onChange={e => handleChange('value', parseFloat(e.target.value))} />
        <FormControl fullWidth margin="normal">
          <InputLabel>Ação</InputLabel>
          <Select value={rule.action} label="Ação" onChange={e => handleChange('action', e.target.value)} required>
            <MenuItem value="email">Enviar e-mail</MenuItem>
            <MenuItem value="visual">Exibir alerta visual</MenuItem>
            <MenuItem value="webhook">Chamar webhook</MenuItem>
          </Select>
        </FormControl>
        <FormControlLabel control={<Switch checked={rule.active} onChange={e => handleChange('active', e.target.checked)} />} label="Ativa" />
        <TextField label="Descrição" placeholder="Breve descrição ou comentário" fullWidth margin="normal" multiline minRows={2} value={rule.description || ''} onChange={e => handleChange('description', e.target.value)} />
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button type="submit" variant="contained" color="primary" disabled={loading}>{loading ? <CircularProgress size={24} /> : 'Salvar Alterações'}</Button>
        </Box>
      </form>
    </Box>
  );
}
