import { useState } from 'react'
import {
  Box, Grid, Paper, Typography, Chip, TextField, InputAdornment,
  Button, alpha, FormControl, Select, MenuItem,
} from '@mui/material'
import { Search, Add, DirectionsCar } from '@mui/icons-material'

const vehicles = [
  { id: 1, year: 2024, make: 'BMW', model: 'X5 xDrive40i', trim: 'M Sport', color: 'Alpine White', mileage: 142, price: 71400, status: 'Available', type: 'SUV' },
  { id: 2, year: 2023, make: 'Porsche', model: 'Cayenne', trim: 'Base', color: 'Jet Black Metallic', mileage: 8200, price: 89200, status: 'Sold', type: 'SUV' },
  { id: 3, year: 2024, make: 'Toyota', model: 'Camry', trim: 'XSE V6', color: 'Midnight Black', mileage: 0, price: 34600, status: 'Available', type: 'Sedan' },
  { id: 4, year: 2024, make: 'Ford', model: 'F-150', trim: 'Raptor R', color: 'Eruption Green', mileage: 0, price: 78900, status: 'Reserved', type: 'Truck' },
  { id: 5, year: 2023, make: 'Mercedes-Benz', model: 'C300', trim: 'AMG Line', color: 'Selenite Grey', mileage: 12400, price: 52300, status: 'Available', type: 'Sedan' },
  { id: 6, year: 2024, make: 'Tesla', model: 'Model Y', trim: 'Long Range AWD', color: 'Pearl White', mileage: 0, price: 48990, status: 'Available', type: 'SUV' },
  { id: 7, year: 2023, make: 'Honda', model: 'Accord', trim: 'Sport-L Hybrid', color: 'Sonic Gray Pearl', mileage: 19300, price: 31200, status: 'Available', type: 'Sedan' },
  { id: 8, year: 2024, make: 'Chevrolet', model: 'Tahoe', trim: 'LTZ', color: 'Iridescent Pearl', mileage: 0, price: 66800, status: 'Reserved', type: 'SUV' },
  { id: 9, year: 2024, make: 'Kia', model: 'Stinger', trim: 'GT2 AWD', color: 'Panthera Metal', mileage: 0, price: 44900, status: 'Available', type: 'Sedan' },
  { id: 10, year: 2023, make: 'Ram', model: '1500', trim: 'TRX', color: 'Hydro Blue', mileage: 7800, price: 82500, status: 'Sold', type: 'Truck' },
  { id: 11, year: 2024, make: 'Audi', model: 'Q7', trim: 'Prestige', color: 'Glacier White', mileage: 0, price: 74200, status: 'Available', type: 'SUV' },
  { id: 12, year: 2024, make: 'Hyundai', model: 'IONIQ 6', trim: 'Standard Range RWD', color: 'Gravity Gold', mileage: 0, price: 38500, status: 'Available', type: 'Sedan' },
]

type StatusKey = 'Available' | 'Sold' | 'Reserved'

const statusStyle: Record<StatusKey, { bg: string; text: string; border: string }> = {
  Available: { bg: alpha('#10B981', 0.1), text: '#10B981', border: alpha('#10B981', 0.2) },
  Sold: { bg: 'rgba(51,65,85,0.4)', text: '#64748B', border: 'rgba(51,65,85,0.6)' },
  Reserved: { bg: alpha('#F59E0B', 0.1), text: '#F59E0B', border: alpha('#F59E0B', 0.2) },
}

