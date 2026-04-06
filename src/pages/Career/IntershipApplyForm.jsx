import React, { useState } from 'react';
import {
  Box, Typography, Button, TextField, Card, Stack, Container,
  IconButton, Grid, Divider, Snackbar, Alert, CircularProgress
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle'; // New Icon for file view

const ApplyForm = ({ internship, onBack }) => {
  // States for feedback and file tracking
  const [selectedFile, setSelectedFile] = useState(null);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!internship) {
    return (
      <Box sx={{ p: 5, textAlign: 'center' }}>
        <Typography>No internship selected.</Typography>
        <Button onClick={onBack}>Return to List</Button>
      </Box>
    );
  }

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const email = localStorage.getItem("email");

    const applicationData = {
      email: email,
      internshipTitle: internship.title,
      company: internship.company,
      linkedinUrl: formData.get("linkedinUrl") || "",
      githubUrl: formData.get("githubUrl") || "",
      skills: formData.get("skills")
        ? formData.get("skills").split(",").map((s) => s.trim())
        : [],
      interestReason: formData.get("interestReason") || ""
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/internships/internapply",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(applicationData)
        }
      );

      if (response.ok) {
        setOpenSnackbar(true); // Show success message
        // Optional: Redirect back after 2 seconds
        setTimeout(() => {
          onBack();
        }, 2000);
      }
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>
      <Container maxWidth="md">
        
        {/* Success Notification */}
        <Snackbar 
          open={openSnackbar} 
          autoHideDuration={4000} 
          onClose={() => setOpenSnackbar(false)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert 
  severity="success" 
  variant="outlined" 
  sx={{ 
    width: '100%', 
    borderRadius: '12px', 
    border: 'none',
    borderLeft: '6px solid #4caf50', // Traditional success green
    bgcolor: '#f0f9f0', // Very light mint
    color: '#1e4620', // Dark green text for readability
    fontWeight: '600',
    boxShadow: '0px 4px 12px rgba(0,0,0,0.05)' 
  }}
>
  Application Submitted Successfully!
</Alert>
        </Snackbar>

        <IconButton onClick={onBack} sx={{ mb: 2 }}>
          <ArrowBackIcon />
        </IconButton>

        <Card sx={{ p: 4, borderRadius: 4, boxShadow: '0px 10px 30px rgba(0,0,0,0.05)' }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a3e2f', mb: 1 }}>
            Complete Your Application
          </Typography>

          <Typography variant="body2" color="textSecondary" sx={{ mb: 4 }}>
            Applying for: <strong>{internship.title}</strong> at {internship.company}
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField name="linkedinUrl" label="LinkedIn Profile URL" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField name="githubUrl" label="GitHub/Portfolio URL" fullWidth />
                </Grid>
              </Grid>

              <TextField
                name="skills"
                label="Key Skills"
                helperText="Separate skills with commas (e.g. React, Python, Java)"
                fullWidth
              />

              <TextField
                name="interestReason"
                label="Why are you interested in this internship?"
                multiline
                rows={4}
                required
                fullWidth
              />

              <Divider />

              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                  Upload Resume (PDF)
                </Typography>

                <Stack direction="row" alignItems="center" spacing={2}>
                  <Button
                    component="label"
                    variant="outlined"
                    startIcon={<CloudUploadIcon />}
                    sx={{ borderRadius: '10px', textTransform: 'none', borderColor: '#1a3e2f', color: '#1a3e2f' }}
                  >
                    Choose File
                    <input type="file" hidden accept=".pdf" onChange={handleFileChange} />
                  </Button>
                  
                  {/* Filename Preview */}
                  {selectedFile && (
                    <Box sx={{ display: 'flex', alignItems: 'center', color: '#2e7d32', gap: 0.5 }}>
                      <CheckCircleIcon fontSize="small" />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {selectedFile.name}
                      </Typography>
                    </Box>
                  )}
                </Stack>
              </Box>

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  bgcolor: '#1a3e2f',
                  py: 1.5,
                  fontWeight: 'bold',
                  borderRadius: '12px',
                  '&:hover': { bgcolor: '#122b21' }
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Submit Application"}
              </Button>
            </Stack>
          </form>
        </Card>
      </Container>
    </Box>
  );
};

export default ApplyForm;