import React, { useState, useEffect, useMemo } from 'react';
import InternshipDetail from "./InternshipDetail";
import IntershipApplyForm from "./IntershipApplyForm";
import {
  Box, Typography, TextField, InputAdornment, MenuItem, Grid, Card, CardContent, Button, Avatar, Chip, Stack, IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import PaymentsIcon from '@mui/icons-material/Payments';
import VerifiedIcon from '@mui/icons-material/Verified';
import EastIcon from '@mui/icons-material/East';
import CloseIcon from "@mui/icons-material/Close";


const Internships = () => {

  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState('list');
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [internships, setInternships] = useState([]);

  const [applications, setApplications] = useState([]);
  const [showApplications, setShowApplications] = useState(false);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/internships/getallinternships');
        const data = await response.json();
        console.log("from backend internship datas", data);
        // Extract array from object - adjust key name to match your API
        const list = Array.isArray(data) ? data : data.internships || data.data || data.results || [];
        setInternships(list);
      } catch (error) {
        console.error("Error fetching from backend:", error);
      }
    };
    fetchInternships();
  }, []);

  const filteredInternships = useMemo(() => {
    return internships.filter((item) => {
      const title = (item.title || "").toLowerCase();
      const company = (item.company || "").toLowerCase();
      const location = (item.location || "").toLowerCase();

      const search = searchTerm.toLowerCase();
      const matchesSearch = title.includes(search) || company.includes(search);

      // Filter logic for Location
      const matchesLocation = locationFilter === "All" ||
        location.includes(locationFilter.toLowerCase());

      return matchesSearch && matchesLocation;
    });
  }, [searchTerm, locationFilter, internships]);

  if (view === 'detail') {
    return (
      <InternshipDetail
        internship={selectedInternship}
        onBack={() => setView('list')}
        onApply={() => setView('apply')}
      />
    );
  }

  if (view === 'apply') {
    return (
      <IntershipApplyForm
        internship={selectedInternship}
        onBack={() => setView('detail')}
      />
    );
  }


  const fetchApplications = async () => {

    try {

      const email = localStorage.getItem("email");

      const response = await fetch(
        `http://127.0.0.1:8000/api/internships/myapplications?email=${email}`
      );

      const data = await response.json();

      console.log("Applications from backend:", data);

      // Backend already returns an array
      setApplications(Array.isArray(data) ? data : []);

      setShowApplications(true);

    } catch (error) {
      console.error("Error fetching applications:", error);
    }

  };
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>

      <Box sx={{ mb: 6 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 900, color: '#1a3e2f', letterSpacing: '-1.5px', mb: 1 }}>
              Explore Internships
            </Typography>
            <Stack direction="row" alignItems="center" spacing={1}>
              <WorkOutlineIcon sx={{ color: '#1a3e2f', fontSize: '1.2rem' }} />
              <Typography variant="body1" sx={{ color: '#5a7167', fontWeight: 500 }}>
                Based on your interest in IT, Robotics/AI, and Cybersecurity
              </Typography>
            </Stack>
          </Box>

          {/* Professional "My Applications" Button */}
          <Button
            onClick={fetchApplications}
            endIcon={<EastIcon />}
            sx={{
              bgcolor: '#fff',
              color: '#1a3e2f',
              borderRadius: '16px',
              px: 3,
              py: 1.5,
              fontWeight: 'bold',
              textTransform: 'none',
              boxShadow: '0 4px 20px rgba(26, 62, 47, 0.08)',
              border: '1px solid rgba(26, 62, 47, 0.1)',
              '&:hover': {
                bgcolor: '#1a3e2f',
                color: '#fff',
                transform: 'translateY(-3px)',
                boxShadow: '0 8px 25px rgba(26, 62, 47, 0.2)',
              },
              transition: '0.3s'
            }}
          >
            My Applications
          </Button>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ mb: 5, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search by title or company..."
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
            value={locationFilter}
            size="small"
            onChange={(e) => setLocationFilter(e.target.value)}
            sx={{
              width: { xs: '100%', md: 180 },
              '& .MuiOutlinedInput-root': { borderRadius: 10, bgcolor: '#fff', fontSize: '0.85rem' }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOnIcon fontSize="small" sx={{ color: '#1a3e2f' }} />
                </InputAdornment>
              ),
            }}
          >
            <MenuItem value="All">All Locations</MenuItem>
            <MenuItem value="Remote">Remote</MenuItem>
            <MenuItem value="Chennai">Chennai</MenuItem>
            <MenuItem value="Bangalore">Bangalore</MenuItem>
          </TextField>

          <Button
            variant="contained"
            sx={{
              borderRadius: 10, bgcolor: '#1a3e2f', textTransform: 'none', px: 4, fontWeight: 'bold', height: '40px',
              '&:hover': { bgcolor: '#122b21' }
            }}
          >
            Search
          </Button>
        </Stack>
      </Box>

      <Grid container spacing={3}>
        {filteredInternships.map((job, index) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={job.id || index}>
            <Card
              sx={{
                display: 'flex', flexDirection: 'column', width: '350px', height: '350px', borderRadius: 4,
                transition: 'all 0.3s ease', border: '1px solid #eef2f0',
                '&:hover': { transform: 'translateY(-5px)', boxShadow: '0px 12px 30px rgba(26, 62, 47, 0.15)', borderColor: '#1a3e2f' }
              }}
            >
              <CardContent sx={{ p: 3, flexGrow: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar
                    variant="rounded"
                    sx={{ bgcolor: '#e8f5e9', color: '#1a3e2f', width: 48, height: 48, fontWeight: 'bold' }}
                  >
                    {job.company?.charAt(0) || "?"}
                  </Avatar>
                  <Chip label={job.domain} size="small" sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f', fontWeight: 600 }} />
                </Stack>

                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a3e2f', mb: 0.5, lineHeight: 1.2 }}>
                  {job.title || job.Title || job.internshipTitle || "Untitled"}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 2 }}>
                  <Typography variant="body2" color="textSecondary">{job.company}</Typography>
                  <VerifiedIcon sx={{ fontSize: 16, color: '#2e7d32' }} />
                </Stack>

                <Stack spacing={1.5}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOnIcon sx={{ fontSize: 18, color: '#666' }} />
                    <Typography variant="body2" color="#444">{job.location}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PaymentsIcon sx={{ fontSize: 18, color: '#666' }} />
                    <Typography variant="body2" color="#444">{job.stipend}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <WorkOutlineIcon sx={{ fontSize: 18, color: '#666' }} />
                    <Typography variant="body2" color="#444">{job.role}</Typography>
                  </Box>
                </Stack>
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => {
                    setSelectedInternship(job);
                    setView('detail');
                  }}
                  sx={{
                    borderRadius: 2, color: '#1a3e2f', borderColor: '#1a3e2f', textTransform: 'none', fontWeight: 'bold',
                    '&:hover': { bgcolor: '#1a3e2f', color: '#fff' }
                  }}
                >
                  View Details
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      {/* Professional Overlay Section */}
      {showApplications && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(26, 62, 47, 0.4)", // Translucent Forest Green
            backdropFilter: "blur(10px)", // Glassmorphism
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1300,
            p: 2
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: "650px",
              maxHeight: "85vh",
              overflowY: "auto",
              backgroundColor: "#f7fff7", // Mint Background
              borderRadius: "28px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              p: 4,
              position: "relative",
              border: "1px solid rgba(255, 255, 255, 0.3)"
            }}
          >
            {/* Header Section */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a3e2f', letterSpacing: '-0.5px' }}>
                  My Applications
                </Typography>
                <Typography variant="body2" sx={{ color: '#5a7167' }}>
                  You have submitted {applications.length} applications
                </Typography>
              </Box>
              <IconButton
                onClick={() => setShowApplications(false)}
                sx={{
                  bgcolor: '#fff',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: '0.3s',
                  '&:hover': { bgcolor: '#ff4d4d', color: '#fff', transform: 'rotate(90deg)' }
                }}
              >
                <CloseIcon />
              </IconButton>
            </Stack>

            {applications?.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <WorkOutlineIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                <Typography sx={{ color: '#666' }}>No applications submitted yet.</Typography>
              </Box>
            ) : (
              <Stack spacing={3}>
                {applications.map((app, index) => (
                  <Card
                    key={index}
                    sx={{
                      borderRadius: "20px",
                      border: '1px solid rgba(26, 62, 47, 0.1)',
                      transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                      overflow: 'visible',
                      position: 'relative',
                      '&:hover': {
                        transform: "scale(1.02)",
                        boxShadow: "0 20px 40px rgba(26, 62, 47, 0.12)",
                        borderColor: '#1a3e2f'
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                        <Avatar
                          sx={{
                            bgcolor: "#1a3e2f",
                            width: 56,
                            height: 56,
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            boxShadow: '0 4px 10px rgba(26, 62, 47, 0.3)'
                          }}
                        >
                          {app.company?.charAt(0)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', lineHeight: 1.2 }}>
                            {app.internshipTitle}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#555', fontWeight: 500 }}>
                            {app.company}
                          </Typography>
                        </Box>
                        <Chip
                          label="Under Review"
                          size="small"
                          sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontWeight: 700, borderRadius: '8px' }}
                        />
                      </Stack>

                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: '#999', fontWeight: 600, textTransform: 'uppercase' }}>Links</Typography>
                          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                            <Chip label="LinkedIn" size="small" variant="outlined" component="a" href={app.linkedinUrl} clickable sx={{ borderRadius: '6px' }} />
                            <Chip label="GitHub" size="small" variant="outlined" component="a" href={app.githubUrl} clickable sx={{ borderRadius: '6px' }} />
                          </Stack>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: '#999', fontWeight: 600, textTransform: 'uppercase' }}>Key Skills</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#333' }}>
                            {app.skills?.join(", ") || "General"}
                          </Typography>
                        </Grid>
                      </Grid>

                      <Box sx={{ mt: 2, p: 2, bgcolor: '#f0f4f2', borderRadius: '12px' }}>
                        <Typography variant="caption" sx={{ color: '#5a7167', fontWeight: 700, display: 'block', mb: 0.5 }}>WHY INTERESTED:</Typography>
                        <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#444' }}>
                          "{app.interestReason}"
                        </Typography>
                      </Box>

                      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                        <Typography variant="caption" sx={{ color: '#0c5d17' }}>
                          Applied on {new Date(app.submitted_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );

};

export default Internships;
