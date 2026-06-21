import { Box, Grid, Paper, Typography, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, alpha } from '@mui/material'
import { AttachMoney, DirectionsCar, People, TrendingUp } from '@mui/icons-material'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'

const monthlyRevenue = [
  { month: 'Jan', revenue: 485000 },
  { month: 'Feb', revenue: 523000 },
  { month: 'Mar', revenue: 611000 },
  { month: 'Apr', revenue: 578000 },
  { month: 'May', revenue: 694000 },
  { month: 'Jun', revenue: 719000 },
  { month: 'Jul', revenue: 682000 },
  { month: 'Aug', revenue: 813000 },
  { month: 'Sep', revenue: 751000 },
  { month: 'Oct', revenue: 887000 },
  { month: 'Nov', revenue: 838000 },
  { month: 'Dec', revenue: 970000 },
]

const inventoryBreakdown = [
  { name: 'Available', value: 47, color: '#10B981' },
  { name: 'Reserved', value: 12, color: '#F59E0B' },
  { name: 'Sold', value: 31, color: '#334155' },
  { name: 'In Service', value: 7, color: '#3B82F6' },
]

const recentSales = [
  { vehicle: '2024 BMW X5 xDrive40i', customer: 'Farhan Siddiqui', amount: 71400, date: 'Dec 18', status: 'Completed' },
  { vehicle: '2023 Porsche Cayenne', customer: 'Nadia Rahman', amount: 89200, date: 'Dec 17', status: 'Completed' },
  { vehicle: '2024 Toyota Camry XSE V6', customer: 'Zeeshan Malik', amount: 34600, date: 'Dec 16', status: 'Processing' },
  { vehicle: '2024 Ford F-150 Raptor', customer: 'Bilal Chaudhry', amount: 78900, date: 'Dec 15', status: 'Completed' },
  { vehicle: '2023 Mercedes-Benz C300', customer: 'Ayesha Qureshi', amount: 52300, date: 'Dec 14', status: 'Completed' },
]

const kpiCards = [
  {
    label: 'Monthly Revenue',
    value: '$970K',
    change: '+16.2%',
    positive: true,
    icon: <AttachMoney />,
    sub: 'December 2024',
  },
  {
    label: 'Vehicles Sold',
    value: '30',
    change: '+15.4%',
    positive: true,
    icon: <DirectionsCar />,
    sub: 'This month',
  },
  {
    label: 'Active Inventory',
    value: '97',
    change: '−3 units',
    positive: false,
    icon: <TrendingUp />,
    sub: '47 available now',
  },
  {
    label: 'Total Customers',
    value: '341',
    change: '+8 new',
    positive: true,
    icon: <People />,
    sub: 'Since Jan 2024',
  },
]

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

function RevenueTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <Box sx={{ bgcolor: '#1A1A2E', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 1.5, p: 1.5 }}>
      <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.78rem', color: '#F59E0B', mb: 0.5 }}>{label}</Typography>
      <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.78rem', color: '#F1F5F9' }}>{fmt(payload[0].value)}</Typography>
    </Box>
  )
}

