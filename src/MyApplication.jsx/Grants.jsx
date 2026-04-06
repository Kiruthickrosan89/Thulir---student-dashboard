import React, { useState } from 'react';
import {
  Box, Typography, Grid, IconButton, TextField,
  InputAdornment, Stack, Paper, Chip, Button, Container,
  Dialog, DialogTitle, DialogContent, DialogActions,
  CircularProgress, Tooltip, Snackbar, Alert, Divider
} from '@mui/material';
import {
  Sparkles, GraduationCap, Users, Building,
  TrendingUp, Briefcase, ArrowLeft, Search, MapPin,
  Eye, X, CheckCircle, Hash, IndianRupee
} from 'lucide-react';

const PRIMARY_COLOR = '#0d3926';
const API_BASE = 'http://127.0.0.1:8000/api/grants';// adjust to your backend URL

const GRANTS_DATA = [
  { id: 1, category: 'Tech & Innovation', title: 'AI Innovation Fund', amount: '₹5,00,000', deadline: 'Jan 30, 2026', location: 'Bangalore', tags: ['AI', 'Tech', 'Innovation'] },
  { id: 2, category: 'Tech & Innovation', title: 'SaaS Startup Grant', amount: '₹3,00,000', deadline: 'Feb 15, 2026', location: 'Remote', tags: ['SaaS', 'Startup'] },
  { id: 3, category: 'Tech & Innovation', title: 'CyberSecurity Shield', amount: '₹2,50,000', deadline: 'Mar 01, 2026', location: 'Hyderabad', tags: ['Security', 'Cyber'] },
  { id: 4, category: 'Tech & Innovation', title: 'Hardware Accelerator', amount: '₹10,00,000', deadline: 'Mar 20, 2026', location: 'Chennai', tags: ['Hardware', 'DeepTech'] },
  { id: 5, category: 'Tech & Innovation', title: 'Blockchain Seed Fund', amount: '₹4,00,000', deadline: 'Apr 05, 2026', location: 'Pune', tags: ['Web3', 'Blockchain'] },
  { id: 6, category: 'Tech & Innovation', title: 'DevTools Fellowship', amount: '₹1,50,000', deadline: 'Apr 20, 2026', location: 'Remote', tags: ['DevTools', 'Coding'] },
  { id: 7, category: 'Tech & Innovation', title: 'Mobile App Award', amount: '₹2,00,000', deadline: 'May 10, 2026', location: 'Delhi', tags: ['Mobile', 'Consumer'] },
  { id: 8, category: 'Tech & Innovation', title: 'VR/AR Creator Fund', amount: '₹6,00,000', deadline: 'Jun 01, 2026', location: 'Mumbai', tags: ['VR', 'AR', 'Metaverse'] },
  { id: 9, category: 'Tech & Innovation', title: 'Green Tech Prize', amount: '₹7,50,000', deadline: 'Jun 15, 2026', location: 'Bangalore', tags: ['Green', 'Sustainable'] },
  { id: 10, category: 'Tech & Innovation', title: 'Future of Work Grant', amount: '₹3,00,000', deadline: 'Jul 01, 2026', location: 'Remote', tags: ['Remote', 'Productivity'] },
  { id: 11, category: 'Tech & Innovation', title: '5G Solutions Hackathon', amount: '₹1,00,000', deadline: 'Nov 15, 2026', location: 'Hyderabad', tags: ['5G', 'Telecom', 'Coding'] },
  { id: 12, category: 'Tech & Innovation', title: 'IoT Smart City Grant', amount: '₹8,00,000', deadline: 'Dec 01, 2026', location: 'Ahmedabad', tags: ['IoT', 'SmartCity', 'Hardware'] },
  { id: 13, category: 'Women Empowerment', title: 'Women in Coding Scholarship', amount: '₹3,50,000', deadline: 'Mar 01, 2026', location: 'Remote', tags: ['Tech', 'Women', 'Diversity'] },
  { id: 14, category: 'Women Empowerment', title: 'Female Tech Leader Award', amount: '₹1,50,000', deadline: 'Mar 08, 2026', location: 'Mumbai', tags: ['Tech', 'Women'] },
  { id: 15, category: 'Women Empowerment', title: 'Women in Science Grant', amount: '₹5,00,000', deadline: 'May 30, 2026', location: 'Kolkata', tags: ['Research', 'Women'] },
  { id: 16, category: 'Women Empowerment', title: 'SheCodes Fellowship', amount: '₹2,00,000', deadline: 'Apr 01, 2026', location: 'Chennai', tags: ['Coding', 'Education'] },
  { id: 17, category: 'Women Empowerment', title: 'Women Founder Grant', amount: '₹10,00,000', deadline: 'Apr 15, 2026', location: 'Bangalore', tags: ['Startup', 'Founder'] },
  { id: 18, category: 'Women Empowerment', title: 'Girls in STEM Initiative', amount: '₹1,00,000', deadline: 'May 01, 2026', location: 'Delhi', tags: ['STEM', 'School'] },
  { id: 19, category: 'Women Empowerment', title: 'Diversity Tech Award', amount: '₹5,00,000', deadline: 'May 20, 2026', location: 'Hyderabad', tags: ['Corporate', 'Diversity'] },
  { id: 20, category: 'Women Empowerment', title: 'Mompreneur Fund', amount: '₹4,00,000', deadline: 'Jun 05, 2026', location: 'Remote', tags: ['Business', 'Home'] },
  { id: 21, category: 'Women Empowerment', title: 'LeadHerShip Grant', amount: '₹2,50,000', deadline: 'Jul 10, 2026', location: 'Pune', tags: ['Leadership', 'Mgmt'] },
  { id: 22, category: 'Women Empowerment', title: 'Digital Inclusion Fund', amount: '₹1,50,000', deadline: 'Jul 30, 2026', location: 'Remote', tags: ['Digital', 'Social'] },
  { id: 23, category: 'Women Empowerment', title: 'Tech Diversity Grant', amount: '₹2,00,000', deadline: 'Aug 15, 2026', location: 'Hyderabad', tags: ['Tech', 'Diversity'] },
  { id: 24, category: 'Women Empowerment', title: 'Future Leaders Scholarship', amount: '₹4,00,000', deadline: 'Sep 01, 2026', location: 'Delhi', tags: ['Leadership', 'Education'] },
  { id: 25, category: 'Research & Science', title: 'Junior Research Fellowship (JRF)', amount: '₹31,000/mo', deadline: 'Feb 20, 2026', location: 'New Delhi', tags: ['Govt', 'Research'] },
  { id: 26, category: 'Research & Science', title: 'Biotech Innovation Grant', amount: '₹10,00,000', deadline: 'Apr 10, 2026', location: 'Chennai', tags: ['BioTech', 'Science'] },
  { id: 27, category: 'Research & Science', title: 'Space Tech Research Fund', amount: '₹25,00,000', deadline: 'Jun 01, 2026', location: 'Bangalore', tags: ['Space', 'ISRO'] },
  { id: 28, category: 'Research & Science', title: 'Clean Energy Research Initiative', amount: '₹15,00,000', deadline: 'Jun 20, 2026', location: 'Hyderabad', tags: ['Energy', 'Green'] },
  { id: 29, category: 'Research & Science', title: 'Nano Science Mission', amount: '₹12,00,000', deadline: 'Jul 05, 2026', location: 'Mumbai', tags: ['NanoTech', 'Science'] },
  { id: 30, category: 'Research & Science', title: 'AI in Healthcare Research', amount: '₹8,00,000', deadline: 'Jul 25, 2026', location: 'Pune', tags: ['AI', 'Medical'] },
  { id: 31, category: 'Research & Science', title: 'Marine Ecosystem Grant', amount: '₹5,00,000', deadline: 'Aug 10, 2026', location: 'Kochi', tags: ['Marine', 'Bio'] },
  { id: 32, category: 'Research & Science', title: 'Climate Change Resilience', amount: '₹20,00,000', deadline: 'Aug 30, 2026', location: 'Remote', tags: ['Climate', 'Earth'] },
  { id: 33, category: 'Research & Science', title: 'Robotics & Automation Fellowship', amount: '₹6,00,000', deadline: 'Sep 15, 2026', location: 'Bangalore', tags: ['Robotics', 'Tech'] },
  { id: 34, category: 'Research & Science', title: 'Quantum Frontier Mission', amount: '₹18,00,000', deadline: 'Oct 01, 2026', location: 'Delhi', tags: ['Quantum', 'Physics'] },
  { id: 35, category: 'Research & Science', title: 'Sustainable Agriculture Grant', amount: '₹7,50,000', deadline: 'Oct 20, 2026', location: 'Punjab', tags: ['Agri', 'Science'] },
  { id: 36, category: 'Research & Science', title: 'Data Science Research Award', amount: '₹4,00,000', deadline: 'Nov 05, 2026', location: 'Hyderabad', tags: ['Data', 'Tech'] },
  { id: 37, category: 'Govt. Schemes', title: 'National Scholarship Portal', amount: 'Variable', deadline: 'Mar 31, 2026', location: 'India', tags: ['Education', 'Govt'] },
  { id: 38, category: 'Govt. Schemes', title: 'PM Yuva Yojana', amount: '₹50,000', deadline: 'Jun 15, 2026', location: 'India', tags: ['Startups', 'Mentorship'] },
  { id: 39, category: 'Govt. Schemes', title: 'Stand Up India Scheme', amount: '₹10L - ₹1Cr', deadline: 'Rolling', location: 'India', tags: ['Loans', 'SC/ST/Women'] },
  { id: 40, category: 'Govt. Schemes', title: 'Startup India Seed Fund', amount: '₹20,00,000', deadline: 'Apr 15, 2026', location: 'India', tags: ['Startup', 'Seed'] },
  { id: 41, category: 'Govt. Schemes', title: 'Atal Innovation Mission', amount: '₹10,00,000', deadline: 'May 01, 2026', location: 'India', tags: ['Innovation', 'School'] },
  { id: 42, category: 'Govt. Schemes', title: 'MUDRA Yojana', amount: 'Up to ₹10L', deadline: 'Rolling', location: 'India', tags: ['SME', 'Loans'] },
  { id: 43, category: 'Govt. Schemes', title: 'Digital India Internship', amount: '₹10,000/mo', deadline: 'May 20, 2026', location: 'New Delhi', tags: ['Internship', 'Digital'] },
  { id: 44, category: 'Govt. Schemes', title: 'PM Kaushal Vikas Yojana', amount: 'Training', deadline: 'Rolling', location: 'State-wise', tags: ['Skill', 'Training'] },
  { id: 45, category: 'Govt. Schemes', title: 'NIDHI-EIR Support', amount: '₹30,000/mo', deadline: 'Jun 30, 2026', location: 'Incubators', tags: ['Entrepreneur', 'Stipend'] },
  { id: 46, category: 'Govt. Schemes', title: 'FAME India Scheme', amount: 'Subsidy', deadline: 'Jul 15, 2026', location: 'India', tags: ['EV', 'Green'] },
  { id: 47, category: 'Govt. Schemes', title: 'Aspire Scheme', amount: 'Variable', deadline: 'Aug 01, 2026', location: 'Rural India', tags: ['Rural', 'Agri'] },
  { id: 48, category: 'Govt. Schemes', title: 'Single Girl Child Scholarship', amount: '₹2,000/mo', deadline: 'Oct 31, 2026', location: 'India', tags: ['Education', 'Women'] },
  { id: 49, category: 'Social Impact', title: 'Clean Water Initiative', amount: '₹4,50,000', deadline: 'Feb 10, 2026', location: 'Remote', tags: ['Sustainability', 'Water'] },
  { id: 50, category: 'Social Impact', title: 'Rural Education Fund', amount: '₹3,00,000', deadline: 'Feb 25, 2026', location: 'Village-based', tags: ['Education', 'Rural'] },
  { id: 51, category: 'Social Impact', title: 'Elderly Care Grant', amount: '₹2,00,000', deadline: 'Mar 15, 2026', location: 'Mumbai', tags: ['Healthcare', 'Social'] },
  { id: 52, category: 'Social Impact', title: 'Zero Hunger Mission', amount: '₹6,00,000', deadline: 'Apr 01, 2026', location: 'Delhi', tags: ['Food Tech', 'Impact'] },
  { id: 53, category: 'Social Impact', title: 'Mental Health Awareness', amount: '₹1,50,000', deadline: 'Apr 20, 2026', location: 'Remote', tags: ['Healthcare', 'Youth'] },
  { id: 54, category: 'Social Impact', title: 'Eco-Friendly Housing', amount: '₹12,00,000', deadline: 'May 05, 2026', location: 'Bangalore', tags: ['Green', 'Housing'] },
  { id: 55, category: 'Social Impact', title: 'Skill India Fellowship', amount: '₹2,50,000', deadline: 'May 30, 2026', location: 'Hyderabad', tags: ['Vocational', 'Skills'] },
  { id: 56, category: 'Social Impact', title: 'Disability Tech Support', amount: '₹5,00,000', deadline: 'Jun 12, 2026', location: 'Pune', tags: ['AssistiveTech', 'Social'] },
  { id: 57, category: 'Social Impact', title: 'Renewable Village Power', amount: '₹8,50,000', deadline: 'Jul 01, 2026', location: 'Remote', tags: ['Solar', 'Energy'] },
  { id: 58, category: 'Social Impact', title: 'Animal Welfare Grant', amount: '₹1,00,000', deadline: 'Aug 10, 2026', location: 'Kolkata', tags: ['Animals', 'Conservation'] },
  { id: 59, category: 'Social Impact', title: 'Youth Crime Prevention', amount: '₹4,00,000', deadline: 'Sep 20, 2026', location: 'Chennai', tags: ['Community', 'Safety'] },
  { id: 60, category: 'Social Impact', title: 'Digital Literacy Campaign', amount: '₹3,50,000', deadline: 'Oct 05, 2026', location: 'India', tags: ['Digital', 'Education'] },
  { id: 61, category: 'Entrepreneurship', title: 'Student Startup Seed Fund', amount: '₹5,00,000', deadline: 'Feb 05, 2026', location: 'Incubators', tags: ['Startup', 'Seed'] },
  { id: 62, category: 'Entrepreneurship', title: 'Incubator Growth Grant', amount: '₹10,00,000', deadline: 'Mar 01, 2026', location: 'Tier-1 Cities', tags: ['Scaling', 'Tech'] },
  { id: 63, category: 'Entrepreneurship', title: 'Young Founder Award', amount: '₹2,00,000', deadline: 'Mar 25, 2026', location: 'Remote', tags: ['Founder', 'Individual'] },
  { id: 64, category: 'Entrepreneurship', title: 'B2B SaaS Fellowship', amount: '₹4,00,000', deadline: 'Apr 10, 2026', location: 'Bangalore', tags: ['SaaS', 'B2B'] },
  { id: 65, category: 'Entrepreneurship', title: 'E-Commerce Entry Grant', amount: '₹1,50,000', deadline: 'May 01, 2026', location: 'Hyderabad', tags: ['D2C', 'Retail'] },
  { id: 66, category: 'Entrepreneurship', title: 'Social Venture Capital', amount: '₹20,00,000', deadline: 'May 20, 2026', location: 'Mumbai', tags: ['Social', 'Business'] },
  { id: 67, category: 'Entrepreneurship', title: 'Marketplace Innovation', amount: '₹7,00,000', deadline: 'Jun 15, 2026', location: 'Remote', tags: ['Platform', 'Startup'] },
  { id: 68, category: 'Entrepreneurship', title: 'Hardware Prototype Fund', amount: '₹15,00,000', deadline: 'Jul 10, 2026', location: 'Pune', tags: ['IoT', 'Hardware'] },
  { id: 69, category: 'Entrepreneurship', title: 'FinTech Disruptor Grant', amount: '₹8,00,000', deadline: 'Aug 05, 2026', location: 'Ahmedabad', tags: ['FinTech', 'Payments'] },
  { id: 70, category: 'Entrepreneurship', title: 'Creative Economy Fund', amount: '₹3,00,000', deadline: 'Sep 01, 2026', location: 'Chennai', tags: ['Design', 'Art'] },
  { id: 71, category: 'Entrepreneurship', title: 'EdTech Scaler Grant', amount: '₹12,50,000', deadline: 'Oct 15, 2026', location: 'Delhi', tags: ['EdTech', 'Learning'] },
  { id: 72, category: 'Entrepreneurship', title: 'Bootstrapped Support Fund', amount: '₹2,50,000', deadline: 'Nov 30, 2026', location: 'Remote', tags: ['Equity-free', 'Grant'] }
];

