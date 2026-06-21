import {
  Box, Grid, Paper, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Avatar, alpha,
} from '@mui/material'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

const salesReps = [
  { name: 'Hassan Al-Amin', initials: 'HA', units: 11, revenue: 412800, color: '#F59E0B' },
  { name: 'Saima Noor', initials: 'SN', units: 9, revenue: 387500, color: '#10B981' },
  { name: 'Kamran Butt', initials: 'KB', units: 7, revenue: 298400, color: '#3B82F6' },
  { name: 'Iqra Hussain', initials: 'IH', units: 3, revenue: 167800, color: '#8B5CF6' },
]

const quarterlyData = [
  { month: 'Sep', Hassan: 310000, Saima: 290000, Kamran: 215000, Iqra: 95000 },
  { month: 'Oct', Hassan: 390000, Saima: 320000, Kamran: 245000, Iqra: 140000 },
  { month: 'Nov', Hassan: 360000, Saima: 350000, Kamran: 270000, Iqra: 155000 },
  { month: 'Dec', Hassan: 412800, Saima: 387500, Kamran: 298400, Iqra: 167800 },
]

const transactions = [
  { date: 'Dec 18', vehicle: '2024 BMW X5 xDrive40i', customer: 'Farhan Siddiqui', rep: 'Hassan Al-Amin', amount: 71400, profit: 8920 },
  { date: 'Dec 17', vehicle: '2023 Porsche Cayenne', customer: 'Nadia Rahman', rep: 'Saima Noor', amount: 89200, profit: 12400 },
  { date: 'Dec 16', vehicle: '2024 Toyota Camry XSE V6', customer: 'Zeeshan Malik', rep: 'Kamran Butt', amount: 34600, profit: 4100 },
  { date: 'Dec 15', vehicle: '2024 Ford F-150 Raptor R', customer: 'Bilal Chaudhry', rep: 'Hassan Al-Amin', amount: 78900, profit: 9700 },
  { date: 'Dec 14', vehicle: '2023 Mercedes-Benz C300', customer: 'Ayesha Qureshi', rep: 'Iqra Hussain', amount: 52300, profit: 6800 },
  { date: 'Dec 12', vehicle: '2024 Tesla Model Y LR AWD', customer: 'Omar Latif', rep: 'Saima Noor', amount: 48990, profit: 5200 },
  { date: 'Dec 10', vehicle: '2024 Audi Q7 Prestige', customer: 'Sana Javed', rep: 'Kamran Butt', amount: 74200, profit: 9100 },
  { date: 'Dec 08', vehicle: '2024 Kia Stinger GT2 AWD', customer: 'Rida Hassan', rep: 'Hassan Al-Amin', amount: 44900, profit: 4600 },
]

const repColorMap: Record<string, string> = {
  'Hassan Al-Amin': '#F59E0B',
  'Saima Noor': '#10B981',
  'Kamran Butt': '#3B82F6',
  'Iqra Hussain': '#8B5CF6',
}

function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <Box sx={{ bgcolor: '#1A1A2E', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 1.5, p: 1.5 }}>
      <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.78rem', color: '#F59E0B', mb: 0.5 }}>
        {label}
      </Typography>
      {payload.map((p: any) => (
        <Typography key={p.dataKey} sx={{ fontFamily: '"Inter"', fontSize: '0.75rem', color: p.fill, mb: 0.25 }}>
          {p.dataKey}: ${(p.value / 1000).toFixed(0)}K
        </Typography>
      ))}
    </Box>
  )
}

