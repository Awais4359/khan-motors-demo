import { useState } from 'react'
import {
  Box, Paper, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TextField, InputAdornment, Avatar, Chip, alpha,
} from '@mui/material'
import { Search } from '@mui/icons-material'

const customers = [
  { id: 1, name: 'Farhan Siddiqui', phone: '+1 (555) 234-7891', email: 'farhan.s@outlook.com', city: 'Houston, TX', purchases: 2, totalSpent: 134800, lastVisit: 'Dec 18, 2024', status: 'VIP' },
  { id: 2, name: 'Nadia Rahman', phone: '+1 (555) 891-4523', email: 'nadia.r@gmail.com', city: 'Dallas, TX', purchases: 1, totalSpent: 89200, lastVisit: 'Dec 17, 2024', status: 'Active' },
  { id: 3, name: 'Zeeshan Malik', phone: '+1 (555) 672-3380', email: 'zmk@mail.com', city: 'Austin, TX', purchases: 3, totalSpent: 98700, lastVisit: 'Dec 16, 2024', status: 'Active' },
  { id: 4, name: 'Bilal Chaudhry', phone: '+1 (555) 119-8845', email: 'b.chaudhry@yahoo.com', city: 'San Antonio, TX', purchases: 1, totalSpent: 78900, lastVisit: 'Dec 15, 2024', status: 'Active' },
  { id: 5, name: 'Ayesha Qureshi', phone: '+1 (555) 783-5512', email: 'ayesha.q@outlook.com', city: 'Houston, TX', purchases: 4, totalSpent: 187300, lastVisit: 'Dec 14, 2024', status: 'VIP' },
  { id: 6, name: 'Omar Latif', phone: '+1 (555) 456-7723', email: 'omar.latif@gmail.com', city: 'Fort Worth, TX', purchases: 1, totalSpent: 34600, lastVisit: 'Dec 10, 2024', status: 'New' },
  { id: 7, name: 'Sana Javed', phone: '+1 (555) 334-9901', email: 'sana.j@proton.me', city: 'Plano, TX', purchases: 2, totalSpent: 81200, lastVisit: 'Nov 28, 2024', status: 'Active' },
  { id: 8, name: 'Tariq Mehmood', phone: '+1 (555) 667-3418', email: 'tariq.m@icloud.com', city: 'Irving, TX', purchases: 5, totalSpent: 241500, lastVisit: 'Nov 20, 2024', status: 'VIP' },
  { id: 9, name: 'Rida Hassan', phone: '+1 (555) 219-0034', email: 'rida.h@gmail.com', city: 'Garland, TX', purchases: 1, totalSpent: 44900, lastVisit: 'Nov 12, 2024', status: 'Active' },
  { id: 10, name: 'Khalid Nawaz', phone: '+1 (555) 870-5521', email: 'khalid.nwz@outlook.com', city: 'Arlington, TX', purchases: 2, totalSpent: 103700, lastVisit: 'Oct 30, 2024', status: 'Active' },
]

type StatusKey = 'VIP' | 'Active' | 'New'

const statusStyle: Record<StatusKey, { bg: string; text: string; border: string }> = {
  VIP: { bg: alpha('#F59E0B', 0.12), text: '#F59E0B', border: alpha('#F59E0B', 0.25) },
  Active: { bg: alpha('#10B981', 0.1), text: '#10B981', border: alpha('#10B981', 0.2) },
  New: { bg: alpha('#3B82F6', 0.1), text: '#3B82F6', border: alpha('#3B82F6', 0.2) },
}

const avatarColors = ['#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444', '#EC4899']

function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('')
}

function avatarColor(name: string) {
  return avatarColors[name.charCodeAt(0) % avatarColors.length]
}

export default function Customers() {
  const [search, setSearch] = useState('')

  const filtered = customers.filter((c) =>
    `${c.name} ${c.email} ${c.city} ${c.phone}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#F1F5F9', mb: 0.5 }}>
          Customer Registry
        </Typography>
        <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.875rem', color: '#64748B' }}>
          {customers.length} registered customers &nbsp;·&nbsp; {customers.filter((c) => c.status === 'VIP').length} VIP members
        </Typography>
      </Box>

      {/* Search */}
      <Box sx={{ mb: 3 }}>
        <TextField
          placeholder="Search by name, email, or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: '#475569', fontSize: 18 }} />
              </InputAdornment>
            ),
            sx: {
              fontFamily: '"Inter"',
              bgcolor: '#12121A',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 1.5,
              color: '#F1F5F9',
              '& fieldset': { border: 'none' },
            },
          }}
          sx={{ width: 320 }}
        />
      </Box>

      <Paper sx={{ bgcolor: '#12121A', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'rgba(0,0,0,0.2)' }}>
                {['Customer', 'Contact', 'Location', 'Purchases', 'Total Spent', 'Last Visit', 'Status'].map((h) => (
                  <TableCell
                    key={h}
                    sx={{
                      fontFamily: '"Inter"',
                      fontWeight: 600,
                      fontSize: '0.68rem',
                      color: '#475569',
                      textTransform: 'uppercase',
                      letterSpacing: '0.09em',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      py: 1.5, px: 2.5,
                    }}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((c) => {
                const s = statusStyle[c.status as StatusKey]
                const color = avatarColor(c.name)
                return (
                  <TableRow
                    key={c.id}
                    sx={{
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.015)' },
                      '& td': { borderColor: 'rgba(255,255,255,0.04)' },
                    }}
                  >
                    <TableCell sx={{ px: 2.5, py: 1.75 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                          sx={{
                            width: 34, height: 34,
                            bgcolor: alpha(color, 0.12),
                            border: '1px solid',
                            borderColor: alpha(color, 0.25),
                            fontFamily: '"Sora"',
                            fontWeight: 700,
                            fontSize: '0.72rem',
                            color,
                          }}
                        >
                          {getInitials(c.name)}
                        </Avatar>
                        <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.875rem', color: '#F1F5F9' }}>
                          {c.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.8rem', color: '#94A3B8' }}>{c.email}</Typography>
                      <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.72rem', color: '#475569', mt: 0.25 }}>{c.phone}</Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.8rem', color: '#94A3B8' }}>{c.city}</Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.9rem', color: '#F1F5F9' }}>
                        {c.purchases}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Sora"', fontWeight: 700, fontSize: '0.9rem', color: '#F59E0B' }}>
                        ${c.totalSpent.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.8rem', color: '#64748B' }}>{c.lastVisit}</Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Chip
                        label={c.status}
                        size="small"
                        sx={{
                          bgcolor: s.bg, color: s.text,
                          fontFamily: '"Inter"', fontWeight: 600,
                          fontSize: '0.68rem', height: 20,
                          border: '1px solid', borderColor: s.border,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                )
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} sx={{ py: 6, textAlign: 'center', borderColor: 'rgba(255,255,255,0.04)' }}>
                    <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, color: '#64748B' }}>
                      No customers found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}