export default function Dashboard() {
  return (
    <Box sx={{ p: 4, maxWidth: 1440 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#F1F5F9', mb: 0.5 }}>
          Operations Dashboard
        </Typography>
        <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.875rem', color: '#64748B' }}>
          December 2024 — Full-year performance overview
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {kpiCards.map((card) => (
          <Grid item xs={12} sm={6} lg={3} key={card.label}>
            <Paper
              sx={{
                p: 2.5,
                bgcolor: '#12121A',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 2,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: 2,
                  background: 'linear-gradient(90deg, #F59E0B 0%, transparent 60%)',
                },
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
                <Box
                  sx={{
                    width: 40, height: 40, borderRadius: 1.5,
                    bgcolor: alpha('#F59E0B', 0.1),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#F59E0B',
                  }}
                >
                  {card.icon}
                </Box>
                <Chip
                  label={card.change}
                  size="small"
                  sx={{
                    bgcolor: card.positive ? alpha('#10B981', 0.1) : alpha('#EF4444', 0.1),
                    color: card.positive ? '#10B981' : '#EF4444',
                    fontFamily: '"Inter"',
                    fontWeight: 600,
                    fontSize: '0.68rem',
                    height: 20,
                    border: '1px solid',
                    borderColor: card.positive ? alpha('#10B981', 0.2) : alpha('#EF4444', 0.2),
                  }}
                />
              </Box>
              <Typography
                sx={{
                  fontFamily: '"Sora"',
                  fontWeight: 800,
                  fontSize: '2.1rem',
                  color: '#F1F5F9',
                  lineHeight: 1,
                  mb: 0.5,
                }}
              >
                {card.value}
              </Typography>
              <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.8rem', color: '#94A3B8' }}>
                {card.label}
              </Typography>
              <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.7rem', color: '#475569', mt: 0.25 }}>
                {card.sub}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {/* Revenue Area Chart */}
        <Grid item xs={12} lg={8}>
          <Paper
            sx={{
              p: 3,
              bgcolor: '#12121A',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 2,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
              <Box>
                <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.95rem', color: '#F1F5F9' }}>
                  Annual Revenue Trend
                </Typography>
                <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.75rem', color: '#64748B', mt: 0.25 }}>
                  Monthly revenue performance — FY 2024
                </Typography>
              </Box>
              <Box
                sx={{
                  bgcolor: alpha('#F59E0B', 0.08),
                  border: '1px solid',
                  borderColor: alpha('#F59E0B', 0.18),
                  borderRadius: 1,
                  px: 1.5, py: 0.6,
                }}
              >
                <Typography sx={{ fontFamily: '"Sora"', fontWeight: 700, fontSize: '0.8rem', color: '#F59E0B' }}>
                  $8.35M YTD
                </Typography>
              </Box>
            </Box>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyRevenue} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontFamily: 'Inter', fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontFamily: 'Inter', fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                  width={55}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip content={<RevenueTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  fill="url(#revGrad)"
                  dot={{ fill: '#F59E0B', r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 5, fill: '#F59E0B', strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Inventory Pie */}
        <Grid item xs={12} lg={4}>
          <Paper
            sx={{
              p: 3,
              bgcolor: '#12121A',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.95rem', color: '#F1F5F9' }}>
              Inventory Status
            </Typography>
            <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.75rem', color: '#64748B', mt: 0.25, mb: 2 }}>
              97 total vehicles on lot
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <PieChart width={180} height={180}>
                <Pie
                  data={inventoryBreakdown}
                  cx={90}
                  cy={90}
                  innerRadius={52}
                  outerRadius={80}
                  dataKey="value"
                  paddingAngle={3}
                  startAngle={90}
                  endAngle={-270}
                >
                  {inventoryBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} strokeWidth={0} />
                  ))}
                </Pie>
              </PieChart>
            </Box>
            <Box sx={{ flex: 1 }}>
              {inventoryBreakdown.map((item) => (
                <Box
                  key={item.name}
                  sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: item.color, flexShrink: 0 }} />
                    <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.78rem', color: '#94A3B8' }}>
                      {item.name}
                    </Typography>
                  </Box>
                  <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.8rem', color: '#F1F5F9' }}>
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Transactions */}
      <Paper
        sx={{
          bgcolor: '#12121A',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ p: 3, pb: 2, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.95rem', color: '#F1F5F9' }}>
            Recent Transactions
          </Typography>
          <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.75rem', color: '#64748B', mt: 0.25 }}>
            Latest completed and in-progress sales
          </Typography>
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: 'rgba(0,0,0,0.2)' }}>
                {['Vehicle', 'Customer', 'Amount', 'Date', 'Status'].map((h) => (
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
                      py: 1.5, px: 3,
                    }}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {recentSales.map((sale, idx) => (
                <TableRow
                  key={idx}
                  sx={{
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.015)' },
                    '& td': { borderColor: 'rgba(255,255,255,0.04)' },
                  }}
                >
                  <TableCell sx={{ py: 2, px: 3 }}>
                    <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.83rem', color: '#F1F5F9' }}>
                      {sale.vehicle}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ px: 3 }}>
                    <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.83rem', color: '#94A3B8' }}>
                      {sale.customer}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ px: 3 }}>
                    <Typography sx={{ fontFamily: '"Sora"', fontWeight: 700, fontSize: '0.9rem', color: '#F59E0B' }}>
                      {fmt(sale.amount)}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ px: 3 }}>
                    <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.8rem', color: '#64748B' }}>
                      {sale.date}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ px: 3 }}>
                    <Chip
                      label={sale.status}
                      size="small"
                      sx={{
                        bgcolor: sale.status === 'Completed' ? alpha('#10B981', 0.1) : alpha('#F59E0B', 0.1),
                        color: sale.status === 'Completed' ? '#10B981' : '#F59E0B',
                        fontFamily: '"Inter"',
                        fontWeight: 600,
                        fontSize: '0.68rem',
                        height: 20,
                        border: '1px solid',
                        borderColor: sale.status === 'Completed' ? alpha('#10B981', 0.2) : alpha('#F59E0B', 0.2),
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}
