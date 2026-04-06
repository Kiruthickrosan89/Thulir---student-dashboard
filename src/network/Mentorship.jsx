import React, { useState, useEffect, useContext } from 'react'; // Added useEffect
import { 
  Box, Grid, Card, CardContent, Typography, Avatar, 
  Button, Chip, Stack, Divider, TextField, InputAdornment,
  Badge, CircularProgress
} from '@mui/material';
import { 
  Business, Search, Star, Verified, FilterList, 
  ArrowBack, Send, HelpOutline, Phone, Email, Person
} from '@mui/icons-material';
import axios from 'axios'; // Ensure axios is installed
import { DashboardContext } from './context/DashboardContext.jsx';

// --- SEQUENTIAL VERTICAL FORM COMPONENT ---
const BookingForm = ({ mentor, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    trouble: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.fullName || !formData.email) {
      alert("Please fill in required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        mentorId: mentor.id,
        mentorName: mentor.name
      };
      
      const response = await axios.post("http://127.0.0.1:8000/mentors/book", payload);
      
      if (response.data.status === "success") {
        alert("Booking request submitted successfully!");
        onBack();
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 3 }, maxWidth: '600px', mx: 'auto' }}>
      <Button 
        startIcon={<ArrowBack />} 
        onClick={onBack}
        sx={{ mb: 3, color: '#1b3a2f', fontWeight: 600, textTransform: 'none' }}
      >
        Back to Mentors
      </Button>

      <Card sx={{ borderRadius: 4, border: '1px solid #e0e7ff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <Box sx={{ p: 4, background: 'linear-gradient(135deg, #1b3a2f 0%, #4caf50 100%)', color: 'white', textAlign: 'center' }}>
          <Avatar sx={{ width: 72, height: 72, mx: 'auto', mb: 2, border: '3px solid white', bgcolor: 'white', color: '#1b3a2f', fontWeight: 800 }}>
            {mentor.name ? mentor.name.split(' ').map(n => n[0]).join('') : '?'}
          </Avatar>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>Book a Session</Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>with {mentor.name}</Typography>
        </Box>

        <CardContent sx={{ p: 4 }}>
          <Stack spacing={3}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#718096', textTransform: 'uppercase', letterSpacing: 1 }}>
              1. Contact Information
            </Typography>
            
            <TextField 
              fullWidth label="Full Name" name="fullName"
              value={formData.fullName} onChange={handleInputChange}
              InputProps={{ startAdornment: <InputAdornment position="start"><Person fontSize="small" /></InputAdornment> }}
            />

            <TextField 
              fullWidth label="Email ID" name="email"
              value={formData.email} onChange={handleInputChange}
              InputProps={{ startAdornment: <InputAdornment position="start"><Email fontSize="small" /></InputAdornment> }}
            />

            <TextField 
              fullWidth label="Phone Number" name="phone"
              value={formData.phone} onChange={handleInputChange}
              InputProps={{ startAdornment: <InputAdornment position="start"><Phone fontSize="small" /></InputAdornment> }}
            />

            <Divider />

            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#718096', textTransform: 'uppercase', letterSpacing: 1 }}>
              2. Session Details
            </Typography>

            <TextField 
              fullWidth label="Preferred Date" name="preferredDate" type="date" 
              value={formData.preferredDate} onChange={handleInputChange}
              InputLabelProps={{ shrink: true }} 
            />

            <TextField 
              fullWidth multiline rows={4} name="trouble"
              label="What trouble are you facing?" 
              value={formData.trouble} onChange={handleInputChange}
              placeholder="Explain your challenges in detail..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}>
                    <HelpOutline fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />

            <Button 
              fullWidth variant="contained" size="large"
              endIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : <Send />}
              disabled={isSubmitting}
              onClick={handleSubmit}
              sx={{ bgcolor: '#1b3a2f', py: 1.5, borderRadius: 2, fontWeight: 700, textTransform: 'none', mt: 2, '&:hover': { bgcolor: '#144a2f' } }}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function MentorshipPage() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [bookingMentor, setBookingMentor] = useState(null);

  const API_URL = "http://127.0.0.1:8000/mentors";

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const response = await axios.get(API_URL);
        setMentors(response.data);
      } catch (error) {
        console.error("Error fetching mentors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMentors();
  }, []);

  const filteredMentors = mentors.filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.expertise?.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
    m.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (bookingMentor) {
    return <BookingForm mentor={bookingMentor} onBack={() => setBookingMentor(null)} />;
  }

  return (
    <Box sx={{ p: { xs: 1, sm: 3 }, maxWidth: '1400px', mx: 'auto' }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b3a2f' }}>Find a Mentor</Typography>
          <Typography variant="body1" color="text.secondary">Connect with industry leaders to accelerate your career path.</Typography>
        </Box>
        
        <Stack direction="row" spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
          <TextField 
            variant="outlined" size="small" placeholder="Search skills or company..."
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> }}
            sx={{ bgcolor: 'white', borderRadius: 2, width: { xs: '100%', sm: 280 }, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
          <Button variant="outlined" startIcon={<FilterList />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, borderColor: '#e2e8f0', color: '#4a5568' }}>
            Filters
          </Button>
        </Stack>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={10}>
          <CircularProgress sx={{ color: '#1b3a2f' }} />
        </Box>
      ) : (
        <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
          {filteredMentors.map((mentor) => (
            <Grid 
              item xs={12} sm={6} md={6} lg={3} xl={3} key={mentor.id}
              sx={{ display: 'flex', maxWidth: { xs: '100%', sm: 340, md: 340, lg: 320, xl: 320 }, flex: '0 0 auto' }}
            >
              <Card sx={{ 
                width: '100%',
                height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, 
                transition: 'all 0.3s ease', border: '1px solid #e0e7ff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', borderColor: '#1b3a2f' } 
              }}>
                <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column', textAlign: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ mb: 2 }}>
                    <Badge overlap="circular" anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} badgeContent={<Verified sx={{ fontSize: 18, color: '#2196f3', bgcolor: 'white', borderRadius: '50%' }} />}>
                      <Avatar sx={{ width: 72, height: 72, background: 'linear-gradient(135deg, #1b3a2f 0%, #4caf50 100%)', mx: 'auto', fontSize: '1.75rem', fontWeight: 700 }}>
                        {mentor.name ? mentor.name.split(' ').map(n => n[0]).join('') : '?'}
                      </Avatar>
                    </Badge>
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5, fontSize: '1.1rem', color: '#1a202c' }}>{mentor.name}</Typography>
                  
                  <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5} sx={{ mb: 2 }}>
                    <Business sx={{ fontSize: 14, color: '#718096' }} />
                    <Typography variant="caption" sx={{ color: '#1b3a2f', fontWeight: 700, fontSize: '0.85rem' }}>{mentor.role} @ {mentor.company}</Typography>
                  </Stack>

                  <Divider sx={{ my: 1.5, borderColor: '#e2e8f0' }} />
                  
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, color: '#4a5568', mb: 1, textTransform: 'uppercase' }}>Expertise</Typography>
                  
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.5, mb: 2 }}>
                    {mentor.expertise?.slice(0, 3).map((skill) => (
                      <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 22, fontWeight: 600, borderColor: '#1b3a2f', color: '#1b3a2f' }} />
                    ))}
                  </Box>

                  <Stack direction="row" justifyContent="space-around" alignItems="center" sx={{ bgcolor: '#f8fafc', py: 1, borderRadius: 2 }}>
                    <Box>
                      <Typography variant="caption" display="block" color="text.secondary">Rating</Typography>
                      <Stack direction="row" alignItems="center" spacing={0.25}>
                        <Star sx={{ fontSize: 14, color: '#faaf00' }} />
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>{mentor.rating}</Typography>
                      </Stack>
                    </Box>
                    <Divider orientation="vertical" flexItem />
                    <Box>
                      <Typography variant="caption" display="block" color="text.secondary">Experience</Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>{mentor.experience}</Typography>
                    </Box>
                  </Stack>
                </CardContent>

                <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0', mt: 'auto' }}>
                  <Button 
                    fullWidth variant="contained" size="small" 
                    sx={{ borderRadius: 2, bgcolor: '#1b3a2f', color: 'white', textTransform: 'none', fontWeight: 600, fontSize: '0.8rem', py: 1, '&:hover': { bgcolor: '#144a2f' } }}
                    onClick={() => setBookingMentor(mentor)}
                  >
                    Book Session
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}