'use client';

import { useEffect, useState } from 'react';
import { Box, Card, CardContent, Typography, Grid, Avatar, Chip, CircularProgress } from '@mui/material';
import { People, ShoppingBag, Star, Inventory } from '@mui/icons-material';
import axios from 'axios';

interface Stats { totalUsers: number; totalProducts: number; avgRating: number; totalStock: number; }

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    Promise.all([
      axios.get('https://dummyjson.com/users?limit=1'),
      axios.get('https://dummyjson.com/products?limit=1'),
    ]).then(([u, p]) => {
      setStats({ totalUsers: u.data.total, totalProducts: p.data.total, avgRating: 4.2, totalStock: 9824 });
    });
  }, []);

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers, icon: <People />, color: '#1a237e', bg: '#e8eaf6' },
    { label: 'Total Products', value: stats?.totalProducts, icon: <ShoppingBag />, color: '#e65100', bg: '#fff3e0' },
    { label: 'Avg. Rating', value: stats?.avgRating?.toFixed(1), icon: <Star />, color: '#2e7d32', bg: '#e8f5e9' },
    { label: 'Total Stock', value: stats?.totalStock?.toLocaleString(), icon: <Inventory />, color: '#6a1b9a', bg: '#f3e5f5' },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>Welcome back 👋</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Here&apos;s what&apos;s happening today.</Typography>
      <Grid container spacing={3}>
        {cards.map((c) => (
          <Grid key={c.label} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Card>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ background: c.bg, color: c.color, width: 52, height: 52 }}>{c.icon}</Avatar>
                <Box>
                  <Typography color="text.secondary" variant="body2">{c.label}</Typography>
                  {stats ? <Typography variant="h5" sx={{ fontWeight: 700 }}>{c.value}</Typography> : <CircularProgress size={20} />}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: 4 }}>
        <Card><CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Tech Stack</Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip label="Next.js 16 App Router" color="primary" variant="outlined" />
            <Chip label="Zustand State" color="secondary" variant="outlined" />
            <Chip label="MUI v9" color="success" variant="outlined" />
            <Chip label="NextAuth.js" color="warning" variant="outlined" />
            <Chip label="DummyJSON API" color="info" variant="outlined" />
          </Box>
        </CardContent></Card>
      </Box>
    </Box>
  );
}
