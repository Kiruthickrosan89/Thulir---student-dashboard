import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, Typography, Button, Grid, Card, Stack, Chip, Divider, List, ListItem, ListItemIcon, ListItemText, Avatar 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PaymentsIcon from '@mui/icons-material/Payments';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VerifiedIcon from '@mui/icons-material/Verified';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const JobDetail = ({ job, onBack, onApply }) => {
  const navigate = useNavigate();

  if (!job) {
    return (
      <Box sx={{ p: 5, textAlign: 'center' }}>
        <Typography>No job selected.</Typography>
        <Button onClick={onBack}>Return to List</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={onBack}
        sx={{ color: '#1a3e2f', mb: 3, fontWeight: 'bold', textTransform: 'none' }}
      >
        Back to Jobs
      </Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 4, borderRadius: 4, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', width: '700px' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a3e2f', mb: 1 }}>{job.title}</Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="h6" color="textSecondary">{job.company}</Typography>
                  <VerifiedIcon sx={{ color: '#2e7d32', fontSize: 20 }} />
                </Stack>
              </Box>
              <Chip label={job.domain} sx={{ bgcolor: '#e8f5e9', color: '#1a3e2f', fontWeight: 'bold' }} />
            </Stack>
            
            <Divider sx={{ my: 4 }} />
            
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Role Overview</Typography>
            <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, mb: 4 }}>{job.description}</Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Responsibilities</Typography>
            <List sx={{ mb: 4 }}>
              {/* Added optional chaining here to prevent the .map error */}
              {job.tasks?.map((task, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemIcon sx={{ minWidth: 35 }}><CheckCircleOutlineIcon color="success" /></ListItemIcon>
                  <ListItemText primary={task} sx={{ color: '#555' }} />
                </ListItem>
              ))}
            </List>

            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Requirements</Typography>
            <List>
              {/* Added optional chaining here to prevent the .map error */}
              {job.requirements?.map((req, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemIcon sx={{ minWidth: 35 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#1a3e2f' }} />
                  </ListItemIcon>
                  <ListItemText primary={req} sx={{ color: '#555' }} />
                </ListItem>
              ))}
            </List>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 4, position: 'sticky', top: 24, border: '1px solid #e0e6e2', boxShadow: '0px 10px 30px rgba(0,0,0,0.04)', width: '300px' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: '#1a3e2f' }}>Summary</Typography>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><PaymentsIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">PAY</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{job.pay}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><AccessTimeIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">SHIFT</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{job.shift}</Typography>
                </Box>
              </Box>
            </Stack>
            <Button 
              fullWidth 
              variant="contained" 
              onClick={onApply} 
              sx={{ mt: 4, bgcolor: '#1a3e2f', py: 1.5, borderRadius: 3, fontWeight: 'bold', textTransform: 'none', '&:hover': { bgcolor: '#122b21' } }}
            >
              Quick Apply
            </Button>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default JobDetail;