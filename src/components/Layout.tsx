import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Typography, Avatar, Divider, alpha,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  DirectionsCar,
  People,
  BarChart as BarChartIcon,
} from '@mui/icons-material'

const DRAWER_WIDTH = 256

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon sx={{ fontSize: 20 }} />, path: '/dashboard' },
  { label: 'Inventory', icon: <DirectionsCar sx={{ fontSize: 20 }} />, path: '/inventory' },
  { label: 'Customers', icon: <People sx={{ fontSize: 20 }} />, path: '/customers' },
  { label: 'Sales', icon: <BarChartIcon sx={{ fontSize: 20 }} />, path: '/sales' },
]

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            bgcolor: '#0D0D15',
            border: 'none',
            borderRight: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        {/* Brand */}
        <Box sx={{ px: 3, pt: 3.5, pb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 38, height: 38,
                background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                borderRadius: 1.5,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <DirectionsCar sx={{ fontSize: 22, color: '#0A0A0F' }} />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontFamily: '"Sora", sans-serif',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: '#F1F5F9',
                  lineHeight: 1.2,
                }}
              >
                Khan Motors
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.62rem',
                  color: '#475569',
                  fontFamily: '"Inter", sans-serif',
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  mt: 0.25,
                }}
              >
                Dealership Suite
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mx: 2 }} />

        {/* Navigation */}
        <List sx={{ px: 2, pt: 2.5, flex: 1 }}>
          <Typography
            sx={{
              fontSize: '0.6rem',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 600,
              color: '#334155',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              px: 1.5,
              pb: 1.25,
            }}
          >
            Navigation
          </Typography>
          {navItems.map((item) => {
            const active = location.pathname === item.path
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 1.5,
                    px: 1.5,
                    py: 1.1,
                    bgcolor: active ? alpha('#F59E0B', 0.1) : 'transparent',
                    border: '1px solid',
                    borderColor: active ? alpha('#F59E0B', 0.18) : 'transparent',
                    transition: 'all 0.15s ease',
                    '&:hover': {
                      bgcolor: active ? alpha('#F59E0B', 0.13) : 'rgba(255,255,255,0.03)',
                      borderColor: active ? alpha('#F59E0B', 0.2) : 'rgba(255,255,255,0.06)',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{ minWidth: 34, color: active ? '#F59E0B' : '#475569' }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontFamily: '"Sora", sans-serif',
                      fontWeight: active ? 600 : 500,
                      fontSize: '0.875rem',
                      color: active ? '#F1F5F9' : '#64748B',
                    }}
                  />
                  {active && (
                    <Box
                      sx={{
                        width: 5, height: 5,
                        borderRadius: '50%',
                        bgcolor: '#F59E0B',
                        flexShrink: 0,
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            )
          })}
        </List>

        {/* User Profile */}
        <Box sx={{ p: 2 }}>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 2 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1 }}>
            <Avatar
              sx={{
                width: 34, height: 34,
                bgcolor: alpha('#F59E0B', 0.12),
                border: '1px solid',
                borderColor: alpha('#F59E0B', 0.25),
                fontFamily: '"Sora", sans-serif',
                fontWeight: 700,
                fontSize: '0.75rem',
                color: '#F59E0B',
              }}
            >
              AK
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontFamily: '"Sora", sans-serif',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  color: '#F1F5F9',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                Ahmad Khan
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.68rem',
                  fontFamily: '"Inter", sans-serif',
                  color: '#475569',
                }}
              >
                General Manager
              </Typography>
            </Box>
            <Box
              sx={{
                width: 7, height: 7,
                borderRadius: '50%',
                bgcolor: '#10B981',
                boxShadow: '0 0 6px #10B981',
                flexShrink: 0,
              }}
            />
          </Box>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          bgcolor: 'background.default',
          minHeight: '100vh',
          overflow: 'auto',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}
