import React, { useState, useEffect, useContext } from 'react'; // Added useEffect
import { 
  Box, Grid, Card, CardContent, Typography, Avatar, 
  Button, Chip, Stack, Divider, TextField, InputAdornment,
  Badge, CircularProgress // Added CircularProgress for loading state
} from '@mui/material';
import { 
  LocationOn, Search, PersonAdd, ArrowBack, Verified 
} from '@mui/icons-material';
import axios from 'axios'; // Ensure axios is installed: npm install axios

// --- DETAIL PAGE COMPONENT ---
const StudentDetailView = ({ student, onBack }) => {
  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh', p: { xs: 2, sm: 6 } }}>
      <Box sx={{ maxWidth: '1000px', mx: 'auto' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 8 }}>
          <Button startIcon={<ArrowBack />} onClick={onBack} sx={{ color: '#1b3a2f', fontWeight: 700 }}>
            BACK TO NETWORK
          </Button>
          <Button 
            variant="contained" 
            startIcon={<PersonAdd />}
            onClick={() => alert(`Connection request sent to ${student.name}`)}
            sx={{ bgcolor: '#1b3a2f', px: 5, py: 1.5, borderRadius: '12px', fontWeight: 800, textTransform: 'none', '&:hover': { bgcolor: '#144a2f' } }}
          >
            Connect
          </Button>
        </Box>

        <Box sx={{ mb: 6 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={4} alignItems="center">
            <Avatar sx={{ 
              width: 120, height: 120, 
              background: 'linear-gradient(135deg, #1b3a2f 0%, #4caf50 100%)',
              fontSize: '3rem', fontWeight: 700 
            }}>
              {student.name ? student.name.split(' ').map(n => n[0]).join('') : '?'}
            </Avatar>
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
               <Typography variant="h2" sx={{ fontWeight: 900, color: '#1b3a2f', lineHeight: 1.1, mb: 1 }}>
                 {student.name} <Verified sx={{ color: '#2196f3', fontSize: 35, verticalAlign: 'middle' }} />
               </Typography>
               <Stack direction="row" spacing={2} alignItems="center" justifyContent={{ xs: 'center', sm: 'flex-start' }}>
                <Typography variant="h5" sx={{ color: '#64748b', fontWeight: 500 }}>{student.course}</Typography>
                <Divider orientation="vertical" flexItem sx={{ height: 20, my: 'auto' }} />
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <LocationOn sx={{ color: '#718096', fontSize: 20 }} />
                  <Typography variant="h6" sx={{ color: '#718096', fontWeight: 400 }}>{student.location}</Typography>
                </Stack>
               </Stack>
            </Box>
          </Stack>
        </Box>

        <Divider sx={{ mb: 6 }} />

        <Box sx={{ maxWidth: '800px' }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>About Student</Typography>
          <Typography variant="body1" sx={{ color: '#4a5568', fontSize: '1.2rem', lineHeight: 1.9, mb: 6 }}>
            {student.name} is currently pursuing {student.course} in {student.location}. They are an active member of the student community, focusing on collaboration and skill-sharing. With a dedicated interest in {student.skills?.join(', ')}, they are looking to connect with peers for project collaborations and networking.
          </Typography>

          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Skills & Endorsements</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {student.skills?.map((skill) => (
              <Chip 
                key={skill} 
                label={skill} 
                sx={{ px: 2, py: 3, borderRadius: 3, fontWeight: 700, bgcolor: '#f8fafc', border: '1px solid #e2e8f0', color: '#1b3a2f', fontSize: '1.1rem' }} 
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

// --- MAIN PAGE ---
export default function StudentNetworkPage() {
  const [students, setStudents] = useState([]); // Replaced static array with state
  const [loading, setLoading] = useState(true); // Added loading state
  const [searchQuery, setSearchQuery] = useState('');
  const [viewDetail, setViewDetail] = useState(null);

  const API_URL = "http://127.0.0.1:8000/network/students";

  // Fetch data from backend on mount
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(API_URL);
        setStudents(response.data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const filteredStudents = students.filter(student => 
    student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.skills?.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase())) ||
    student.course?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (viewDetail) {
    return <StudentDetailView student={viewDetail} onBack={() => setViewDetail(null)} />;
  }

  return (
    <Box sx={{ p: { xs: 1, sm: 3 }, maxWidth: '1400px', mx: 'auto' }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b3a2f' }}>Student Network</Typography>
          <Typography variant="body1" color="text.secondary">Connect and collaborate with your peers.</Typography>
        </Box>
        
        <TextField 
          variant="outlined" size="small" placeholder="Search by name or skill..."
          value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> }}
          sx={{ bgcolor: 'white', borderRadius: 2, width: { xs: '100%', sm: 320 }, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
        />
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={10}>
          <CircularProgress sx={{ color: '#1b3a2f' }} />
        </Box>
      ) : (
        <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
          {filteredStudents.map((student) => (
            <Grid 
              item xs={12} sm={6} md={6} lg={3} 
              key={student.id} // Matches your backend's mongo_to_dict 'id'
              sx={{ display: 'flex', maxWidth: { xs: '100%', sm: 340, md: 340, lg: 320, xl: 320 }, flex: '0 0 auto' }}
            >
              <Card sx={{ 
                width: '100%',
                height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, 
                transition: 'all 0.3s ease', border: '1px solid #e0e7ff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                '&:hover': { 
                  transform: 'translateY(-8px)', 
                  boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                  borderColor: '#1b3a2f'
                } 
              }}>
                <CardContent sx={{ 
                  p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column',
                  textAlign: 'center', justifyContent: 'space-between'
                }}>
                  <Box sx={{ mb: 2 }}>
                    <Badge overlap="circular" anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} variant="dot" color={student.isOnline ? "success" : "default"}>
                      <Avatar sx={{ 
                        width: 72, height: 72, 
                        background: 'linear-gradient(135deg, #1b3a2f 0%, #4caf50 100%)', 
                        mx: 'auto', fontSize: '1.75rem', fontWeight: 700
                      }}>
                        {student.name ? student.name.split(' ').map(n => n[0]).join('') : '?'}
                      </Avatar>
                    </Badge>
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, fontSize: '1.1rem', color: '#1a202c' }}>
                    {student.name}
                  </Typography>
                  
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1b3a2f', mb: 2, fontSize: '0.95rem' }}>
                    {student.course}
                  </Typography>

                  <Divider sx={{ my: 1.5, borderColor: '#e2e8f0' }} />
                  
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, color: '#4a5568', mb: 1, textTransform: 'uppercase' }}>
                    Top Skills
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.5, mb: 2 }}>
                    {student.skills?.slice(0, 4).map((skill) => (
                      <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 22, fontWeight: 600, borderColor: '#1b3a2f', color: '#1b3a2f' }} />
                    ))}
                  </Box>

                  <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.75}>
                    <LocationOn sx={{ fontSize: 16, color: '#718096' }} />
                    <Typography variant="caption" sx={{ color: '#718096', fontWeight: 500 }}>{student.location}</Typography>
                  </Stack>
                </CardContent>

                <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0', mt: 'auto' }}>
                  <Stack direction="row" spacing={1}>
                    <Button 
                      fullWidth variant="contained" size="small"
                      sx={{ borderRadius: 2, bgcolor: '#1b3a2f', textTransform: 'none', fontWeight: 600, fontSize: '0.8rem', py: 0.75, '&:hover': { bgcolor: '#144a2f' } }}
                      onClick={() => setViewDetail(student)}
                    >
                      View Profile
                    </Button>
                    <Button 
                      variant="outlined" size="small"
                      onClick={() => alert(`Connecting with ${student.name}...`)}
                      sx={{ minWidth: 40, borderRadius: 2, borderColor: '#1b3a2f', color: '#1b3a2f', '&:hover': { bgcolor: '#1b3a2f', color: 'white' } }}
                    >
                      <PersonAdd fontSize="small" />
                    </Button>
                  </Stack>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}