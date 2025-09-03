"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Box, CircularProgress } from "@mui/material";

export default function DeviceCommandEditPage() {
  const { id } = useParams();
  const [command, setCommand] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    async function fetchCommand() {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3001/device-commands/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCommand(data);
      setLoading(false);
    }
    fetchCommand();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3001/device-commands/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(command),
      });
      if (!res.ok) throw new Error("Erro ao atualizar comando");
      router.push(`/device-commands/${id}`);
    } catch (err: any) {
      setError(err.message);
    }
  }

  if (loading)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="60vh"
      >
        <CircularProgress color="primary" size={48} thickness={5} />
      </Box>
    );
  if (!command) return <div>Comando não encontrado.</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Editar Comando</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          value={command.command}
          onChange={(e) => setCommand({ ...command, command: e.target.value })}
          placeholder="Comando"
          className="border px-4 py-2 rounded"
          required
        />
        <input
          type="text"
          value={command.parameters || ""}
          onChange={(e) =>
            setCommand({ ...command, parameters: e.target.value })
          }
          placeholder="Parâmetros"
          className="border px-4 py-2 rounded"
        />
        <select
          value={command.status}
          onChange={(e) => setCommand({ ...command, status: e.target.value })}
          className="border px-4 py-2 rounded"
        >
          <option value="pending">Pendente</option>
          <option value="sent">Enviado</option>
          <option value="executed">Executado</option>
          <option value="failed">Falhou</option>
        </select>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700"
        >
          Salvar
        </button>
      </form>
    </div>
  );
}
