import React from 'react';
// 1. Cleaned up imports - removed useParams as we use props now
import { 
  Box, Typography, Button, Grid, Card, Stack, Chip, Divider, List, ListItem, ListItemIcon, ListItemText, Avatar 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import CodeIcon from '@mui/icons-material/Code';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PaymentsIcon from '@mui/icons-material/Payments';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// 2. Accept project, onBack, and onApply as props
const ProjectDetail = ({ project, onBack, onApply }) => {

  // 3. Safety check to prevent crashes if project data is missing
  if (!project) {
    return (
      <Box sx={{ p: 5, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Project details not found.</Typography>
        <Button 
          variant="contained" 
          onClick={onBack}
          sx={{ bgcolor: '#1a3e2f', '&:hover': { bgcolor: '#122b21' } }}
        >
          Back to Projects
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      {/* Navigation */}
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={onBack} // 4. Fixed: use onBack prop
        sx={{ color: '#1a3e2f', mb: 3, fontWeight: 'bold', textTransform: 'none' }}
      >
        Back to Projects
      </Button>

      <Grid container spacing={4}>
        {/* Left Column: Project Scope */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 4, borderRadius: 4, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', width: '700px' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a3e2f', mb: 1 }}>
                  {project.title}
                </Typography>
                <Typography variant="h6" color="textSecondary">
                  {project.startup} • {project.domain}
                </Typography>
              </Box>
              <Chip 
                label={project.type} 
                sx={{ 
                  bgcolor: project.type === 'Paid' ? '#e8f5e9' : '#f5f5f5', 
                  color: project.type === 'Paid' ? '#2e7d32' : '#757575', 
                  fontWeight: 'bold' 
                }} 
              />
            </Stack>
            
            <Divider sx={{ my: 4 }} />
            
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Project Overview</Typography>
            <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, mb: 4 }}>
              {project.description}
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Key Tasks</Typography>
            <List sx={{ mb: 4 }}>
              {/* Optional chaining added for safety */}
              {project.tasks?.map((task, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemIcon sx={{ minWidth: 35 }}><CheckCircleOutlineIcon color="success" /></ListItemIcon>
                  <ListItemText primary={task} sx={{ color: '#555' }} />
                </ListItem>
              ))}
            </List>

            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', mb: 2 }}>Tech Stack</Typography>
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
              {project.tech?.map((t) => (
                <Chip key={t} label={t} icon={<CodeIcon fontSize="small" />} variant="outlined" sx={{ borderRadius: 2 }} />
              ))}
            </Stack>
          </Card>
        </Grid>

        {/* Right Column: Project Sidebar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, borderRadius: 4, position: 'sticky', top: 24, border: '1px solid #e0e6e2', boxShadow: '0px 10px 30px rgba(0,0,0,0.04)', width: '300px'}}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: '#1a3e2f' }}>Collaboration Details</Typography>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><AccessTimeIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">TIMELINE</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{project.duration}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><PaymentsIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">COMPENSATION</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {project.type === 'Paid' ? 'Stipend Included' : 'Unpaid (Certificate)'}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#f0f4f2', color: '#1a3e2f' }}><RocketLaunchIcon /></Avatar>
                <Box>
                  <Typography variant="caption" color="textSecondary">STARTUP</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{project.startup}</Typography>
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
              Apply to Project
            </Button>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProjectDetail;