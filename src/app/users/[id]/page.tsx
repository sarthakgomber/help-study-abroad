'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import {
  Box, Typography, Avatar, Chip, Grid, Card, CardContent,
  Button, CircularProgress, Divider,
} from '@mui/material';
import { ArrowBack, Email, Phone, Business, LocationOn, Cake, Bloodtype } from '@mui/icons-material';
import { User } from '@/types';

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, py: 1.5 }}>
      <Box sx={{ color: 'primary.main', mt: 0.3 }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary">{label}</Typography>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>{value}</Typography>
      </Box>
    </Box>
  );
}

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://dummyjson.com/users/${id}`).then((r) => {
      setUser(r.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress /></Box>;
  if (!user) return <Typography>User not found</Typography>;

  return (
    <Box>
      <Button startIcon={<ArrowBack />} onClick={() => router.push('/users')} sx={{ mb: 3 }}>
        Back to Users
      </Button>

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Avatar src={user.image} sx={{ width: 100, height: 100, mx: 'auto', mb: 2, border: '4px solid #e8eaf6' }} />
              <Typography variant="h5">{user.firstName} {user.lastName}</Typography>
              <Typography color="text.secondary" sx={{ mb: 1 }}>@{user.username}</Typography>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Chip label={user.gender} size="small" color={user.gender === 'male' ? 'info' : 'secondary'} />
                <Chip label={`Age ${user.age}`} size="small" variant="outlined" />
                <Chip label={user.bloodGroup} size="small" color="error" variant="outlined" icon={<Bloodtype />} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Details */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>Contact Information</Typography>
              <Divider sx={{ mb: 1 }} />
              <InfoRow icon={<Email fontSize="small" />} label="Email" value={user.email} />
              <InfoRow icon={<Phone fontSize="small" />} label="Phone" value={user.phone} />
              <InfoRow icon={<LocationOn fontSize="small" />} label="Address" value={`${user.address?.city}, ${user.address?.state}, ${user.address?.country}`} />
              <InfoRow icon={<Cake fontSize="small" />} label="Birth Date" value={user.birthDate} />
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>Work</Typography>
              <Divider sx={{ mb: 1 }} />
              <InfoRow icon={<Business fontSize="small" />} label="Company" value={user.company?.name} />
              <InfoRow icon={<Business fontSize="small" />} label="Department" value={user.company?.department} />
              <InfoRow icon={<Business fontSize="small" />} label="Title" value={user.company?.title} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
