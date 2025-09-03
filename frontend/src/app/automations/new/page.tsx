"use client";
import { useState } from 'react';
import { Box, Typography, TextField, Button, Switch, FormControlLabel, Chip, IconButton, Select, MenuItem, InputLabel, FormControl, Divider } from '@mui/material';
// Only one import for Grid should remain below
// Only one import for Grid should remain below
import Grid from '@mui/material/Grid';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useRouter } from 'next/navigation';

const triggerConditions = ['>', '<', '=', '>=', '<=', 'contains'];
const actionTypes = ['command', 'notification', 'script'];

export default function NewAutomationPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [active, setActive] = useState(true);
  const [priority, setPriority] = useState(1);
  const [delay, setDelay] = useState(0);
  const [triggers, setTriggers] = useState<any[]>([]);
  const [actions, setActions] = useState<any[]>([]);
  const [error, setError] = useState('');
  const router = useRouter();

  // Trigger fields
  const [triggerType, setTriggerType] = useState('');
  const [triggerCondition, setTriggerCondition] = useState('>');
  const [triggerValue, setTriggerValue] = useState('');
  const [triggerDeviceId, setTriggerDeviceId] = useState('');

  // Action fields
  const [actionType, setActionType] = useState('command');
  const [actionParams, setActionParams] = useState('');
  const [actionDeviceId, setActionDeviceId] = useState('');

  function addTrigger() {
    if (!triggerType || !triggerCondition || triggerValue === '') return;
    setTriggers([...triggers, { type: triggerType, condition: triggerCondition, value: triggerValue, deviceId: triggerDeviceId }]);
    setTriggerType(''); setTriggerCondition('>'); setTriggerValue(''); setTriggerDeviceId('');
  }

  function removeTrigger(idx: number) {
    setTriggers(triggers.filter((_, i) => i !== idx));
  }

  function addAction() {
    if (!actionType) return;
    setActions([...actions, { type: actionType, params: actionParams, deviceId: actionDeviceId }]);
    setActionType('command'); setActionParams(''); setActionDeviceId('');
  }

  function removeAction(idx: number) {
    setActions(actions.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setError('');
    if (!name || triggers.length === 0 || actions.length === 0) {
      setError('Preencha todos os campos obrigatórios e adicione pelo menos um gatilho e uma ação.');
      return;
    }
    const token = localStorage.getItem('token');
    const body = { name, description, active, priority, delay, triggers, actions };
    const res = await fetch('http://localhost:3001/automations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      router.push('/automations');
    } else {
      setError('Erro ao criar automação.');
    }
  }

  return (
    <Box maxWidth={600} mx="auto" mt={4} bgcolor="#fff" p={3} borderRadius={2} boxShadow={2}>
      <Typography variant="h5" fontWeight={700} mb={2}>Nova Automação</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Nome" fullWidth required value={name} onChange={e => setName(e.target.value)} margin="normal" />
        <TextField label="Descrição" fullWidth value={description} onChange={e => setDescription(e.target.value)} margin="normal" />
        <FormControlLabel control={<Switch checked={active} onChange={e => setActive(e.target.checked)} />} label="Ativa" />
        <Grid container spacing={2} sx={{ mt: 1, mb: 2 }}>
          <Grid item xs={6}><TextField label="Prioridade" type="number" value={priority} onChange={e => setPriority(Number(e.target.value))} fullWidth /></Grid>
          <Grid item xs={6}><TextField label="Delay (s)" type="number" value={delay} onChange={e => setDelay(Number(e.target.value))} fullWidth /></Grid>
        </Grid>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle1" fontWeight={700} mb={1}>Gatilhos (Triggers)</Typography>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={3}><TextField label="Tipo" value={triggerType} onChange={e => setTriggerType(e.target.value)} fullWidth /></Grid>
          <Grid item xs={3}>
            <FormControl fullWidth>
              <InputLabel>Condição</InputLabel>
              <Select value={triggerCondition} label="Condição" onChange={e => setTriggerCondition(e.target.value)}>
                {triggerConditions.map(cond => <MenuItem key={cond} value={cond}>{cond}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={3}><TextField label="Valor" value={triggerValue} onChange={e => setTriggerValue(e.target.value)} fullWidth /></Grid>
          <Grid item xs={2}><TextField label="Dispositivo" value={triggerDeviceId} onChange={e => setTriggerDeviceId(e.target.value)} fullWidth /></Grid>
          <Grid item xs={1}><IconButton color="primary" onClick={addTrigger}><AddCircleIcon /></IconButton></Grid>
        </Grid>
        <Box mt={1} mb={2}>
          {triggers.map((t, i) => (
            <Chip key={i} label={t.type + ' ' + t.condition + ' ' + t.value} onDelete={() => removeTrigger(i)} sx={{ mr: 1, mb: 1 }} />
          ))}
        </Box>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle1" fontWeight={700} mb={1}>Ações</Typography>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={3}>
            <FormControl fullWidth>
              <InputLabel>Tipo</InputLabel>
              <Select value={actionType} label="Tipo" onChange={e => setActionType(e.target.value)}>
                {actionTypes.map(type => <MenuItem key={type} value={type}>{type}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6}><TextField label="Parâmetros" value={actionParams} onChange={e => setActionParams(e.target.value)} fullWidth /></Grid>
          <Grid item xs={2}><TextField label="Dispositivo" value={actionDeviceId} onChange={e => setActionDeviceId(e.target.value)} fullWidth /></Grid>
          <Grid item xs={1}><IconButton color="primary" onClick={addAction}><AddCircleIcon /></IconButton></Grid>
        </Grid>
        <Box mt={1} mb={2}>
          {actions.map((a, i) => (
            <Chip key={i} label={a.type + (a.deviceId ? ' (' + a.deviceId + ')' : '')} onDelete={() => removeAction(i)} sx={{ mr: 1, mb: 1 }} />
          ))}
        </Box>
        {error && <Typography color="error" mt={2}>{error}</Typography>}
        <Box mt={3} display="flex" justifyContent="flex-end">
          <Button type="submit" variant="contained" color="primary" sx={{ fontWeight: 700 }}>Criar Automação</Button>
        </Box>
      </form>
    </Box>
  );
}