export default function Inventory() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')

  const filtered = vehicles.filter((v) => {
    const q = `${v.year} ${v.make} ${v.model} ${v.trim} ${v.color}`.toLowerCase()
    return (
      q.includes(search.toLowerCase()) &&
      (statusFilter === 'All' || v.status === statusFilter) &&
      (typeFilter === 'All' || v.type === typeFilter)
    )
  })

  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#F1F5F9', mb: 0.5 }}>
            Vehicle Inventory
          </Typography>
          <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.875rem', color: '#64748B' }}>
            {vehicles.filter((v) => v.status === 'Available').length} available &nbsp;·&nbsp; {vehicles.length} total units
          </Typography>
        </Box>
        <Button
          startIcon={<Add />}
          variant="contained"
          sx={{
            bgcolor: '#F59E0B',
            color: '#0A0A0F',
            fontFamily: '"Sora"',
            fontWeight: 600,
            fontSize: '0.875rem',
            px: 2.5, py: 1,
            '&:hover': { bgcolor: '#D97706' },
          }}
        >
          Add Vehicle
        </Button>
      </Box>

      {/* Filters */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search by make, model, color..."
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
              '&::placeholder': { color: '#475569' },
            },
          }}
          sx={{ width: 290 }}
        />
        <FormControl size="small">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{
              fontFamily: '"Inter"',
              bgcolor: '#12121A',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 1.5,
              color: '#F1F5F9',
              minWidth: 145,
              '& fieldset': { border: 'none' },
            }}
          >
            {['All', 'Available', 'Reserved', 'Sold'].map((s) => (
              <MenuItem key={s} value={s} sx={{ fontFamily: '"Inter"', fontSize: '0.875rem' }}>
                {s === 'All' ? 'All Statuses' : s}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small">
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            sx={{
              fontFamily: '"Inter"',
              bgcolor: '#12121A',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 1.5,
              color: '#F1F5F9',
              minWidth: 145,
              '& fieldset': { border: 'none' },
            }}
          >
            {['All', 'Sedan', 'SUV', 'Truck'].map((t) => (
              <MenuItem key={t} value={t} sx={{ fontFamily: '"Inter"', fontSize: '0.875rem' }}>
                {t === 'All' ? 'All Types' : t}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Grid */}
      <Grid container spacing={2.5}>
        {filtered.map((vehicle) => {
          const s = statusStyle[vehicle.status as StatusKey]
          return (
            <Grid item xs={12} sm={6} xl={4} key={vehicle.id}>
              <Paper
                sx={{
                  bgcolor: '#12121A',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 2,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'border-color 0.15s, transform 0.15s',
                  '&:hover': {
                    borderColor: alpha('#F59E0B', 0.2),
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {/* Thumbnail */}
                <Box
                  sx={{
                    height: 140,
                    bgcolor: '#0D0D15',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    backgroundImage: 'radial-gradient(ellipse at 50% 80%, rgba(245,158,11,0.04) 0%, transparent 70%)',
                  }}
                >
                  <DirectionsCar sx={{ fontSize: 80, color: 'rgba(255,255,255,0.06)' }} />
                  <Chip
                    label={vehicle.status}
                    size="small"
                    sx={{
                      position: 'absolute', top: 10, right: 10,
                      bgcolor: s.bg, color: s.text,
                      fontFamily: '"Inter"', fontWeight: 600,
                      fontSize: '0.68rem', height: 20,
                      border: '1px solid', borderColor: s.border,
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute', bottom: 8, left: 10,
                      bgcolor: 'rgba(0,0,0,0.55)',
                      backdropFilter: 'blur(6px)',
                      borderRadius: 0.75, px: 1, py: 0.3,
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.68rem', color: '#94A3B8' }}>
                      {vehicle.mileage === 0 ? 'New — 0 mi' : `${vehicle.mileage.toLocaleString()} mi`}
                    </Typography>
                  </Box>
                </Box>

                {/* Details */}
                <Box sx={{ p: 2.25 }}>
                  <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.68rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.07em', mb: 0.4 }}>
                    {vehicle.year} · {vehicle.type}
                  </Typography>
                  <Typography sx={{ fontFamily: '"Sora"', fontWeight: 700, fontSize: '1rem', color: '#F1F5F9', mb: 0.3 }}>
                    {vehicle.make} {vehicle.model}
                  </Typography>
                  <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.78rem', color: '#64748B', mb: 1.75 }}>
                    {vehicle.trim} · {vehicle.color}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography sx={{ fontFamily: '"Sora"', fontWeight: 800, fontSize: '1.25rem', color: '#F59E0B' }}>
                      ${vehicle.price.toLocaleString()}
                    </Typography>
                    <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.7rem', color: '#334155' }}>
                      #{String(vehicle.id).padStart(4, '0')}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          )
        })}
        {filtered.length === 0 && (
          <Grid item xs={12}>
            <Box sx={{ py: 10, textAlign: 'center' }}>
              <DirectionsCar sx={{ fontSize: 52, color: '#1E2028', mb: 2 }} />
              <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '1rem', color: '#64748B' }}>
                No vehicles match your filters
              </Typography>
              <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.875rem', color: '#334155', mt: 0.5 }}>
                Try adjusting the search or status filters above
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  )
}
