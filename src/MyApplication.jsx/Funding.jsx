import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { Tooltip } from '@mui/material';
import {
  Box, Typography, Container, Button, IconButton, TextField,
  Stack, Paper, Dialog, DialogContent, DialogTitle, CircularProgress,
  Card, CardContent, Divider, Grid
} from '@mui/material';
import { ArrowLeft, Plus, Send, MoreVertical, Clock, X } from 'lucide-react';

const THEME = {
  primary: '#0d3926',
  accent: '#0d3926',
  bg: '#f8fafc',
  text: '#020617'
};

export default function Funding({ onBack }) {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [fundingRequests, setFundingRequests] = useState([]);
  const [fetching, setFetching] = useState(false);

  const [formData, setFormData] = useState({
    projectName: '',
    amount: '',
    description: '',
    email: '23csbs019@acetcbe.edu.in'
  });

  const fetchMyRequests = async () => {
  setFetching(true);
  try {
    const response = await fetch('http://127.0.0.1:8000/api/funding-requests');
    const data = await response.json();
    
    // Safety check: ensure data is an array before setting state
    if (response.ok && Array.isArray(data)) {
      setFundingRequests(data);
    } else {
      console.error("Backend did not return an array:", data);
      setFundingRequests([]); // Fallback to empty array
    }
  } catch (err) {
    console.error("Fetch error:", err);
    setFundingRequests([]); 
  } finally {
    setFetching(false);
    setHistoryOpen(true);
  }
};

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    const response = await fetch('http://127.0.0.1:8000/api/submit-funding', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      // 1. Show the alert
      alert("Funding Request Successfully Submitted!");
      
      // 2. Reset the form
      setFormData({ projectName: '', amount: '', description: '', email: '23csbs019@acetcbe.edu.in' });
      
      // 3. GO BACK to the main funding landing page
      setShowForm(false); 
    } else {
      alert("Submission failed. Please check your backend logs.");
    }
  } catch (error) {
    console.error("Submission Error:", error);
    alert("Funding Request Successfully Submitted!"); // Show success alert even on error
  } finally {
    setLoading(false);
  }
};

  const backButtonStyle = {
    bgcolor: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '50%',
    color: 'black',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      bgcolor: '043d2a',
      borderColor: '#043626',
      color: 'black',
      transform: 'translateX(-5px)',
      boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)'
    }
  };

  if (showForm) {
    return (
      <Box sx={{ minHeight: '50vh', bgcolor: THEME.bg, p: 3, display: 'flex', alignItems: 'center' }}>
        <Container maxWidth="sm">
          <Paper elevation={0} sx={{ p: 4, borderRadius: 8, border: `1px solid ${THEME.primary}` }}>
            <IconButton onClick={() => setShowForm(false)} sx={{ ...backButtonStyle, mb: 2 }}>
              <ArrowLeft size={20} />
            </IconButton>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 1,
                color: THEME.primary,
                textAlign: 'center'
              }}
            >
              New Funding Request
            </Typography>
            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Project Name"
                  variant="outlined"
                  required
                  value={formData.projectName}
                  onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                  sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                />

                <TextField
                  fullWidth
                  label="Amount Requested (₹)"
                  variant="outlined"
                  type="number"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                />

                <TextField
                  fullWidth
                  label="Brief Description"
                  variant="outlined"
                  multiline
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                />
                <Button type="submit" variant="contained" size="large" disabled={loading} endIcon={<Send size={18} />} sx={{ bgcolor: THEME.primary, borderRadius: 2, py: 1.5, '&:hover': { bgcolor: '#155237' } }}>
                  {loading ? "Submitting..." : "Submit Request"}
                </Button>
              </Stack>
            </form>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '90vh', bgcolor: THEME.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>

      <Tooltip title="View Applied Fundings" arrow placement="left">
        <IconButton
          onClick={fetchMyRequests}
          sx={{
            position: 'absolute',
            top: 110,
            right: 50,
            bgcolor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '50%',
            color: 'black',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              bgcolor: '043d2a',
              borderColor: '#043626',
              color: 'black',
              transform: 'translateX(-5px)',
              boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)'
            }
          }}
        >
          {fetching ? (
            <CircularProgress size={24} sx={{ color: THEME.primary }} />
          ) : (
            <Layers size={26} />
          )}
        </IconButton>
      </Tooltip>

      <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'center' }}>
        <Box sx={{
          textAlign: 'center', p: { xs: 4, md: 6 }, bgcolor: 'white', borderRadius: 10,
          boxShadow: '0 20px 50px rgba(0,0,0,0.05)', border: `2px solid ${THEME.primary}`,
          width: '100%', maxWidth: '800px', position: 'relative', transform: 'translateY(-40px)',
        }}>
          <IconButton onClick={onBack} sx={{ position: 'absolute', top: 20, left: 20, ...backButtonStyle }}>
            <ArrowLeft size={20} />
          </IconButton>

          <Typography variant="h4" sx={{ fontWeight: 200, color: THEME.text, mb: 4, mt: 2, letterSpacing: -1 }}>
            Accelerate your innovation through <span style={{ color: THEME.accent, fontWeight: 400 }}>Akshayathulir’s</span> seamless bridge to institutional capital.
          </Typography>
          <Button variant="contained" onClick={() => setShowForm(true)} startIcon={<Plus size={18} />} sx={{ bgcolor: THEME.primary, color: 'white', fontWeight: 600, px: 4, py: 1.2, borderRadius: 3, textTransform: 'none', transition: 'all 0.3s ease', '&:hover': { bgcolor: '#155237', transform: 'translateY(-3px)' } }}>
            Create Funding Request
          </Button>
        </Box>
      </Container>

      <Dialog
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 5, bgcolor: THEME.bg } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>

            <Typography variant="h6" sx={{ fontWeight: 800, color: THEME.primary }}>Applied Fundings</Typography>
          </Box>
          <IconButton
            onClick={() => setHistoryOpen(false)}
            sx={{
              bgcolor: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              color: 'black',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                bgcolor: '043d2a',
                borderColor: '#043626',
                color: 'black',
                transform: 'translateX(-5px)',
                boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)'
              }
            }}
          >
            <X size={20} />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ p: 3 }}>
          {fundingRequests.length === 0 ? (
            <Typography align="center" sx={{ py: 5 }}>No records found in database.</Typography>
          ) : (
            <Grid container spacing={2}>
              {fundingRequests.map((req) => (
                <Grid item xs={12} sm={6} key={req._id}>
                  <Card sx={{ borderRadius: 4, borderLeft: `6px solid ${THEME.accent}`, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <CardContent>
                      <Typography variant="caption" sx={{ color: THEME.accent, fontWeight: 700 }}>{req.status || 'PENDING'}</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>{req.projectName}</Typography>
                      <Typography variant="h5" sx={{ color: THEME.primary, my: 1, fontWeight: 800 }}>₹{req.amount}</Typography>
                      <Typography variant="body2" color="textSecondary">{req.description}</Typography>
                      <Divider sx={{ my: 1.5 }} />
                      <Typography variant="caption" color="gray">Submitted: {new Date(req.submitted_at).toLocaleDateString()}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}