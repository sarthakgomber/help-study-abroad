'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Box, Typography, TextField, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, TablePagination, Avatar, Chip, IconButton,
  InputAdornment, CircularProgress, Alert, Card, useMediaQuery, useTheme,
  CardContent, Grid,
} from '@mui/material';
import { Search, Visibility } from '@mui/icons-material';
import { useUsersStore } from '@/store';
import { User } from '@/types';
import React from 'react';

// Using React.memo to avoid re-rendering rows that haven't changed
const UserRow = React.memo(({ user }: { user: User }) => (
  <TableRow hover>
    <TableCell>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar src={user.image} sx={{ width: 36, height: 36 }} />
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{user.firstName} {user.lastName}</Typography>
          <Typography variant="caption" color="text.secondary">@{user.username}</Typography>
        </Box>
      </Box>
    </TableCell>
    <TableCell>{user.email}</TableCell>
    <TableCell>
      <Chip label={user.gender} size="small" color={user.gender === 'male' ? 'info' : 'secondary'} variant="outlined" />
    </TableCell>
    <TableCell>{user.phone}</TableCell>
    <TableCell>{user.company?.name}</TableCell>
    <TableCell>
      <IconButton component={Link} href={`/users/${user.id}`} size="small" color="primary">
        <Visibility fontSize="small" />
      </IconButton>
    </TableCell>
  </TableRow>
));
UserRow.displayName = 'UserRow';

// Mobile card view
const UserCard = React.memo(({ user }: { user: User }) => (
  <Card sx={{ mb: 2 }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
        <Avatar src={user.image} />
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 600 }}>{user.firstName} {user.lastName}</Typography>
          <Typography variant="caption" color="text.secondary">{user.email}</Typography>
        </Box>
        <IconButton component={Link} href={`/users/${user.id}`} size="small" color="primary">
          <Visibility />
        </IconButton>
      </Box>
      <Grid container spacing={1}>
        <Grid size={{ xs: 6 }}><Typography variant="caption" color="text.secondary">Phone</Typography><Typography variant="body2">{user.phone}</Typography></Grid>
        <Grid size={{ xs: 6 }}><Typography variant="caption" color="text.secondary">Company</Typography><Typography variant="body2">{user.company?.name}</Typography></Grid>
      </Grid>
    </CardContent>
  </Card>
));
UserCard.displayName = 'UserCard';

export default function UsersPage() {
  const { users, total, loading, error, fetchUsers } = useUsersStore();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // useMemo/useCallback to prevent unnecessary re-renders
  const load = useCallback(() => {
    fetchUsers(rowsPerPage, page * rowsPerPage, search);
  }, [fetchUsers, rowsPerPage, page, search]);

  useEffect(() => { load(); }, [load]);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => { setSearch(searchInput); setPage(0); }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>Users</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Manage and view all users</Typography>

      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ pb: '12px !important' }}>
          <TextField
            placeholder="Search users..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            size="small"
            sx={{ width: { xs: '100%', sm: 320 } }}
            slotProps={{ input: {
              startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
            } }}
          />
        </CardContent>
      </Card>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}><CircularProgress /></Box>
      ) : isMobile ? (
        <Box>
          {users.map((u) => <UserCard key={u.id} user={u} />)}
        </Box>
      ) : (
        <Card>
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow sx={{ '& th': { fontWeight: 700, background: '#f5f5f5' } }}>
                  <TableCell>User</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Gender</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Company</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => <UserRow key={u.id} user={u} />)}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={total}
            page={page}
            onPageChange={(_, p) => setPage(p)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value)); setPage(0); }}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Card>
      )}

      {isMobile && (
        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value)); setPage(0); }}
          rowsPerPageOptions={[5, 10, 25]}
        />
      )}
    </Box>
  );
}
