"use client";
import { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, CardContent, CircularProgress } from "@mui/material";
import { useParams } from "next/navigation";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function DashboardPage() {
  const { id: userId } = useParams();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3001/dashboard/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setStats(data);
      setLoading(false);
    }
    fetchStats();
  }, [userId]);

  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
      <CircularProgress color="primary" size={48} thickness={5} />
    </Box>
  );

  if (!stats) return <Typography align="center" color="error">Erro ao carregar dados.</Typography>;

  return (
    <Box sx={{ px: 8, py: 4 }}>
      <Typography variant="h4" color="#fff" fontWeight={700} mb={4} align="center">Dashboard</Typography>
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: "#222831", color: "#fff" }}>
            <CardContent>
              <Typography variant="h6">Dispositivos</Typography>
              <Typography variant="h3" fontWeight={700}>{stats.totalDevices}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: "#222831", color: "#fff" }}>
            <CardContent>
              <Typography variant="h6">Online</Typography>
              <Typography variant="h3" fontWeight={700}>{stats.onlineDevices}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: "#222831", color: "#fff" }}>
            <CardContent>
              <Typography variant="h6">Offline</Typography>
              <Typography variant="h3" fontWeight={700}>{stats.offlineDevices}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Grid container spacing={4} mt={2} justifyContent="center">
        <Grid item xs={12} md={6}>
          <Card sx={{ bgcolor: "#fff" }}>
            <CardContent>
              <Typography variant="h6" color="#222831">Dispositivos por Status</Typography>
              <Pie
                data={{
                  labels: ["Online", "Offline", "Erro", "Manutenção"],
                  datasets: [
                    {
                      data: [stats.onlineDevices, stats.offlineDevices, stats.errorDevices, stats.maintenanceDevices],
                      backgroundColor: ["#4caf50", "#f44336", "#ff9800", "#2196f3"],
                    },
                  ],
                }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ bgcolor: "#fff" }}>
            <CardContent>
              <Typography variant="h6" color="#222831">Leituras Recentes</Typography>
              <Bar
                data={{
                  labels: stats.recentReadings.map((r: any) => r.deviceName),
                  datasets: [
                    {
                      label: "Leituras",
                      data: stats.recentReadings.map((r: any) => r.value),
                      backgroundColor: "#222831",
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: {
                    legend: { display: false },
                  },
                }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
