import React, { useContext, useState } from 'react';
import { 
  Box, Grid, Card, CardContent, Typography, Button, 
  Chip, Stack, InputAdornment, TextField,
  LinearProgress, Divider, Paper, Avatar
} from '@mui/material';
import { 
  CalendarToday, LocationOn, Search, 
  LocalFireDepartment, ArrowBack, AccessTime, 
  AssignmentInd, Email, Phone, AppRegistration,
  PlayCircleFilled
} from '@mui/icons-material';
import { DashboardContext } from '../context/DashboardContext.jsx';

// --- 1. ENHANCED FORM DESIGN ---
const FinalRegistration = ({ event, onBack }) => (
  <Box sx={{ p: { xs: 2, sm: 6 }, display: 'flex', justifyContent: 'center', minHeight: '80vh' }}>
    <Paper elevation={0} sx={{ p: 4, maxWidth: '500px', width: '100%', border: '1px solid #e2e8f0', borderRadius: 4, bgcolor: '#ffffff' }}>
      <Stack alignItems="center" spacing={1} sx={{ mb: 4 }}>
        <Box sx={{ p: 1.5, bgcolor: '#f0fdf4', borderRadius: '50%', color: '#16a34a' }}>
          <AppRegistration fontSize="large" />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>Complete Registration</Typography>
        <Typography variant="body2" color="text.secondary">Entering details for: {event.title}</Typography>
      </Stack>

      <Stack spacing={2.5}>
        <TextField 
          fullWidth label="Full Name" variant="outlined" 
          InputProps={{ startAdornment: <InputAdornment position="start"><AssignmentInd sx={{ color: '#94a3b8' }} /></InputAdornment> }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
        />
        <TextField 
          fullWidth label="Email Address" variant="outlined" 
          InputProps={{ startAdornment: <InputAdornment position="start"><Email sx={{ color: '#94a3b8' }} /></InputAdornment> }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
        />
        <TextField 
          fullWidth label="Phone Number" variant="outlined" 
          InputProps={{ startAdornment: <InputAdornment position="start"><Phone sx={{ color: '#94a3b8' }} /></InputAdornment> }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
        />
        
        <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Button 
            variant="contained" size="large" 
            sx={{ borderRadius: 3, py: 1.5, fontWeight: 700, textTransform: 'none', boxShadow: 'none' }}
            onClick={() => alert('Registration Submitted!')}
          >
            Submit Registration
          </Button>
          <Button variant="text" onClick={onBack} sx={{ color: '#64748b', textTransform: 'none' }}>
            Go Back
          </Button>
        </Box>
      </Stack>
    </Paper>
  </Box>
);

// --- 2. DETAIL PAGE (Increased Gap and Layout Refinement) ---
const EventDetailView = ({ event, onBack, onRegister }) => {
  const agendaItems = [
    { time: "09:00 AM", title: "Registration & Welcome Coffee", desc: "Get your badges and meet fellow participants." },
    { time: "10:30 AM", title: "Keynote Session", desc: "Industry leaders discuss the future." },
    { time: "01:00 PM", title: "Interactive Workshop", desc: "Hands-on session with expert-led guidance." },
    { time: "04:00 PM", title: "Networking", desc: "Direct interaction with mentors." }
  ];

  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh', p: { xs: 2, sm: 6 } }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
        {/* Header Actions */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 8 }}>
          <Button startIcon={<ArrowBack />} onClick={onBack} sx={{ color: '#1b3a2f', fontWeight: 700 }}>
            BACK TO EXPLORE
          </Button>
          <Button 
            variant="contained" 
            onClick={onRegister}
            sx={{ bgcolor: '#1b3a2f', px: 5, py: 1.5, borderRadius: '12px', fontWeight: 800, textTransform: 'none', fontSize: '1rem', '&:hover': { bgcolor: '#144a2f' } }}
          >
            Register Now
          </Button>
        </Box>

        {/* Title Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="overline" sx={{ color: '#4caf50', fontWeight: 900, letterSpacing: 2 }}>EVENT OVERVIEW</Typography>
          <Typography variant="h2" sx={{ fontWeight: 900, color: '#1b3a2f', mb: 3, lineHeight: 1.1, fontSize: { xs: '2.5rem', md: '3.75rem' } }}>{event.title}</Typography>
          <Typography variant="body1" sx={{ color: '#64748b', fontSize: '1.2rem', maxWidth: '850px', lineHeight: 1.8 }}>
            Experience an immersive learning environment. This session is meticulously crafted to bridge the gap between theoretical knowledge and industry application.
          </Typography>
        </Box>

        {/* Content Section: Agenda Left, Details Right with LARGE GAP */}
        <Grid container spacing={10}> {/* Spacing 10 creates the large gap between columns */}
          {/* Agenda Column */}
          <Grid item xs={12} md={7.5}>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 6 }}>Event Agenda</Typography>
            <Stack spacing={0}>
              {agendaItems.map((item, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 4 }}>
                  <Stack alignItems="center">
                    <Avatar sx={{ bgcolor: index === 0 ? '#1b3a2f' : '#f1f5f9', color: index === 0 ? 'white' : '#1b3a2f', width: 44, height: 44, border: '1px solid #e2e8f0' }}>
                      <PlayCircleFilled fontSize="small" />
                    </Avatar>
                    {index !== agendaItems.length - 1 && <Box sx={{ width: '2px', height: '80px', bgcolor: '#f1f5f9' }} />}
                  </Stack>
                  <Box sx={{ pb: 6 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#4caf50', fontSize: '0.85rem' }}>{item.time}</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#1b3a2f', mt: 0.5 }}>{item.title}</Typography>
                    <Typography variant="body1" sx={{ color: '#64748b', mt: 1 }}>{item.desc}</Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Grid>

          {/* Details Column */}
          <Grid item xs={12} md={4.5}>
            <Paper elevation={0} sx={{ p: 5, borderRadius: 5, border: '1px solid #f1f5f9', bgcolor: '#f8fafc', position: 'sticky', top: 40 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 4 }}>Event Logistics</Typography>
              <Stack spacing={5}>
                <Stack direction="row" spacing={3} alignItems="center">
                  <Box sx={{ p: 2, bgcolor: 'white', borderRadius: 3, display: 'flex', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}><CalendarToday sx={{ color: '#1b3a2f' }} /></Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1 }}>DATE</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 800 }}>{event.date}</Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={3} alignItems="center">
                  <Box sx={{ p: 2, bgcolor: 'white', borderRadius: 3, display: 'flex', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}><AccessTime sx={{ color: '#1b3a2f' }} /></Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1 }}>TIME</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 800 }}>{event.time}</Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={3} alignItems="center">
                  <Box sx={{ p: 2, bgcolor: 'white', borderRadius: 3, display: 'flex', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}><LocationOn sx={{ color: '#1b3a2f' }} /></Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1 }}>VENUE</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 800 }}>{event.venue}</Typography>
                  </Box>
                </Stack>
              </Stack>
              
              <Divider sx={{ my: 5 }} />
              
              <Typography variant="body2" sx={{ color: '#64748b', fontStyle: 'italic', textAlign: 'center' }}>
                Please have your QR code ready at the entrance.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

