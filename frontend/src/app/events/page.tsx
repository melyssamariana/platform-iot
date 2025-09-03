"use client";
import { useState, useEffect } from "react";
import { Box, Typography, Chip, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, TextField, Button, Checkbox, Tooltip, FormControl, InputLabel } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import InfoIcon from "@mui/icons-material/Info";
import ReportIcon from "@mui/icons-material/Report";

const severityColors = {
  info: "#2196f3",
  warning: "#ff9800",
  error: "#f44336",
  critical: "#d32f2f",
};
const typeIcons: Record<string, JSX.Element> = {
  battery_low: <WarningIcon color="warning" />,
  device_disconnected: <ErrorIcon color="error" />,
  threshold_exceeded: <ReportIcon color="error" />,
  custom: <InfoIcon color="info" />,
};

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ type: '', severity: '', deviceId: '', startDate: '', endDate: '' });
  const [selected, setSelected] = useState<string | null>(null);
  const [unackCount, setUnackCount] = useState(0);

  useEffect(() => {
    fetchEvents();
    fetchUnackCount();
  }, [filters]);

  async function fetchEvents() {
    setLoading(true);
    const params = new URLSearchParams(Object.entries(filters).filter(([_, v]) => v));
    const res = await fetch(`http://localhost:3001/logs?${params}`);
    setEvents(res.ok ? await res.json() : []);
    setLoading(false);
  }

  async function fetchUnackCount() {
    const res = await fetch('http://localhost:3001/logs/unacknowledged/count');
    const data = await res.json();
    setUnackCount(data.count);
  }

  async function acknowledge(id: string, value: boolean) {
    await fetch(`http://localhost:3001/logs/${id}/acknowledge`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ acknowledged: value }),
    });
    fetchEvents();
    fetchUnackCount();
  }

  async function deleteEvent(id: string) {
    await fetch(`http://localhost:3001/logs/${id}`, { method: 'DELETE' });
    fetchEvents();
    fetchUnackCount();
  }

  return (
    <Box maxWidth={1100} mx="auto" mt={4}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={700}>Eventos Importantes</Typography>
        <Button variant="contained" color="primary" href="/events/new" sx={{ fontWeight: 700 }}>Novo Evento</Button>
      </Box>
      <Box display="flex" gap={2} mb={2} flexWrap="wrap">
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Tipo</InputLabel>
          <Select value={filters.type} label="Tipo" onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
            <MenuItem value="">Todos</MenuItem>
            <MenuItem value="battery_low">Bateria Baixa</MenuItem>
            <MenuItem value="device_disconnected">Desconectado</MenuItem>
            <MenuItem value="threshold_exceeded">Fora do Padrão</MenuItem>
            <MenuItem value="custom">Customizado</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Severidade</InputLabel>
          <Select value={filters.severity} label="Severidade" onChange={e => setFilters(f => ({ ...f, severity: e.target.value }))}>
            <MenuItem value="">Todas</MenuItem>
            <MenuItem value="info">Info</MenuItem>
            <MenuItem value="warning">Aviso</MenuItem>
            <MenuItem value="error">Erro</MenuItem>
            <MenuItem value="critical">Crítico</MenuItem>
          </Select>
        </FormControl>
        <TextField label="Dispositivo" value={filters.deviceId} onChange={e => setFilters(f => ({ ...f, deviceId: e.target.value }))} sx={{ minWidth: 120 }} />
        <TextField label="Data Inicial" type="date" InputLabelProps={{ shrink: true }} value={filters.startDate} onChange={e => setFilters(f => ({ ...f, startDate: e.target.value }))} sx={{ minWidth: 120 }} />
        <TextField label="Data Final" type="date" InputLabelProps={{ shrink: true }} value={filters.endDate} onChange={e => setFilters(f => ({ ...f, endDate: e.target.value }))} sx={{ minWidth: 120 }} />
        <Button variant="outlined" onClick={fetchEvents}>Filtrar</Button>
        <Chip label={`Não reconhecidos: ${unackCount}`} color={unackCount > 0 ? "error" : "default"} sx={{ fontWeight: 700 }} />
      </Box>
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Tipo</TableCell>
              <TableCell>Mensagem</TableCell>
              <TableCell>Dispositivo</TableCell>
              <TableCell>Severidade</TableCell>
              <TableCell>Data/Hora</TableCell>
              <TableCell>Reconhecido</TableCell>
              <TableCell>Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {events.map(ev => (
              <TableRow key={ev.id} hover selected={selected === ev.id} onClick={() => setSelected(ev.id)}>
                <TableCell>{typeIcons[ev.type] || <InfoIcon color="disabled" />}</TableCell>
                <TableCell>{ev.message}</TableCell>
                <TableCell>{ev.device?.name || ev.device?.id || '-'}</TableCell>
                <TableCell>
                  <Chip label={ev.severity} sx={{ bgcolor: severityColors[ev.severity], color: '#fff', fontWeight: 700 }} />
                </TableCell>
                <TableCell>{new Date(ev.timestamp).toLocaleString()}</TableCell>
                <TableCell>
                  <Checkbox checked={ev.acknowledged} onChange={e => acknowledge(ev.id, e.target.checked)} color="success" />
                </TableCell>
                <TableCell>
                  <Tooltip title="Excluir">
                    <IconButton color="error" onClick={e => { e.stopPropagation(); deleteEvent(ev.id); }}><DeleteIcon /></IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {selected && (
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="subtitle1" fontWeight={700}>Detalhes do Evento</Typography>
          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all', background: '#f5f5f5', padding: 12, borderRadius: 6 }}>
            {JSON.stringify(events.find(ev => ev.id === selected), null, 2)}
          </pre>
          <Button variant="outlined" onClick={() => setSelected(null)}>Fechar</Button>
        </Paper>
      )}
    </Box>
  );
}
