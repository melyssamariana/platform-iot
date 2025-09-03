"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Box, Typography, TextField, Button, Select, MenuItem, FormControl, InputLabel, Chip } from "@mui/material";

const eventTypes = [
  { value: "battery_low", label: "Bateria Baixa" },
  { value: "device_disconnected", label: "Desconectado" },
  { value: "threshold_exceeded", label: "Fora do Padrão" },
  { value: "custom", label: "Customizado" },
];
const severities = [
  { value: "info", label: "Info" },
  { value: "warning", label: "Aviso" },
  { value: "error", label: "Erro" },
  { value: "critical", label: "Crítico" },
];

export default function EditEventPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [event, setEvent] = useState<any>(null);
  const [deviceId, setDeviceId] = useState("");
  const [type, setType] = useState("");
  const [severity, setSeverity] = useState("");
  const [message, setMessage] = useState("");
  const [data, setData] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  async function fetchEvent() {
    const res = await fetch(`http://localhost:3001/logs/${id}`);
    if (res.ok) {
      const ev = await res.json();
      setEvent(ev);
      setDeviceId(ev.device?.id || "");
      setType(ev.type);
      setSeverity(ev.severity);
      setMessage(ev.message);
      setData(ev.data ? JSON.stringify(ev.data, null, 2) : "");
      setAcknowledged(ev.acknowledged);
    }
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    if (!type || !severity || !message) {
      setError("Preencha os campos obrigatórios.");
      return;
    }
    let parsedData = undefined;
    if (data) {
      try {
        parsedData = JSON.parse(data);
      } catch {
        setError("Dados adicionais devem ser um JSON válido.");
        return;
      }
    }
    const body = { device: deviceId ? { id: deviceId } : undefined, type, severity, message, data: parsedData, acknowledged };
    const res = await fetch(`http://localhost:3001/logs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      setSuccess(true);
      router.push("/events");
    } else {
      setError("Erro ao editar evento.");
    }
  }

  if (!event) return <Box p={4}>Carregando...</Box>;

  return (
    <Box maxWidth={500} mx="auto" mt={4} bgcolor="#fff" p={3} borderRadius={2} boxShadow={2}>
      <Typography variant="h6" fontWeight={700} mb={2}>Editar Evento/Log</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="ID do Dispositivo" value={deviceId} onChange={e => setDeviceId(e.target.value)} fullWidth margin="normal" />
        <FormControl fullWidth margin="normal">
          <InputLabel>Tipo</InputLabel>
          <Select value={type} label="Tipo" onChange={e => setType(e.target.value)} required>
            {eventTypes.map(t => <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl fullWidth margin="normal">
          <InputLabel>Severidade</InputLabel>
          <Select value={severity} label="Severidade" onChange={e => setSeverity(e.target.value)} required>
            {severities.map(s => <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>)}
          </Select>
        </FormControl>
        <TextField label="Mensagem" value={message} onChange={e => setMessage(e.target.value)} fullWidth margin="normal" required />
        <TextField label="Dados Adicionais (JSON)" value={data} onChange={e => setData(e.target.value)} fullWidth margin="normal" multiline minRows={2} />
        <FormControl fullWidth margin="normal">
          <InputLabel>Reconhecido</InputLabel>
          <Select value={acknowledged ? "sim" : "nao"} label="Reconhecido" onChange={e => setAcknowledged(e.target.value === "sim")}> 
            <MenuItem value="sim">Sim</MenuItem>
            <MenuItem value="nao">Não</MenuItem>
          </Select>
        </FormControl>
        {error && <Typography color="error" mt={2}>{error}</Typography>}
        {success && <Chip label="Evento editado!" color="success" sx={{ mt: 2 }} />}
        <Box mt={3} display="flex" justifyContent="flex-end">
          <Button type="submit" variant="contained" color="primary" sx={{ fontWeight: 700 }}>Salvar Alterações</Button>
        </Box>
      </form>
    </Box>
  );
}
