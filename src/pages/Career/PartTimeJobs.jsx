import React, { useState, useMemo, useEffect } from 'react';
import JobDetail from "./JobDetail"; 
import JobApplyForm from "./JobApplyForm";
import {
  Box, Typography, TextField, InputAdornment, MenuItem, Grid, Card, CardContent, Button, Avatar, Chip, Stack,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PaymentsIcon from '@mui/icons-material/Payments';
import VerifiedIcon from '@mui/icons-material/Verified';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';

const PartTimeJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [view, setView] = useState('list'); 
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState(''); 
  const [shiftFilter, setShiftFilter] = useState('All');

  // --- 1. CORRECTED FETCH LOGIC ---
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Updated URL to match the jobs endpoint
        const response = await fetch('http://127.0.0.1:8000/api/jobs/getalljobs');
        const data = await response.json();
console.log("Jobs loaded from backend:", data);
const list = Array.isArray(data) ? data : data.jobs || data.data || data.results || [];
setJobs(list);
      } catch (error) {
        console.error("Error fetching jobs from backend:", error);
      }
    };

    fetchJobs();
  }, []);

  // --- 2. FILTER LOGIC ---
  const filteredJobs = useMemo(() => {
    return jobs.filter((item) => { 
      const matchesSearch = item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.company?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesShift = shiftFilter === 'All' || item.shift === shiftFilter;
      return matchesSearch && matchesShift;
    });
  }, [searchTerm, shiftFilter, jobs]);

  // --- 3. VIEW SWITCHER ---
  if (view === 'detail') {
    return <JobDetail job={selectedJob} onBack={() => setView('list')} onApply={() => setView('apply')} />;
  }
  if (view === 'apply') {
    return <JobApplyForm job={selectedJob} onBack={() => setView('detail')} />;
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a3e2f', mb: 1 }}>
          Part-time Jobs
        </Typography>
        <Typography variant="body1" sx={{ color: '#555', mb: 3 }}>
          Earn while you learn with flexible opportunities in your domain.
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 5, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search roles or companies..."
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              width: { xs: '100%', md: 350 },
              '& .MuiOutlinedInput-root': { borderRadius: 10, bgcolor: '#fff', fontSize: '0.85rem' }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: '#1a3e2f' }} />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            select
            value={shiftFilter}
            size="small"
            onChange={(e) => setShiftFilter(e.target.value)}
            sx={{
              width: { xs: '100%', md: 180 },
              '& .MuiOutlinedInput-root': { borderRadius: 10, bgcolor: '#fff', fontSize: '0.85rem' }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AccessTimeIcon fontSize="small" sx={{ color: '#1a3e2f' }} />
                </InputAdornment>
              ),
            }}
          >
            <MenuItem value="All">All Shifts</MenuItem>
            <MenuItem value="Morning">Morning</MenuItem>
            <MenuItem value="Evening">Evening</MenuItem>
            <MenuItem value="Night">Night</MenuItem>
            <MenuItem value="Flexible">Flexible</MenuItem>
          </TextField>

          <Button
            variant="contained"
            sx={{
              borderRadius: 10, bgcolor: '#1a3e2f', textTransform: 'none', px: 4, fontWeight: 'bold', height: '40px',
              '&:hover': { bgcolor: '#122b21' }
            }}
          >
            Find Jobs
          </Button>
        </Stack>
      </Box>

      <Grid container spacing={3}>
        {filteredJobs.map((job) => (
         <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={job.id}>
            <Card
              sx={{
                height: '350px', width: '350px', display: 'flex', flexDirection: 'column', borderRadius: 4, transition: 'all 0.3s ease', border: '1px solid #eef2f0',
                '&:hover': { transform: 'translateY(-5px)', boxShadow: '0px 12px 30px rgba(26, 62, 47, 0.15)', borderColor: '#1a3e2f' }
              }}
            >
              <CardContent sx={{ p: 3, flexGrow: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar variant="rounded" sx={{ bgcolor: '#e8f5e9', color: '#1a3e2f', width: 48, height: 48 }}>
                    <BusinessCenterIcon />
                  </Avatar>
                  <Chip label={job.domain} size="small" sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f', fontWeight: 600, borderRadius: 1 }} />
                </Stack>

                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a3e2f', mb: 0.5, lineHeight: 1.2 }}>
                  {job.title}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 2 }}>
                  <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 500 }}>{job.company}</Typography>
                  <VerifiedIcon sx={{ fontSize: 16, color: '#2e7d32' }} />
                </Stack>

                <Stack spacing={1.5}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOnIcon sx={{ fontSize: 18, color: '#666' }} />
                    <Typography variant="body2" color="#444">
                      {job.location || "Location Not Specified"}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PaymentsIcon sx={{ fontSize: 18, color: '#666' }} />
                    <Typography variant="body2" color="#444" sx={{ fontWeight: 700 }}>
                      {job.pay || "Pay Not Specified"}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTimeIcon sx={{ fontSize: 18, color: '#666' }} />
                    <Typography variant="body2" color="#444">
                      {job.shift ? `${job.shift} Shift` : "Shift Not Specified"}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => { setSelectedJob(job); setView('detail'); }}
                  sx={{
                    borderRadius: 2, color: '#1a3e2f', borderColor: '#1a3e2f', textTransform: 'none', fontWeight: 'bold',
                    '&:hover': { bgcolor: '#1a3e2f', color: '#fff', borderColor: '#1a3e2f' }
                  }}
                >
                  Quick Apply
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PartTimeJobs;