// --- 3. MAIN PAGE (Exact Card Original Design) ---
export default function EventsPage() {
  const { events } = useContext(DashboardContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewState, setViewState] = useState({ mode: 'list', data: null });

  const filteredEvents = (events || []).filter(e => (e.title || "").toLowerCase().includes(searchTerm.toLowerCase()));

  if (viewState.mode === 'form') return <FinalRegistration event={viewState.data} onBack={() => setViewState({ mode: 'detail', data: viewState.data })} />;
  if (viewState.mode === 'detail') return <EventDetailView event={viewState.data} onBack={() => setViewState({ mode: 'list', data: null })} onRegister={() => setViewState({ mode: 'form', data: viewState.data })} />;

  return (
    <Box sx={{ p: { xs: 1, sm: 3 }, maxWidth: '1400px', mx: 'auto' }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b3a2f' }}>Upskilling Events</Typography>
          <Typography variant="body1" color="text.secondary">Participate in workshops, hackathons, and webinars.</Typography>
        </Box>
        <TextField 
          variant="outlined" size="small" placeholder="Search events..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> }}
          sx={{ bgcolor: 'white', borderRadius: 2, width: { xs: '100%', sm: 320 }, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredEvents.map((e) => {
          const occupancy = Math.round((e.registered / e.capacity) * 100);
          return (
            <Grid item xs={12} sm={6} md={6} lg={3} key={e.id} sx={{ display: 'flex' }}>
              <Card sx={{ 
                width: '100%', maxWidth: { xs: '100%', sm: 340, md: 340, lg: 320, xl: 320 },
                height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, 
                transition: 'all 0.3s ease', border: '1px solid #e0e7ff',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', borderColor: '#1b3a2f' } 
              }}>
                <Box sx={{ height: 100, background: 'linear-gradient(135deg, #1b3a2f 0%, #4caf50 100%)', p: 2, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Chip label={e.type} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700, fontSize: '0.65rem' }} />
                  {e.isHot && <LocalFireDepartment sx={{ color: '#ff9800' }} />}
                </Box>
                <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, fontSize: '1rem', color: '#1a202c', minHeight: '2.6em', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{e.title}</Typography>
                  <Stack spacing={1} sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={1}><CalendarToday sx={{ fontSize: 14, color: '#718096' }} /><Typography variant="caption" sx={{ fontWeight: 600 }}>{e.date}</Typography></Stack>
                    <Stack direction="row" alignItems="center" spacing={1}><LocationOn sx={{ fontSize: 14, color: '#718096' }} /><Typography variant="caption" sx={{ fontWeight: 600 }}>{e.venue}</Typography></Stack>
                  </Stack>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" justifyContent="space-between" mb={0.5}><Typography variant="caption" sx={{ fontWeight: 700 }}>Capacity</Typography><Typography variant="caption" sx={{ fontWeight: 800 }}>{occupancy}%</Typography></Stack>
                    <LinearProgress variant="determinate" value={occupancy} sx={{ height: 6, borderRadius: 3, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: occupancy > 80 ? '#ef4444' : '#1b3a2f' } }} />
                  </Box>
                </CardContent>
                <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
                  <Button 
                    fullWidth variant="contained" size="small" sx={{ borderRadius: 2, bgcolor: '#1b3a2f', fontWeight: 600, py: 1 }}
                    onClick={() => setViewState({ mode: 'detail', data: e })}
                  >
                    View Details
                  </Button>
                </Box>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}