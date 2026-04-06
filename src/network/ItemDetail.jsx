import React, { useContext, useState, useEffect } from 'react';
import { 
  Box, Button, Typography, Paper, Avatar, Divider, 
  Grid, Chip, Stack, List, ListItem, ListItemIcon, 
  ListItemText, Card, CardContent, LinearProgress, IconButton 
} from '@mui/material';
import { 
  ArrowBack, Email, Language, LinkedIn, 
  CalendarToday, LocationOn, Verified, 
  CheckCircleOutline, InfoOutlined,
  Share, BookmarkBorder, Send
} from '@mui/icons-material';
import axios from 'axios';
import { DashboardContext } from './context/DashboardContext.jsx';

export default function ItemDetail() {
  const { selectedItem, setSelectedItem } = useContext(DashboardContext);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  // Determine the "Category" of the selected item
  const isEvent = selectedItem?.type && selectedItem?.capacity !== undefined;
  const isMentor = !!selectedItem?.expertise;

  const handleAction = async () => {
    setIsProcessing(true);
    try {
      if (isEvent) {
        // Logic for event registration
        // Assuming you might add an endpoint like /portal/items/{id}/register
        await axios.post(`http://127.0.0.1:8000/portal/items/${selectedItem.id}/register`, {
          studentEmail: "user@example.com" // Replace with actual logged-in user email
        });
        setIsRegistered(true);
        alert("Successfully registered for the event!");
      } else if (isMentor) {
        // Logic for mentorship request
        // Reusing your booking endpoint or similar
        await axios.post(`http://127.0.0.1:8000/mentors/book`, {
          mentorId: selectedItem.id,
          mentorName: selectedItem.name,
          email: "user@example.com" // Replace with actual user info
        });
        alert("Mentorship request sent!");
      }
    } catch (error) {
      console.error("Action failed:", error);
      // Fallback for UI demonstration if endpoint doesn't exist yet
      if (isEvent) setIsRegistered(true);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!selectedItem) return null;

  return (
    <Box sx={{ animation: 'fadeIn 0.4s ease-out', p: 3 }}>
      {/* Top Navigation Row */}
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => setSelectedItem(null)}
          sx={{ fontWeight: 700, color: 'text.secondary', textTransform: 'none' }}
        >
          Back to Dashboard
        </Button>
        <Stack direction="row" spacing={1}>
          <IconButton size="small"><Share fontSize="small" /></IconButton>
          <IconButton size="small"><BookmarkBorder fontSize="small" /></IconButton>
        </Stack>
      </Box>

      <Grid container spacing={4}>
        {/* LEFT COLUMN: Main Info */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid #e0e0e0', boxShadow: 'none' }}>
            <Box display="flex" alignItems="center" gap={3} mb={4}>
              <Avatar 
                sx={{ 
                  width: 100, height: 100, 
                  bgcolor: isEvent ? '#fde68a' : '#1b3a2f',
                  color: isEvent ? 'black' : 'white',
                  fontSize: 40, fontWeight: 800
                }}
              >
                {(selectedItem.name || selectedItem.title)?.[0]}
              </Avatar>
              <Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="h4" fontWeight={800}>
                    {selectedItem.name || selectedItem.title}
                  </Typography>
                  <Verified color="primary" fontSize="small" />
                </Box>
                <Typography variant="h6" color="text.secondary">
                  {selectedItem.role || selectedItem.type} • {selectedItem.org || selectedItem.venue}
                </Typography>
                <Stack direction="row" spacing={1} mt={1} flexWrap="wrap" gap={1}>
                  {(selectedItem.tags || selectedItem.expertise || []).map(tag => (
                    <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ borderRadius: 1 }} />
                  ))}
                </Stack>
              </Box>
            </Box>

            <Typography variant="h6" fontWeight={700} gutterBottom>Description</Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#444', mb: 4 }}>
              {selectedItem.description || "No description provided for this item."}
            </Typography>

            {isEvent && selectedItem.agenda && (
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>Event Agenda</Typography>
                <List sx={{ bgcolor: '#f8f9fa', borderRadius: 3, p: 2 }}>
                  {selectedItem.agenda.map((item, index) => (
                    <ListItem key={index}>
                      <ListItemIcon><CheckCircleOutline color="primary" /></ListItemIcon>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* RIGHT COLUMN: Sidebar */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            <Card sx={{ borderRadius: 4, bgcolor: '#1b3a2f', color: 'white', p: 1 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>{isEvent ? 'Registration' : 'Connect'}</Typography>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
                
                {isEvent ? (
                  <>
                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <Typography variant="caption">Seats Filled</Typography>
                      <Typography variant="caption">{selectedItem.registered}/{selectedItem.capacity}</Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={(selectedItem.registered / selectedItem.capacity) * 100 || 0} 
                      sx={{ mb: 3, height: 8, borderRadius: 4, bgcolor: 'rgba(255,255,255,0.2)', '& .MuiLinearProgress-bar': { bgcolor: '#fde68a' } }}
                    />
                    <Button 
                      fullWidth variant="contained" 
                      sx={{ bgcolor: '#fde68a', color: 'black', fontWeight: 800, '&:hover': { bgcolor: '#fcd34d' } }}
                      onClick={handleAction}
                      disabled={isRegistered || isProcessing}
                    >
                      {isRegistered ? 'Already Registered' : 'Register for Free'}
                    </Button>
                  </>
                ) : (
                  <>
                    <Typography variant="body2" sx={{ mb: 3, opacity: 0.8 }}>
                      Request a professional connection or mentorship session with {selectedItem.name?.split(' ')[0]}.
                    </Typography>
                    <Button 
                      fullWidth variant="contained"
                      sx={{ bgcolor: '#fde68a', color: 'black', fontWeight: 800, '&:hover': { bgcolor: '#fcd34d' } }}
                      onClick={handleAction}
                      disabled={isProcessing}
                    >
                      Request Mentorship
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>

            <Paper sx={{ p: 3, borderRadius: 4, border: '1px solid #e0e0e0', boxShadow: 'none' }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>Details</Typography>
              <Stack spacing={2.5}>
                <DetailRow icon={<Email fontSize="small" color="primary" />} label="Email Address" value={selectedItem.email || 'info@portal.org'} />
                <DetailRow icon={<LocationOn fontSize="small" color="primary" />} label="Location" value={selectedItem.location || selectedItem.venue} />
                {selectedItem.date && (
                  <DetailRow icon={<CalendarToday fontSize="small" color="primary" />} label="Schedule" value={`${selectedItem.date} @ ${selectedItem.time || 'TBD'}`} />
                )}
              </Stack>
            </Paper>

            <Box sx={{ p: 2, bgcolor: '#fff9c4', borderRadius: 3, display: 'flex', gap: 2 }}>
               <InfoOutlined color="warning" />
               <Typography variant="caption" color="warning.dark">
                 Note: Profiles are verified. Ensure you have your ID ready for physical events.
               </Typography>
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

// Reusable Detail Row Component
function DetailRow({ icon, label, value }) {
  return (
    <Box display="flex" alignItems="center" gap={2}>
      {icon}
      <Box>
        <Typography variant="caption" color="text.secondary" display="block">{label}</Typography>
        <Typography variant="body2" fontWeight={600}>{value}</Typography>
      </Box>
    </Box>
  );
}