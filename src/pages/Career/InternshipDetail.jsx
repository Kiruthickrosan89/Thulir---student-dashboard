import React from 'react';
import { 
  Box, Typography, Button, Grid, Card, Stack, Chip, Divider, List, ListItem, ListItemIcon, ListItemText, Avatar 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PaymentsIcon from '@mui/icons-material/Payments';
import VerifiedIcon from '@mui/icons-material/Verified';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

const InternshipDetail = ({ internship, onBack, onApply }) => {

  // 3. Safety check to prevent "internship is not defined" error
  if (!internship) {
    return (
      <Box sx={{ p: 5, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Internship details not found.</Typography>
        <Button 
          variant="contained" 
          onClick={onBack}
          sx={{ bgcolor: '#1a3e2f', '&:hover': { bgcolor: '#122b21' } }}
        >
          Back to Listings
        </Button>
      </Box>
    );
  }
  const job = internship;

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={onBack} 
        sx={{ color: '#1a3e2f', mb: 3, fontWeight: 'bold', textTransform: 'none' }}
      >
        Back to Listings
      </Button>

      <Grid container spacing={4}>
        {/* Left Column: Role Details */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 4, borderRadius: 4, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', width: '700px' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a3e2f', mb: 1 }}>
                  {job.title}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="h6" color="textSecondary">{job.company}</Typography>
                  <VerifiedIcon sx={{ color: '#2e7d32', fontSize: 20 }} />
                </Stack>
              </Box>
              <Chip label={job.domain} sx={{ bgcolor: '#e8f5e9', color: '#1a3e2f', fontWeight: 'bold' }} />
            </Stack>
            
            <Divider sx={{ my: 4 }} />
            
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>About the Role</Typography>
            <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, mb: 4 }}>{job.description}</Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Responsibilities</Typography>
            <List sx={{ mb: 4 }}>
             
              {job.responsibilities?.map((item, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemIcon sx={{ minWidth: 35 }}><CheckCircleOutlineIcon color="success" /></ListItemIcon>
                  <ListItemText primary={item} sx={{ color: '#555' }} />
                </ListItem>
              ))}
            </List>

            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Requirements</Typography>
            <List>
              {job.requirements?.map((item, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemIcon sx={{ minWidth: 35 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#1a3e2f' }} />
                  </ListItemIcon>
                  <ListItemText primary={item} sx={{ color: '#555' }} />
                </ListItem>
              ))}
            </List>
          </Card>
        </Grid>

        {/* Right Column: Sticky Action Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 4, position: 'sticky', top: 24, border: '1px solid #e0e6e2', boxShadow: '0px 10px 30px rgba(0,0,0,0.04)', width: '300px' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: '#1a3e2f' }}>Summary</Typography>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><LocationOnIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">LOCATION</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{job.location}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><PaymentsIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">STIPEND</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{job.stipend}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><CalendarTodayIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">DURATION</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{job.duration}</Typography>
                </Box>
              </Box>
            </Stack>

            <Button 
              fullWidth 
              variant="contained" 
              size="large"
              onClick={onApply} // 5. Fixed: use onApply prop
              sx={{ 
                mt: 4, 
                bgcolor: '#1a3e2f', 
                borderRadius: 3, 
                py: 1.5, 
                fontWeight: 'bold',
                textTransform: 'none',
                '&:hover': { bgcolor: '#122b21' } 
              }}
            >
              Apply Now
            </Button>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default InternshipDetail;