"use client";
import { useEffect, useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Menu, MenuItem, CircularProgress, Switch, Chip, Button } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Link from 'next/link';

interface Automation {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  priority: number;
  delay: number;
  triggers: any[];
  actions: any[];
}

export default function AutomationsPage() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAutomations() {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/automations', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAutomations(Array.isArray(data) ? data : []);
      setLoading(false);
    }
    fetchAutomations();
  }, []);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>Automations</Typography>
        <IconButton component={Link} href="/automations/new" color="primary" sx={{ fontSize: 32 }}>
          <AddCircleIcon fontSize="inherit" />
        </IconButton>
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
                <TableCell sx={{ fontWeight: 700 }}>Nome</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Prioridade</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Delay</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Triggers</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Ações</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {automations.map(auto => (
                <TableRow key={auto.id} hover sx={{ cursor: 'pointer' }} onClick={() => window.location.href = `/automations/${auto.id}/edit`}>
                  <TableCell>{auto.name}</TableCell>
                  <TableCell>
                    <Switch checked={auto.active} disabled />
                  </TableCell>
                  <TableCell>{auto.priority}</TableCell>
                  <TableCell>{auto.delay}s</TableCell>
                  <TableCell>
                    {auto.triggers?.map((t, i) => (
                      <Chip key={i} label={t.type + ' ' + t.condition + ' ' + t.value} size="small" sx={{ mr: 0.5 }} />
                    ))}
                  </TableCell>
                  <TableCell>
                    {auto.actions?.map((a, i) => (
                      <Chip key={i} label={a.type} size="small" sx={{ mr: 0.5 }} />
                    ))}
                  </TableCell>
                  <TableCell>
                    <IconButton
                      onClick={e => {
                        e.stopPropagation();
                        setMenuAnchor(e.currentTarget);
                        setMenuId(auto.id);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                      anchorEl={menuAnchor}
                      open={menuId === auto.id && Boolean(menuAnchor)}
                      onClose={() => { setMenuAnchor(null); setMenuId(null); }}
                    >
                      <MenuItem component={Link} href={`/automations/${auto.id}/edit`}>Editar</MenuItem>
                      <MenuItem component={Link} href={`/automations/${auto.id}/delete`}>Excluir</MenuItem>
                      <MenuItem component={Link} href={`/automations/${auto.id}/duplicate`}>Duplicar</MenuItem>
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
