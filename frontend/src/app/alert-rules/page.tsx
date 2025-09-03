"use client";
import { useEffect, useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Menu, MenuItem, CircularProgress, TextField, Select, FormControl, InputLabel } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Link from 'next/link';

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
  createdAt?: string;
  updatedAt?: string;
}

export default function AlertRulesPage() {
  const [rules, setRules] = useState<AlertRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);
  const [filterDevice, setFilterDevice] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    async function fetchRules() {
      setLoading(true);
      const token = localStorage.getItem('token');
      const params = new URLSearchParams();
      if (filterDevice) params.append('deviceId', filterDevice);
      if (filterStatus) params.append('active', filterStatus);
      if (filterType) params.append('dataType', filterType);
      const res = await fetch(`http://localhost:3001/alert-rules?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setRules(Array.isArray(data) ? data : []);
      setLoading(false);
    }
    fetchRules();
  }, [filterDevice, filterStatus, filterType]);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Regras de Alerta</Typography>
        <IconButton component={Link} href="/alert-rules/new" color="primary" sx={{ fontSize: 32 }}>
          <AddCircleIcon fontSize="inherit" />
        </IconButton>
      </Box>
      <Box display="flex" gap={2} mb={2}>
        <TextField label="Dispositivo" value={filterDevice} onChange={e => setFilterDevice(e.target.value)} size="small" />
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Status</InputLabel>
          <Select native label="Status" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">Todos</option>
            <option value="true">Ativo</option>
            <option value="false">Inativo</option>
          </Select>
        </FormControl>
        <TextField label="Tipo de Dado" value={filterType} onChange={e => setFilterType(e.target.value)} size="small" />
      </Box>
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
          <CircularProgress color="primary" size={48} thickness={5} />
        </Box>
      ) : (
        <TableContainer component={Box} sx={{ bgcolor: '#fff', borderRadius: 2, boxShadow: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#dddddd' }}>
                <TableCell sx={{ fontWeight: 700 }}>Dispositivo</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Tipo</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Condição</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Valor</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Ação</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Descrição</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rules.map(rule => (
                <TableRow key={rule.id} hover sx={{ cursor: 'pointer' }} onClick={() => window.location.href = `/alert-rules/${rule.id}/edit`}>
                  <TableCell>{rule.device?.name || rule.groupId || '-'}</TableCell>
                  <TableCell>{rule.dataType}</TableCell>
                  <TableCell>{rule.condition}</TableCell>
                  <TableCell>{rule.value}</TableCell>
                  <TableCell>{rule.action}</TableCell>
                  <TableCell>{rule.active ? 'Ativo' : 'Inativo'}</TableCell>
                  <TableCell>{rule.description}</TableCell>
                  <TableCell>
                    <IconButton
                      onClick={e => {
                        e.stopPropagation();
                        setMenuAnchor(e.currentTarget);
                        setMenuId(rule.id);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                      anchorEl={menuAnchor}
                      open={menuId === rule.id && Boolean(menuAnchor)}
                      onClose={() => { setMenuAnchor(null); setMenuId(null); }}
                    >
                      <MenuItem component={Link} href={`/alert-rules/${rule.id}/edit`}>Editar</MenuItem>
                      <MenuItem component={Link} href={`/alert-rules/${rule.id}/delete`}>Excluir</MenuItem>
                    </Menu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
