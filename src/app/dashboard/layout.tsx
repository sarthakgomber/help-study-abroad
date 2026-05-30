'use client';

import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Box, Drawer, AppBar, Toolbar, Typography, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, IconButton, Avatar,
  Menu, MenuItem, CircularProgress, Divider, Chip,
} from '@mui/material';
import {
  Dashboard, People, ShoppingBag, Menu as MenuIcon,
  Logout, AccountCircle, School,
} from '@mui/icons-material';

const DRAWER_WIDTH = 260;

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: <Dashboard /> },
  { label: 'Users', href: '/users', icon: <People /> },
  { label: 'Products', href: '/products', icon: <ShoppingBag /> },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login');
  }, [status, router]);

  if (status === 'loading') {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <CircularProgress size={48} />
      </Box>
    );
  }

  if (!session) return null;

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'linear-gradient(180deg, #1a237e 0%, #283593 100%)' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <School sx={{ color: '#fff', fontSize: 28 }} />
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 800, fontSize: '1rem' }}>
          Help Study Abroad
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)' }} />

      <Box sx={{ p: 2, mt: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2, borderRadius: 2, background: 'rgba(255,255,255,0.1)' }}>
          <Avatar src={session.user?.image || ''} sx={{ width: 36, height: 36 }} />
          <Box>
            <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.85rem' }}>
              {session.user?.name}
            </Typography>
            <Chip label="Admin" size="small" sx={{ height: 18, fontSize: '0.65rem', background: '#ff6f00', color: '#fff' }} />
          </Box>
        </Box>
      </Box>

      <List sx={{ flex: 1, px: 1.5 }}>
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderRadius: 2,
                  color: active ? '#fff' : 'rgba(255,255,255,0.65)',
                  background: active ? 'rgba(255,255,255,0.2)' : 'transparent',
                  '&:hover': { background: 'rgba(255,255,255,0.12)', color: '#fff' },
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} sx={{ '& .MuiListItemText-primary': { fontWeight: active ? 700 : 400 } }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={() => signOut({ callbackUrl: '/login' })}
          sx={{ borderRadius: 2, color: 'rgba(255,255,255,0.65)', '&:hover': { background: 'rgba(255,0,0,0.15)', color: '#ff5252' } }}
        >
          <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}><Logout /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar desktop */}
      <Drawer
        variant="permanent"
        sx={{ width: DRAWER_WIDTH, flexShrink: 0, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none' }, display: { xs: 'none', md: 'block' } }}
      >
        {drawer}
      </Drawer>

      {/* Sidebar mobile */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH } }}
      >
        {drawer}
      </Drawer>

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Topbar */}
        <AppBar position="sticky" elevation={0} sx={{ background: '#fff', borderBottom: '1px solid #e0e0e0' }}>
          <Toolbar>
            <IconButton sx={{ mr: 1, display: { md: 'none' } }} onClick={() => setMobileOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ color: '#1a237e', fontWeight: 700, flex: 1 }}>
              {navItems.find((n) => pathname.startsWith(n.href))?.label || 'Dashboard'}
            </Typography>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar src={session.user?.image || ''} sx={{ width: 36, height: 36 }} />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem disabled>
                <AccountCircle sx={{ mr: 1 }} /> {session.user?.name}
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => signOut({ callbackUrl: '/login' })}>
                <Logout sx={{ mr: 1 }} /> Logout
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flex: 1, p: { xs: 2, md: 3 }, background: '#f5f5f5' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
