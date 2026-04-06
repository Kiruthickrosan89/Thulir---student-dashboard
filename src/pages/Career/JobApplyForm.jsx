import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, Typography, Button, TextField, Card, Stack, Container, IconButton, MenuItem 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';

const JobApplyForm = ({ job, onBack }) => {
  // 1. Safety check to prevent errors if job data is missing
  if (!job) {
    return (
      <Box sx={{ p: 5, textAlign: 'center' }}>
        <Typography>No job selected for application.</Typography>
        <Button onClick={onBack}>Return to List</Button>
      </Box>
    );
  }
 const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);
  const email = localStorage.getItem("email"); 

  const applicationData = {
    email: email,  

    job_id: String(job.id),

    company: job.company,

    start_date: formData.get("start_date"),

    employment_status: formData.get("employment_status"),

    available_hours: Number(formData.get("available_hours")) || 0,

    notes: formData.get("notes") || ""
  };

  console.log("Sending Job Application:", applicationData);

  try {

    const response = await fetch(
      "http://127.0.0.1:8000/api/jobs/jobapply",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(applicationData)
      }
    );

    const result = await response.json();
    console.log("Server Response:", result);

    if (response.ok) {
      alert(`Application submitted successfully for ${job.title} at ${job.company}!`);
      onBack();
    } else {
      console.error("Backend Error Details:", result);
      alert("Submission failed. Please check the console for details.");
    }

  } catch (error) {
    console.error("Connection Error:", error);
  }
};
  return (
    <Box sx={{ p: 4, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      <Container maxWidth="sm">
        <IconButton onClick={onBack} sx={{ mb: 2 }}><ArrowBackIcon /></IconButton>
        
        <Card sx={{ p: 4, borderRadius: 4, boxShadow: '0px 10px 30px rgba(0,0,0,0.05)' }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
            <WorkOutlineIcon sx={{ color: '#1a3e2f' }} />
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a3e2f' }}>
              Quick Job Apply
            </Typography>
          </Stack>
          
          <Typography variant="body2" color="textSecondary" sx={{ mb: 4 }}>
           Applying for: {job.title} ({job.company}). Please confirm your availability.
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField 
                select 
                name="start_date"
                label="Earliest Start Date" 
                defaultValue="immediately" 
                fullWidth
              >
                <MenuItem value="immediately">Immediately</MenuItem>
                <MenuItem value="1week">In 1 Week</MenuItem>
                <MenuItem value="2weeks">In 2 Weeks</MenuItem>
              </TextField>

              <TextField 
              name="employment_status"
                label="Current Employment Status" 
                placeholder="e.g. Student, Freelancer" 
                fullWidth 
              />

              <TextField 
              name="available_hours"
                label="Total hours available per week" 
                type="number" 
                fullWidth 
              />

              <TextField 
              name="notes"
                label="Additional Notes / Shift Preferences" 
                multiline 
                rows={3} 
                fullWidth 
                placeholder="Tell us if you have specific preferred hours..."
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
                Submit Job Application
              </Button>
            </Stack>
          </form>
        </Card>
      </Container>
    </Box>
  );
};

export default JobApplyForm;