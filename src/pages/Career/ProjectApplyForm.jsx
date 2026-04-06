import React from 'react';
import { 
  Box, Typography, Button, TextField, Card, Stack, Container, IconButton, Grid 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

const ProjectApplyForm = ({ project, onBack }) => {

  if (!project) {
    return (
      <Box sx={{ p: 5, textAlign: 'center' }}>
        <Typography>No project selected for proposal.</Typography>
        <Button onClick={onBack}>Return to List</Button>
      </Box>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = localStorage.getItem("email");

    // UNIFIED DATA OBJECT: Keys here match the 'name' attributes below
   const applicationData = {
  email: email || "",
  project_id: project?.id || project?._id || project?.title || "",
  company: project?.company || project?.startup || "",
  portfolio_url: formData.get("portfolio_url") || "",
  availability: Number(formData.get("availability")) || 0,
  experience: formData.get("experience") || "",
  reason: formData.get("reason") || "",
  applied_at: new Date().toISOString()
};
    console.log("Sending Data:", applicationData);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/projects/projectapply",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(applicationData)
        }
      );

      if (response.ok) {
        alert(`Proposal submitted successfully to ${applicationData.company}!`);
        onBack(); // Go back to the list after success
      } else {
        const result = await response.json();
        console.error("FastAPI Error:", result);
        alert("Submission failed. Check console for details.");
      }
    } catch (error) {
      console.error("Connection Error:", error);
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      <Container maxWidth="md">
        <IconButton onClick={onBack} sx={{ mb: 2 }}><ArrowBackIcon /></IconButton>
        
        <Card sx={{ p: 4, borderRadius: 4, boxShadow: '0px 10px 30px rgba(0,0,0,0.05)' }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
            <RocketLaunchIcon sx={{ color: '#1a3e2f' }} />
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a3e2f' }}>
              Project Proposal
            </Typography>
          </Stack>
          
          <Typography variant="body2" color="textSecondary" sx={{ mb: 4 }}>
            Applying for: <strong>{project.title}</strong> at {project.startup || project.company}
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField 
                    name="portfolio_url" 
                    label="Portfolio/GitHub URL" 
                    fullWidth 
                    variant="outlined" 
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField 
                    name="availability" 
                    label="Weekly Availability (Hours)" 
                    type="number" 
                    fullWidth 
                    variant="outlined" 
                  />
                </Grid>
              </Grid>

              <TextField 
                name="experience"
                label="Relevant Technical Experience" 
                placeholder="List similar projects you've worked on..."
                multiline 
                rows={3} 
                fullWidth 
                variant="outlined" 
              />

              <TextField 
                name="reason"
                label="Why do you want to join this project?" 
                multiline 
                rows={4} 
                fullWidth 
                variant="outlined" 
                required 
              />

              <Button 
                type="submit" 
                variant="contained" 
                size="large"
                sx={{ 
                  bgcolor: '#1a3e2f', 
                  py: 1.5, 
                  fontWeight: 'bold', 
                  borderRadius: 2,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#122b21' } 
                }}
              >
                Submit Proposal
              </Button>
            </Stack>
          </form>
        </Card>
      </Container>
    </Box>
  );
};

export default ProjectApplyForm;