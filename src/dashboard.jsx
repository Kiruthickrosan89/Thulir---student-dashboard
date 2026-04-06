import React from 'react';
import {
  Box, Typography, Grid, Card, Stack, Avatar,
  LinearProgress, Container,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

import AssignmentIcon from '@mui/icons-material/Assignment';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SchoolIcon from '@mui/icons-material/School';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import GroupsIcon from '@mui/icons-material/Groups';

import { useNavigate } from 'react-router-dom';

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

const StudentDashboard = () => {

  const navigate = useNavigate();

  const stats = [
    { title: 'Projects', path: '/career/startups', count: 12, total: 15, icon: <AssignmentIcon />, color: '#1a3e2f' },
    { title: 'Internships', path: '/career/internships', count: 2, total: 3, icon: <WorkspacePremiumIcon />, color: '#1a3e2f' },
    { title: 'Courses', path: '/learning/my-courses', count: 8, total: 10, icon: <SchoolIcon />, color: '#1a3e2f' },
    { title: 'Hackathons', path: '/competitions/hackathons', count: 5, total: 8, icon: <EmojiEventsIcon />, color: '#1a3e2f' },
    { title: 'Grants', path: '/applications/grants', count: 1, total: 2, icon: <AccountBalanceWalletIcon />, color: '#1a3e2f' },
    { title: 'Network', path: '/network/mentorship', count: 4, total: 10, icon: <GroupsIcon />, color: '#1a3e2f' },
  ];

  const chartData = stats.map(item => ({
    name: item.title,
    completed: item.count
  }));

  return (
    <Box sx={{ py: 6, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      <Container maxWidth="lg">

        {/* ================= CARDS ================= */}
        <Grid container spacing={4}>
          {stats.map((item, index) => {
            const progress = (item.count / item.total) * 100;

            return (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  onClick={() => navigate(item.path)}
                  sx={{
                    p: 4,  // 🔥 bigger padding
                    height: 200, // 🔥 fixed medium height
                    cursor: 'pointer',
                    borderRadius: 5,
                    background: 'linear-gradient(135deg, #ffffff, #f1f7f4)',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                    transition: '0.3s',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 25px 45px rgba(0,0,0,0.15)'
                    }
                  }}
                >
                  <Stack direction="row" spacing={3} alignItems="center">
                    <Avatar sx={{ bgcolor: item.color, width: 60, height: 60 }}>
                      {item.icon}
                    </Avatar>

                    <Box>
                      <Typography variant="h4" fontWeight="bold">
                        {item.count}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary">
                        {item.title}
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Progress */}
                  <Box sx={{ mt: 3 }}>
                    <LinearProgress
                      variant="determinate"
                      value={progress}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#1a3e2f'
                        }
                      }}
                    />
                    <Typography variant="caption">
                      {Math.round(progress)}% completed
                    </Typography>
                  </Box>

                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* ================= GRAPH ================= */}
        <Box sx={{ mt: 7 }}>
          <Typography variant="h5" fontWeight="bold" mb={2}>
            Performance Overview
          </Typography>

          <Card sx={{ p: 3, borderRadius: 5 }}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#1a3e2f" />
                <YAxis stroke="#1a3e2f" />
                <Tooltip />
                <Bar dataKey="completed" fill="#1a3e2f" /> {/* ✅ GREEN */}
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Box>

        {/* ================= TABLE ================= */}
        <Box sx={{ mt: 7 }}>
          <Typography variant="h5" fontWeight="bold" mb={2}>
            Summary
          </Typography>

          <TableContainer component={Paper} sx={{
            borderRadius: 5,
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
          }}>
            <Table>

              <TableHead sx={{ backgroundColor: '#1a3e2f' }}>
                <TableRow>
                  <TableCell sx={{ color: 'white' }}>Category</TableCell>
                  <TableCell sx={{ color: 'white' }}>Completed</TableCell>
                  <TableCell sx={{ color: 'white' }}>Total</TableCell>
                  <TableCell sx={{ color: 'white' }}>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {stats.map((item, index) => (
                  <TableRow
                    key={index}
                    hover
                    sx={{
                      '&:hover': { backgroundColor: '#f1f7f4' }
                    }}
                  >
                    <TableCell>{item.title}</TableCell>
                    <TableCell>{item.count}</TableCell>
                    <TableCell>{item.total}</TableCell>
                    <TableCell>
                      {item.count === item.total ? "✅ Completed" : "⏳ In Progress"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>

            </Table>
          </TableContainer>
        </Box>

      </Container>
    </Box>
  );
};

export default StudentDashboard;