export default function Sales() {
  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#F1F5F9', mb: 0.5 }}>
          Sales Performance
        </Typography>
        <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.875rem', color: '#64748B' }}>
          Q4 2024 · Team performance and transaction history
        </Typography>
      </Box>

      {/* Rep Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {salesReps.map((rep) => (
          <Grid item xs={12} sm={6} lg={3} key={rep.name}>
            <Paper
              sx={{
                p: 2.5,
                bgcolor: '#12121A',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 2,
                position: 'relative',
                overflow: 'hidden',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  height: 2,
                  background: `linear-gradient(90deg, ${rep.color} 0%, transparent 60%)`,
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                <Avatar
                  sx={{
                    width: 38, height: 38,
                    bgcolor: alpha(rep.color, 0.12),
                    border: '1px solid',
                    borderColor: alpha(rep.color, 0.25),
                    fontFamily: '"Sora"',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    color: rep.color,
                  }}
                >
                  {rep.initials}
                </Avatar>
                <Box>
                  <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.83rem', color: '#F1F5F9', lineHeight: 1.2 }}>
                    {rep.name}
                  </Typography>
                  <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.68rem', color: '#64748B', mt: 0.25 }}>
                    Sales Representative
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2.5 }}>
                <Box>
                  <Typography sx={{ fontFamily: '"Sora"', fontWeight: 800, fontSize: '1.8rem', color: '#F1F5F9', lineHeight: 1 }}>
                    {rep.units}
                  </Typography>
                  <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.68rem', color: '#64748B', mt: 0.25 }}>
                    units sold
                  </Typography>
                </Box>
                <Box sx={{ borderLeft: '1px solid rgba(255,255,255,0.06)', pl: 2.5 }}>
                  <Typography sx={{ fontFamily: '"Sora"', fontWeight: 700, fontSize: '1.1rem', color: rep.color, lineHeight: 1, mt: 0.25 }}>
                    ${(rep.revenue / 1000).toFixed(0)}K
                  </Typography>
                  <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.68rem', color: '#64748B', mt: 0.25 }}>
                    revenue
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Bar Chart */}
      <Paper sx={{ p: 3, bgcolor: '#12121A', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, mb: 3 }}>
        <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.95rem', color: '#F1F5F9' }}>
          Revenue by Representative — Q4 2024
        </Typography>
        <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.75rem', color: '#64748B', mt: 0.25, mb: 3 }}>
          Monthly revenue breakdown per sales rep
        </Typography>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={quarterlyData} barGap={4} barCategoryGap="32%">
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
            <Tooltip content={<BarTooltip />} />
            <Bar dataKey="Hassan" fill="#F59E0B" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Saima" fill="#10B981" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Kamran" fill="#3B82F6" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Iqra" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <Box sx={{ display: 'flex', gap: 3, mt: 1.5, flexWrap: 'wrap' }}>
          {salesReps.map((rep) => (
            <Box key={rep.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: rep.color }} />
              <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.72rem', color: '#94A3B8' }}>
                {rep.name.split(' ')[0]}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Transaction Ledger */}
      <Paper sx={{ bgcolor: '#12121A', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <Box sx={{ p: 3, pb: 2, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.95rem', color: '#F1F5F9' }}>
            Transaction Ledger
          </Typography>
          <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.75rem', color: '#64748B', mt: 0.25 }}>
            December 2024 · All completed sales
          </Typography>
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: 'rgba(0,0,0,0.2)' }}>
                {['Date', 'Vehicle', 'Customer', 'Sales Rep', 'Sale Price', 'Gross Profit'].map((h) => (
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
              {transactions.map((tx, idx) => {
                const repColor = repColorMap[tx.rep] ?? '#64748B'
                return (
                  <TableRow
                    key={idx}
                    sx={{
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.015)' },
                      '& td': { borderColor: 'rgba(255,255,255,0.04)' },
                    }}
                  >
                    <TableCell sx={{ px: 2.5, py: 1.75 }}>
                      <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.8rem', color: '#64748B' }}>{tx.date}</Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.83rem', color: '#F1F5F9' }}>
                        {tx.vehicle}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.83rem', color: '#94A3B8' }}>{tx.customer}</Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: repColor, flexShrink: 0 }} />
                        <Typography sx={{ fontFamily: '"Inter"', fontSize: '0.8rem', color: '#94A3B8' }}>{tx.rep}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Sora"', fontWeight: 700, fontSize: '0.9rem', color: '#F59E0B' }}>
                        ${tx.amount.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ px: 2.5 }}>
                      <Typography sx={{ fontFamily: '"Sora"', fontWeight: 600, fontSize: '0.9rem', color: '#10B981' }}>
                        ${tx.profit.toLocaleString()}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}