// ─── Apply Modal ────────────────────────────────────────────────────────────
function ApplyModal({ grant, open, onClose }) {
  const [problemId, setProblemId] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
  setLoading(true);
  setError('');
  try {
    const res = await fetch(`${API_BASE}/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        problem_id: problemId.trim(),
        amount: amount.trim(),
        grant_title: grant.title,
          grant_category: grant.category,
          grant_deadline: grant.deadline,
          grant_location: grant.location,
          grant_tags: grant.tags,
        }),
      });
      const data = await res.json();

    if (res.ok) {
      setSuccess(true); // This triggers the Green Checkmark in your UI
      setTimeout(() => {
        setSuccess(false);
        onClose(); // This closes the modal automatically
        setProblemId('');
        setAmount('');
      }, 2000);
    } else {
      throw new Error(data.detail || "Submission failed");
    }
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
  const handleClose = () => {
    if (loading) return;
    onClose();
    setProblemId('');
    setAmount('');
    setError('');
    setSuccess(false);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          border: `2px solid ${PRIMARY_COLOR}`,
          overflow: 'hidden',
        }
      }}
    >
      {/* Header */}
      <Box sx={{ bgcolor: PRIMARY_COLOR, px: 3, py: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" sx={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>
            Apply for Grant
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            {grant?.title}
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }, transition: '0.3s' }}>
          <X size={24} />
        </IconButton>
      </Box>

      <DialogContent sx={{ pt: 3, pb: 1 }}>
        {success ? (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <CheckCircle size={52} color="#10b981" style={{ marginBottom: 12 }} />
            <Typography variant="h6" fontWeight={700} color={PRIMARY_COLOR}>Application Submitted!</Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              Your grant application has been saved successfully.
            </Typography>
          </Box>
        ) : (
          <Stack spacing={3}>
            <Typography variant="body2" color="text.secondary">
              Enter your <strong>Problem ID</strong> and the <strong>Amount</strong> you are requesting for this grant.
            </Typography>

            {/* Problem ID */}
            <TextField
              label="Problem ID"
              placeholder="e.g. MED1, TECH2"
              value={problemId}
              onChange={(e) => setProblemId(e.target.value)}
              fullWidth
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Hash size={18} color={PRIMARY_COLOR} />
                  </InputAdornment>
                )
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2.5,
                  '&.Mui-focused fieldset': { borderColor: PRIMARY_COLOR, borderWidth: 2 },
                  '&:hover fieldset': { borderColor: PRIMARY_COLOR },
                },
                '& .MuiInputLabel-root.Mui-focused': { color: PRIMARY_COLOR },
              }}
            />

            {/* Amount */}
            <TextField
              label="Amount (₹)"
              placeholder="e.g. 50000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              fullWidth
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <IndianRupee size={18} color={PRIMARY_COLOR} />
                  </InputAdornment>
                )
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2.5,
                  '&.Mui-focused fieldset': { borderColor: PRIMARY_COLOR, borderWidth: 2 },
                  '&:hover fieldset': { borderColor: PRIMARY_COLOR },
                },
                '& .MuiInputLabel-root.Mui-focused': { color: PRIMARY_COLOR },
              }}
            />

            {error && (
              <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>
            )}
          </Stack>
        )}
      </DialogContent>

      {!success && (
        <DialogActions sx={{ px: 3, pb: 3, pt: 2, gap: 1 }}>
          <Button
            onClick={handleClose}
            disabled={loading}
            variant="outlined"
            sx={{
              borderRadius: '20px', px: 3, fontWeight: 700,
              borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR,
              '&:hover': { borderColor: PRIMARY_COLOR, bgcolor: 'rgba(13,57,38,0.05)' }
            }}
          >
            CANCEL
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            variant="contained"
            sx={{
              borderRadius: '20px', px: 4, fontWeight: 800,
              bgcolor: PRIMARY_COLOR, color: 'white',
              '&:hover': { bgcolor: '#0a2d1e' }
            }}
          >
            {loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : 'SUBMIT'}
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
}

// ─── View Applied Grants Modal ───────────────────────────────────────────────
function ViewAppliedGrantsModal({ open, onClose }) {
  const [grants, setGrants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
  if (!open) return;
  setLoading(true);
  setError('');
  
  fetch(`${API_BASE}/applied`)
    .then(r => r.json())
    .then(data => {
      // Check if data.grants exists and is an array
      if (data.success && Array.isArray(data.grants)) {
        setGrants(data.grants);
      } else if (Array.isArray(data)) { 
        // Fallback if your backend returns a direct array
        setGrants(data);
      } else {
        setGrants([]); 
        setError(data.message || 'No grants found');
      }
    })
    .catch(err => {
      setError("Server connection failed");
      setGrants([]);
    })
    .finally(() => setLoading(false));
}, [open]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 4, border: `2px solid ${PRIMARY_COLOR}`, maxHeight: '85vh' }
      }}
    >
      <Box sx={{ bgcolor: PRIMARY_COLOR, px: 3, py: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ color: 'white', fontWeight: 800 }}>
          Applied Grants
        </Typography>
        <IconButton onClick={onClose} sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }, transition: '0.3s' }}>
          <X size={24} />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        {loading && (
          <Box sx={{ textAlign: 'center', py: 5 }}>
            <CircularProgress sx={{ color: PRIMARY_COLOR }} />
            <Typography mt={2} color="text.secondary">Loading applied grants...</Typography>
          </Box>
        )}
        {error && <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>}
        {!loading && !error && grants.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 5 }}>
            <Typography color="text.secondary">No applied grants found.</Typography>
          </Box>
        )}
        {!loading && grants.length > 0 && (
          <Stack spacing={2}>
            {grants.map((g, idx) => (
              <Paper
                key={idx}
                elevation={0}
                sx={{
                  p: 3, borderRadius: 3,
                  border: `1px solid ${PRIMARY_COLOR}`,
                  transition: 'box-shadow 0.2s',
                  '&:hover': { boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={1} mb={1.5}>
                  <Box>
                    <Typography variant="h6" fontWeight={800} color={PRIMARY_COLOR}>{g.grant_title}</Typography>
                    <Typography variant="caption" color="text.secondary">{g.grant_category}</Typography>
                  </Box>
                  <Chip
                    label={`Due: ${g.grant_deadline}`}
                    size="small"
                    sx={{ bgcolor: '#fef2f2', color: '#ef4444', fontWeight: 700, fontSize: 10 }}
                  />
                </Box>

                <Divider sx={{ mb: 1.5 }} />

                {/* Ideology details from MongoDB */}
                {g.ideology && (
                  <Box mb={1.5} sx={{ bgcolor: '#f0fdf4', borderRadius: 2, p: 1.5 }}>

                    {Object.entries(g.ideology).map(([key, val]) =>
                      key !== '_id' && key !== '__v' ? (
                        <Typography key={key} variant="caption" display="block" color="text.secondary">
                          <strong>{key}:</strong> {String(val)}
                        </Typography>
                      ) : null
                    )}
                  </Box>
                )}


              </Paper>
            ))}
          </Stack>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Grants Component ───────────────────────────────────────────────────
export default function Grants({ onBackToDashboard }) {
  const [selectedCat, setSelectedCat] = useState(null);
  const [search, setSearch] = useState('');
  const [applyGrant, setApplyGrant] = useState(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });

  const CATEGORIES = [
    { id: 'Tech & Innovation', icon: Sparkles, color: '#3b82f6' },
    { id: 'Women Empowerment', icon: Users, color: '#ec4899' },
    { id: 'Research & Science', icon: GraduationCap, color: '#a855f7' },
    { id: 'Govt. Schemes', icon: Building, color: '#eab308' },
    { id: 'Social Impact', icon: TrendingUp, color: '#10b981' },
    { id: 'Entrepreneurship', icon: Briefcase, color: '#ef4444' },
  ];

  // ── Category Selection View ──────────────────────────────────────────────
  if (!selectedCat) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', pt: 4 }}>
        <Container maxWidth="md">
          <Box
            sx={{
              bgcolor: 'white',
              borderRadius: 6,
              mb: 2.5,
              mt: -2,
              position: 'relative',
              zIndex: 1,
              p: 4,
              border: `2px solid ${PRIMARY_COLOR}`,
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            }}
          >
            {/* Header: Back + Title + VIEW APPLIED GRANTS */}
            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <IconButton
                  onClick={onBackToDashboard}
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
                  <ArrowLeft size={20} />
                </IconButton>
                <Typography
                  variant="h4"
                  sx={{ color: PRIMARY_COLOR, fontWeight: 800, letterSpacing: -1 }}
                >
                  GRANT CATEGORIES
                </Typography>
              </Stack>

              {/* VIEW APPLIED GRANTS button */}

              <Button
                onClick={() => setViewOpen(true)}
                variant="outlined"
                startIcon={<Eye size={18} />}
                sx={{
                  borderRadius: '20px',
                  borderColor: PRIMARY_COLOR,
                  color: PRIMARY_COLOR,
                  fontWeight: 700,
                  px: 2.5,
                  textTransform: 'none',
                  '&:hover': {
                    bgcolor: PRIMARY_COLOR,
                    color: 'white',
                    borderColor: PRIMARY_COLOR,
                  }
                }}
              >
                VIEW APPLIED GRANTS
              </Button>

            </Stack>

            <Grid container spacing={2} mt={5} >
              {CATEGORIES.map((cat) => (
                <Grid item xs={6} size={6} key={cat.id}>
                  <Button
                    fullWidth
                    onClick={() => setSelectedCat(cat.id)}
                    variant="contained"
                    startIcon={<cat.icon size={22} color="white" />}
                    sx={{
                      justifyContent: 'flex-start',
                      bgcolor: PRIMARY_COLOR,
                      borderRadius: 3,
                      height: '75px',
                      px: 3,
                      textTransform: 'none',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      color: 'white',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        bgcolor: '#144d34',
                        transform: 'translateY(-3px)',
                        boxShadow: '0 4px 12px rgba(13, 57, 38, 0.2)'
                      }
                    }}
                  >
                    <Box sx={{ flexGrow: 1, textAlign: 'left', ml: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {cat.id}
                    </Box>
                    <TrendingUp size={16} style={{ opacity: 0.7 }} />
                  </Button>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>

        {/* Modals */}
        <ViewAppliedGrantsModal open={viewOpen} onClose={() => setViewOpen(false)} />
      </Box>
    );
  }

  // ── Grant Listing View ───────────────────────────────────────────────────
  const filtered = GRANTS_DATA.filter(
    g => g.category === selectedCat && g.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', pt: 4, pb: 4 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            bgcolor: 'white',
            borderRadius: 6,
            p: { xs: 2, md: 4 },
            border: `1px solid ${PRIMARY_COLOR}`,
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
          }}
        >
          {/* Header */}
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={4} flexWrap="wrap" gap={2}>
            <Box display="flex" alignItems="center" gap={2}>
              <IconButton
                onClick={() => setSelectedCat(null)}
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
                <ArrowLeft size={20} />
              </IconButton>
              <Box>
                <Typography variant="h5" fontWeight="bold" sx={{ color: PRIMARY_COLOR }}>
                  {selectedCat}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Showing {filtered.length} opportunities
                </Typography>
              </Box>
            </Box>

            {/* VIEW APPLIED GRANTS button on listing page too */}
            <Tooltip title="View all grants you have applied for" arrow>
              <Button
                onClick={() => setViewOpen(true)}
                variant="outlined"
                startIcon={<Eye size={18} />}
                sx={{
                  borderRadius: '20px',
                  borderColor: PRIMARY_COLOR,
                  color: PRIMARY_COLOR,
                  fontWeight: 700,
                  px: 2.5,
                  textTransform: 'none',
                  '&:hover': {
                    bgcolor: PRIMARY_COLOR,
                    color: 'white',
                    borderColor: PRIMARY_COLOR,
                  }
                }}
              >
                VIEW APPLIED GRANTS
              </Button>
            </Tooltip>
          </Box>

          {/* Search Bar */}
          <TextField
            fullWidth
            placeholder={`Search in ${selectedCat}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={20} color="#000" />
                </InputAdornment>
              )
            }}
            sx={{
              mb: 4,
              bgcolor: 'white',
              '& .MuiOutlinedInput-root': {
                borderRadius: 8,
                '& fieldset': { borderColor: 'rgba(0,0,0,0.2)', borderWidth: '1px' },
                '&:hover fieldset': { borderColor: PRIMARY_COLOR },
                '&.Mui-focused fieldset': { borderColor: PRIMARY_COLOR, borderWidth: '2px' },
              },
            }}
          />

          {/* Grants List */}
          <Stack spacing={2}>
            {filtered.map(grant => (
              <Paper
                key={grant.id}
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 4,
                  border: '1px solid #033619',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 3,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: PRIMARY_COLOR,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <Box sx={{ minWidth: '150px' }}>
                  <Typography variant="h5" sx={{ color: PRIMARY_COLOR }} fontWeight={900}>
                    {grant.amount}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={700}>
                    GRANT VALUE
                  </Typography>
                </Box>

                <Box sx={{ flexGrow: 1 }}>
                  <Box display="flex" gap={1} mb={1}>
                    <Chip label={grant.location} size="small" icon={<MapPin size={12} />} sx={{ fontSize: 10, fontWeight: 600 }} />
                    <Chip label={`Due: ${grant.deadline}`} size="small" sx={{ fontSize: 10, fontWeight: 600, bgcolor: '#fef2f2', color: '#ef4444' }} />
                  </Box>
                  <Typography variant="h6" fontWeight="bold">{grant.title}</Typography>
                </Box>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: PRIMARY_COLOR,
                    color: 'white',
                    borderRadius: '20px',
                    px: 4,
                    fontWeight: 800,
                    '&:hover': { bgcolor: '#0a2d1e' }
                  }}
                  onClick={() => setApplyGrant(grant)}
                >
                  APPLY NOW
                </Button>
              </Paper>
            ))}
          </Stack>
        </Box>
      </Container>

      {/* Apply Modal */}
      <ApplyModal
        grant={applyGrant}
        open={Boolean(applyGrant)}
        onClose={() => setApplyGrant(null)}
      />

      {/* View Applied Grants Modal */}
      <ViewAppliedGrantsModal open={viewOpen} onClose={() => setViewOpen(false)} />

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack.severity} sx={{ borderRadius: 2 }}>{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
}