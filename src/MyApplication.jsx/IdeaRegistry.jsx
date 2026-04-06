import React, { useState, useEffect } from 'react';
import {
  Box, Typography, TextField, MenuItem, Grid, Checkbox,
  Button, Paper, Stepper, Step, StepLabel, Chip, Stack,
  FormGroup, FormControlLabel, IconButton, Card, CardContent,
  Dialog, DialogContent, DialogTitle, Divider, Container
} from '@mui/material';
import { Plus, X, Rocket, Lightbulb } from 'lucide-react';

const PRIMARY_COLOR = '#043d2a';

export default function IdeaRegistry({ onBackToDashboard }) {
  const userEmail = localStorage.getItem("email");

  const [view, setView] = useState('list');
  const [myIdeologies, setMyIdeologies] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    domain: '',
    targetUser: '',
    problem: '',
    ideology: '',
    stage: 'Ideation',

    budget: '', // ok (will convert later)

    timeline: '1-3 Months',

    techStack: [],
    hardware: [],

    email: userEmail || "",  // ✅ ensure not null

    ownership: 'Individual',
    teamMembers: [],

    support: [],

    impact: '',
    roadmap: ''
  });
  const steps = ['Core Concept', 'Dev & Tech', 'Team Structure', 'Impact & Roadmap'];

  useEffect(() => {


    const email = localStorage.getItem("email");

    if (false) {
      console.log("check email, email not found")
    }
    else {
      fetch(`http://127.0.0.1:8000/api/my-ideologies?email=${email}`)
        .then(res => res.json())
        .then(data => {
          console.log("Fetched ideologies:", data);
          setMyIdeologies(data);
        })
        .catch(err => console.error("Sync error:", err));
    }

  }, []);

  const DOMAINS = [
    'Urban Planning & GIS', 'Construction Tech', 'Transportation & Logistics',
    'AI & Machine Learning', 'Cybersecurity', 'Cloud Computing', 'Blockchain & Web3',
    'Data Science & Analytics', 'AR/VR/Metaverse', 'Quantum Computing',
    'Healthcare & MedTech', 'Biotechnology', 'Mental Health & Wellness', 'Pharmaceuticals',
    'Clean Energy & Renewables', 'Electric Vehicles (EV)', 'Environmental Sustainability', 'Water Management',
    'AgriTech & Smart Farming', 'Food Technology', 'Supply Chain Management',
    'FinTech', 'E-commerce', 'EdTech (Education)', 'Marketing Tech (AdTech)',
    'IoT & Robotics', 'Aerospace & Drones', 'Industrial Automation (Industry 4.0)', 'DeepTech',
    'Social Impact', 'Media & Entertainment', 'LegalTech', 'Fashion & Chic Tech'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTechToggle = (tech) => {
    const current = formData.techStack;
    setFormData({ ...formData, techStack: current.includes(tech) ? current.filter(t => t !== tech) : [...current, tech] });
  };

  const handleSupportToggle = (item) => {
    const current = formData.support;
    setFormData({ ...formData, support: current.includes(item) ? current.filter(i => i !== item) : [...current, item] });
  };

  const addTeamMember = () => {
    setFormData({ ...formData, teamMembers: [...formData.teamMembers, { id: '', role: '' }] });
  };

  const updateTeamMember = (index, field, value) => {
    const updatedMembers = [...formData.teamMembers];
    updatedMembers[index][field] = value;
    setFormData({ ...formData, teamMembers: updatedMembers });
  };

  const addHardwareRow = () => {
    setFormData(prev => ({
      ...prev,
      hardware: [...prev.hardware, { name: '', quantity: 0, price: 0, total: 0 }]
    }));
  };

  const updateHardwareRow = (index, field, value) => {
    const updatedHardware = [...formData.hardware];
    const row = { ...updatedHardware[index], [field]: value };

    if (field === 'quantity' || field === 'price') {
      row.total = (Number(row.quantity) || 0) * (Number(row.price) || 0);
    }

    updatedHardware[index] = row;
    setFormData(prev => ({ ...prev, hardware: updatedHardware }));
  };

  const removeHardwareRow = (index) => {
    setFormData(prev => ({
      ...prev,
      hardware: prev.hardware.filter((_, i) => i !== index)
    }));
  };

  const validateStep = () => {
    if (activeStep === 0) {
      if (!formData.title.trim()) return "Please enter an Idea Title.";
      if (!formData.domain.trim()) return "Please select a Domain.";
      if (!formData.targetUser.trim()) return "Please specify a Target User.";
      if (!formData.problem.trim()) return "Please provide a Problem Statement.";
      if (!formData.ideology.trim()) return "Please describe your Core Ideology.";
    }

    if (activeStep === 1) {
      if (!formData.stage) return "Please select the Current Stage.";
      if (!formData.timeline) return "Please select a Timeline.";
      if (!formData.budget.trim()) return "Please enter the Required Budget.";
      if (formData.hardware.length === 0) {
        return "Please add at least one Hardware Requirement.";
      }

      for (let i = 0; i < formData.hardware.length; i++) {
        if (!formData.hardware[i].name.trim()) {
          return `Please enter the Product Name for Hardware Item ${i + 1}.`;
        }
        if (formData.hardware[i].quantity <= 0) {
          return `Please enter a valid Quantity for ${formData.hardware[i].name || 'Item ' + (i + 1)}.`;
        }
      }

      if (formData.techStack.length === 0) return "Please select at least one Software Tech Stack.";
    }

    if (activeStep === 2) {
      if (formData.ownership === 'Team') {
        if (formData.teamMembers.length === 0) return "Please add at least one Team Member.";
        for (let i = 0; i < formData.teamMembers.length; i++) {
          if (!formData.teamMembers[i].id.trim()) return `Please enter the ID for Team Member ${i + 1}.`;
          if (!formData.teamMembers[i].role.trim()) return `Please enter the Role for Team Member ${i + 1}.`;
        }
      }
    }

    if (activeStep === 3) {
      if (formData.support.length === 0) {
        return "Please select at least one Incubation Support option.";
      }
      if (!formData.impact.trim()) return "Please describe the Impact of Outcome.";
      if (!formData.roadmap.trim()) return "Please provide a Future Roadmap.";
      if (!confirmed) return "Please confirm the IP ownership by checking the box.";
    }

    return null;
  };

  const handleFinalSubmit = async () => {
    try {
      // const response = await fetch('http://127.0.0.1:8000/register-ideology', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });


      const response = await fetch('http://127.0.0.1:8000/api/register-ideology', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert("Ideology Successfully Registered!");
        setView('list');
        setActiveStep(0);
        setConfirmed(false);
      }
    } catch (error) { console.error("Submission Error:", error); }
  };

  const DetailedIdeologyView = ({ idea, onClose, PRIMARY_COLOR }) => {
    return (
      <Box sx={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backdropFilter: 'blur(8px)', // Premium blur for the dashboard background
        bgcolor: 'rgba(0, 0, 0, 0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        p: 2,
      }}>
        <Box sx={{
          width: '100%',
          maxWidth: '900px',
          maxHeight: '85vh',
          bgcolor: '#F0F4F3',
          borderRadius: 8,
          overflowY: 'auto',
          boxShadow: '0 24px 48px rgba(0,0,0,0.2)',
          position: 'relative',
          animation: 'popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          '&::-webkit-scrollbar': { width: '6px' },
          '&::-webkit-scrollbar-thumb': { bgcolor: `${PRIMARY_COLOR}40`, borderRadius: '10px' },
        }}>
          <style>{`
          @keyframes popIn {
            from { opacity: 0; transform: scale(0.9) translateY(20px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
        `}</style>

          {/* 1. BANNER: Title on Left, Badge + X on Right */}
          <Box sx={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            backdropFilter: 'blur(10px)',
            bgcolor: 'rgba(4, 61, 42, 0.95)',
            color: 'white',
            px: 4, py: 2.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box>
                <Typography variant="h6" fontWeight={900} sx={{ textTransform: 'uppercase', lineHeight: 1.2 }}>
                  {idea.title}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  ID: {idea._id?.slice(-6).toUpperCase()} • APPLIED DETAILS
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center">
              <Chip
                label={idea.stage}
                sx={{
                  bgcolor: '#C8E6C9',
                  color: '#1B5E20',
                  fontWeight: 900,
                  fontSize: '0.7rem',
                  height: 24
                }}
              />
              <IconButton onClick={onClose} sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }, transition: '0.3s' }}>
                <X size={24} />
              </IconButton>
            </Stack>
          </Box>

          <Container maxWidth="md" sx={{ py: 4 }}>
            <Stack spacing={3}>

              {/* 2. NARRATIVE CARDS (TOP) */}
              <Card sx={{ border: `1px solid green`, borderRadius: 6, p: 4, bgcolor: 'white' }}>
                <Typography variant="subtitle1" fontWeight={900} color={PRIMARY_COLOR} gutterBottom>
                  Problem Statement
                </Typography>
                <Typography variant="body2" sx={{ color: '#455A64', lineHeight: 1.8 }}>
                  {idea.problem}
                </Typography>
              </Card>

              <Box sx={{
                p: 3,
                bgcolor: '#e8f5e9',
                borderRadius: 6,
                borderLeft: `4px solid ${PRIMARY_COLOR}`,
                borderRight: `4px solid ${PRIMARY_COLOR}`,
                boxShadow: `inset 0 0 20px ${PRIMARY_COLOR}10`
              }}>
                <Typography variant="caption" color="primary" fontWeight={900} sx={{ letterSpacing: 1 }}>The Core Ideology</Typography>
                <Typography variant="h5" fontWeight={600} sx={{ color: PRIMARY_COLOR, mt: 1, fontStyle: 'italic' }}>
                  "{idea.ideology}"
                </Typography>
              </Box>

              <Card sx={{ border: `1px solid green`, borderRadius: 6, p: 4, bgcolor: 'white' }}>
                <Typography variant="subtitle1" fontWeight={900} color={PRIMARY_COLOR} gutterBottom>
                  Future Roadmap & Impact
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="overline" fontWeight={800} color="textSecondary">Outcome Impact</Typography>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>{idea.impact}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="overline" fontWeight={800} color="textSecondary">Growth Roadmap</Typography>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>{idea.roadmap}</Typography>
                  </Grid>
                </Grid>
              </Card>

              {/* 3. FOUR DATA CARDS (BOTTOM - Size 3 each) */}
              <Grid container spacing={2}>
                <Grid item xs={6} size={3} md={3}>
                  <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderRadius: 5, border: `1px solid ${PRIMARY_COLOR}`, textAlign: 'center', bgcolor: 'white' }}>
                    <Typography variant="caption" fontWeight={800} color="textSecondary">BUDGET</Typography>
                    <Typography variant="h6" fontWeight={900} color={PRIMARY_COLOR}>₹{idea.budget}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} size={3} md={3}>
                  <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderRadius: 5, border: `1px solid ${PRIMARY_COLOR}`, textAlign: 'center', bgcolor: 'white' }}>
                    <Typography variant="caption" fontWeight={800} color="textSecondary">DOMAIN</Typography>
                    <Typography variant="body2" fontWeight={800} sx={{ mt: 0.5, fontSize: '0.7rem', color: PRIMARY_COLOR }}>{idea.domain}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} size={3} md={3}>
                  <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderRadius: 5, border: `1px solid ${PRIMARY_COLOR}`, textAlign: 'center', bgcolor: 'white' }}>
                    <Typography variant="caption" fontWeight={800} color="textSecondary">OWNERSHIP</Typography>
                    <Typography variant="body2" fontWeight={800} sx={{ mt: 0.5, color: PRIMARY_COLOR }}>{idea.ownership}</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} size={3} md={3}>
                  <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderRadius: 5, border: `1px solid ${PRIMARY_COLOR}`, textAlign: 'center', bgcolor: 'white' }}>
                    <Typography variant="caption" fontWeight={800} color="textSecondary">TIMELINE</Typography>
                    <Typography variant="body2" fontWeight={800} sx={{ mt: 0.5, color: PRIMARY_COLOR }}>{idea.timeline || '1-3 Mo'}</Typography>
                  </Paper>
                </Grid>
              </Grid>



            </Stack>
          </Container>
        </Box>
      </Box>
    );
  };
  const renderCoreConcept = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} size={12}>
        <TextField fullWidth label="Idea Title" name="title" value={formData.title} onChange={handleChange} required variant="outlined" placeholder="e.g. CivicEye Road Monitor" sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }} />
      </Grid>
      <Grid item xs={12} size={6} md={6}>
        <TextField
          select
          fullWidth
          label="Domain"
          name="domain"
          value={formData.domain}
          onChange={handleChange}
          required
          sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }}
          SelectProps={{
            MenuProps: {
              PaperProps: {
                style: {
                  maxHeight: 48 * 4.5,
                  width: 250,
                },
              },
            },
          }}
        >
          {DOMAINS.map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12} md={6} size={6}>
        <TextField fullWidth label="Target User" name="targetUser" value={formData.targetUser} onChange={handleChange} required placeholder="Who faces the problem?" sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }} />
      </Grid>
      <Grid item xs={12} size={12}>
        <TextField fullWidth multiline rows={2} label="Problem Statement" name="problem" value={formData.problem} onChange={handleChange} required placeholder="What is the gap in current solutions?" sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }} />
      </Grid>
      <Grid item xs={12} size={12}>
        <TextField fullWidth multiline rows={3} label="Core Ideology" name="ideology" value={formData.ideology} onChange={handleChange} required placeholder="Describe the idea in one clear paragraph..." sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }} />
      </Grid>
    </Grid>
  );

  const renderDevTech = () => (

    <Grid container spacing={3}>
      <Grid item xs={12} md={4} size={4}>
        <TextField select fullWidth label="Current Stage" name="stage" value={formData.stage} onChange={handleChange} required sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }}>
          {['Ideation', 'Prototype', 'MVP', 'Product Ready'].map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Grid>
      <Grid item xs={12} md={4} size={4}>
        <TextField select fullWidth label="Timeline" name="timeline" value={formData.timeline} onChange={handleChange} required sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }}>
          {['1-3 Months', '3-6 Months', '6-12 Months', '12+ Months'].map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
        </TextField>
      </Grid>
      <Grid item xs={12} md={4} size={4}>
        <TextField fullWidth label="Required Budget (₹)" name="budget" type="number" value={formData.budget} onChange={handleChange} required sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }} />
      </Grid>
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: PRIMARY_COLOR }}>
            Hardware Requirements & Budgeting
          </Typography>
          <Button
            startIcon={<Plus size={16} />}
            onClick={addHardwareRow}
            variant="outlined"
            size="small"
            sx={{
              color: PRIMARY_COLOR,
              borderColor: PRIMARY_COLOR,
              ml: 2,
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Add Item
          </Button>
        </Box>

        {formData.hardware.map((item, index) => (
          <Paper key={index} variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#f9f9f9', position: 'relative' }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} size={3} sm={4}>
                <TextField
                  fullWidth
                  label="Product Name"
                  size="small"
                  value={item.name}
                  onChange={(e) => updateHardwareRow(index, 'name', e.target.value)}
                  placeholder="e.g. Arduino UNO"
                />
              </Grid>
              <Grid item xs={4} size={3} sm={2}>
                <TextField
                  fullWidth
                  label="Qty"
                  type="number"
                  size="small"
                  value={item.quantity === 0 ? '0' : item.quantity}
                  onChange={(e) => updateHardwareRow(index, 'quantity', e.target.value)}
                  onFocus={(e) => { if (item.quantity === 0) updateHardwareRow(index, 'quantity', ''); }}
                  onBlur={(e) => { if (e.target.value === '') updateHardwareRow(index, 'quantity', 0); }}
                />
              </Grid>
              <Grid item xs={4} size={3} sm={3}>
                <TextField
                  fullWidth
                  label="Price (₹)"
                  type="number"
                  size="small"
                  value={item.price === 0 ? '0' : item.price}
                  onChange={(e) => updateHardwareRow(index, 'price', e.target.value)}
                  onFocus={(e) => { if (item.price === 0) updateHardwareRow(index, 'price', ''); }}
                  onBlur={(e) => { if (e.target.value === '') updateHardwareRow(index, 'price', 0); }}
                />
              </Grid>
              <Grid item xs={4} size={3} sm={3}>
                <TextField
                  fullWidth
                  label="Total (₹)"
                  size="small"
                  value={item.total}
                  InputProps={{ readOnly: true }}
                  sx={{ bgcolor: '#eee' }}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                <Button
                  onClick={() => removeHardwareRow(index)}
                  size="small"
                  sx={{
                    color: '#d32f2f',
                    bgcolor: 'transparent',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    borderRadius: '20px',
                    px: 2,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    mr: 1,
                    mb: 0.5,
                    '&:hover': {
                      bgcolor: '#d32f2f',
                      color: '#ffffff',
                      transform: 'scale(1.05)',
                      boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)',
                    }
                  }}
                >
                  Remove
                </Button>
              </Grid>
            </Box>
          </Paper>

        ))}
        {formData.hardware.length > 0 && (
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, mb: 4, pr: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'black' }}>
                Hardware Subtotal:
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: PRIMARY_COLOR }}>
                ₹{formData.hardware.reduce((sum, item) => sum + (item.total || 0), 0)}
              </Typography>
            </Stack>
          </Box>
        )}
      </Grid>
      <Box sx={{ mt: 1.5 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: PRIMARY_COLOR }}>
          Software Tech Stack (Select all that apply)
        </Typography>
        <Box
          sx={{
            display: 'grid',

            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(3, 1fr)',
              md: 'repeat(6, 1fr)'
            },
            gap: 1.5
          }}
        >
          {[
            'React', 'Django', 'FastAPI', 'Node.js',
            'Python', 'PostgreSQL', 'MongoDB', 'TensorFlow',
            'PyTorch', 'GenAI/LLM', 'Docker', 'AWS/Azure'
          ].map(tech => (
            <Chip
              key={tech}
              label={tech}
              onClick={() => handleTechToggle(tech)}
              color={formData.techStack.includes(tech) ? "primary" : "default"}
              variant={formData.techStack.includes(tech) ? "filled" : "outlined"}
              sx={{
                borderRadius: '6px',
                fontWeight: 600,
                height: '40px',
                width: '120%',
                fontSize: '0.75rem',
                '& .MuiChip-label': {
                  px: 1,
                  textAlign: 'center',
                  width: '100%'
                }
              }}
            />
          ))}
        </Box>
      </Box>
    </Grid>
  );

  const renderTeam = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} size={12}>
        <TextField select fullWidth label="Project Ownership" name="ownership" value={formData.ownership} onChange={handleChange}>
          <MenuItem value="Individual">Individual</MenuItem>
          <MenuItem value="Team">Team Project</MenuItem>
        </TextField>
      </Grid>
      {formData.ownership === 'Team' && (
        <Grid item xs={12} size={12}>
          <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>Collaborators (Tag Members)</Typography>
          {formData.teamMembers.map((m, index) => (
            <Stack key={index} direction="row" spacing={2} sx={{ mb: 2 }}>
              <TextField label="ID" value={m.id} onChange={(e) => updateTeamMember(index, 'id', e.target.value)} placeholder="@ATF000" size="small" required sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }} />
              <TextField label="Role" value={m.role} onChange={(e) => updateTeamMember(index, 'role', e.target.value)} placeholder="Developer / Designer" size="small" required sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }} />
            </Stack>
          ))}
          <Button startIcon={<Plus size={16} />} onClick={addTeamMember} sx={{ color: PRIMARY_COLOR }}>Add Member</Button>
        </Grid>
      )}
    </Grid>
  );

  const renderImpact = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: PRIMARY_COLOR }}>
          Incubation Support Required
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)'
            },
            gap: 2
          }}
        >
          {[
            'Technical Mentorship', 'UI/UX Design Support', 'IP & Patent Filing',
            'Cloud Infrastructure', 'Seed Funding', 'Market Strategy (GTM)',
            'Prototyping Lab Access', 'Legal & Compliance', 'Networking with VCs',
            'Pitch Deck Grooming', 'Networking with Investors', 'Product Testing & QA'
          ].map(item => (
            <FormControlLabel
              key={item}
              sx={{
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                '& .MuiTypography-root': {
                  fontSize: '0.8rem',
                  lineHeight: 1,
                  fontWeight: 500,
                  mt: 0
                }
              }}
              control={
                <Checkbox
                  size="small"
                  checked={formData.support.includes(item)}
                  onChange={() => handleSupportToggle(item)}
                  sx={{
                    color: PRIMARY_COLOR,
                    padding: '4px',
                    '&.Mui-checked': { color: PRIMARY_COLOR }
                  }}
                />
              }
              label={item}
            />
          ))}
        </Box>
      </Grid>
      <Grid item xs={12} size={12}>
        <TextField
          fullWidth
          multiline
          rows={2}
          label="Impact of Outcome"
          name="impact"
          value={formData.impact}
          onChange={handleChange}
          required
          placeholder="What is the economic or social impact?"
          sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }}
        />
      </Grid>
      <Grid item xs={12} size={12}>
        <TextField
          fullWidth
          multiline
          rows={2}
          label="Future Roadmap"
          name="roadmap"
          value={formData.roadmap}
          onChange={handleChange}
          required
          placeholder="Version 2.0, market expansion plan..."
          sx={{ '& .MuiFormLabel-asterisk': { color: 'red' } }}
        />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel
          control={<Checkbox checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} sx={{ color: confirmed ? PRIMARY_COLOR : '#043d2a' }} />}
          label={<Typography sx={{ fontWeight: 600 }}>I confirm this is an original ideology and agree to the IP ownership terms. <span style={{ color: 'red', marginLeft: '4px' }}>*</span></Typography>}
        />
      </Grid>
    </Grid>
  );

  return (
    <Box sx={{ p: 4, maxWidth: '1000px', margin: 'auto' }}>

      {/* 1. DETAILED VIEW OVERLAY */}
      {selectedIdea && (
        <DetailedIdeologyView
          idea={selectedIdea}
          onClose={() => setSelectedIdea(null)}
          PRIMARY_COLOR={PRIMARY_COLOR}
        />
      )}
      {/* Header */}
      <Box sx={{ mb: 6, display: 'flex', alignItems: 'center', position: 'relative', minHeight: '64px' }}>
        <Box sx={{ width: 48 }} />
        <Box sx={{ flexGrow: 1, textAlign: 'center' }}>
          <Typography variant="h4" fontWeight={900} color={PRIMARY_COLOR} sx={{ letterSpacing: -1, textTransform: 'uppercase' }}>
            {view === 'list' ? 'My Ideology Bank' : 'Register Ideology'}
          </Typography>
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
      </Box>

      {view === 'list' ? (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="body1" color="textSecondary">Track your submitted innovative ideas.</Typography>
            <Button variant="contained" startIcon={<Plus />} sx={{ bgcolor: PRIMARY_COLOR, borderRadius: 2 }} onClick={() => setView('form')}>Add Ideology</Button>
          </Box>
          {myIdeologies.length === 0 ? (
            <Paper variant="outlined" sx={{ p: 10, textAlign: 'center', borderRadius: 4, borderStyle: 'dashed' }}><Lightbulb size={48} color="#ccc" /><Typography sx={{ mt: 2 }} color="textSecondary">No ideologies yet.</Typography></Paper>
          ) : (
            <Grid container spacing={3}>
              {myIdeologies.map((idea) => (
                <Grid item xs={12} sm={6} md={4} key={idea._id}>
                  <Card sx={{ cursor: 'pointer', borderRadius: 4, border: `1px solid #043626`, transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: 4 } }} onClick={() => setSelectedIdea(idea)}>
                    <CardContent sx={{ position: 'relative', pt: 5 }}>

                      <Typography
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          fontWeight: 900,
                          color: '#043626', // Bright Orange
                          fontSize: '1.2rem',
                          lineHeight: 1
                        }}
                      >
                        {idea.token_id}
                      </Typography>

                      <Stack direction="row" justifyContent="space-between" alignItems="center"><Typography variant="h6" fontWeight={800} color={PRIMARY_COLOR} noWrap>{idea.title}</Typography></Stack>
                      <Typography variant="caption" color="textSecondary" display="block">{idea.domain}</Typography>
                      <Typography variant="body2" sx={{ mt: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{idea.ideology}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      ) : (
        <Box>
          <Stepper activeStep={activeStep} sx={{ mb: 5 }}>{steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}</Stepper>
          <Paper variant="outlined" sx={{ p: 4, borderRadius: 6, border: `2px solid ${PRIMARY_COLOR}`, boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
            {activeStep === 0 && renderCoreConcept()}
            {activeStep === 1 && renderDevTech()}
            {activeStep === 2 && renderTeam()}
            {activeStep === 3 && renderImpact()}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 6 }}>
              <Button variant="outlined" onClick={() => activeStep === 0 ? setView('list') : setActiveStep(s => s - 1)}>Back</Button>
              <Button
                variant="contained"
                sx={{ bgcolor: PRIMARY_COLOR }}
                onClick={() => {
                  const error = validateStep();
                  if (error) {
                    alert(error);
                  } else {
                    activeStep === 3 ? handleFinalSubmit() : setActiveStep(s => s + 1);
                  }
                }}
              >
                {activeStep === 3 ? 'Register Ideology' : 'Continue'}
              </Button>
            </Box>
          </Paper>
        </Box>
      )}

      <Dialog
        open={Boolean(selectedIdea)}
        onClose={() => setSelectedIdea(null)}
        maxWidth="md"
        fullWidth
        scroll="paper"
        PaperProps={{
          sx: {
            borderRadius: 5,
            maxHeight: '90vh',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }
        }}
      >
        {selectedIdea && (
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

            {/* Sticky Header Bar */}
            <Box sx={{
              bgcolor: PRIMARY_COLOR,
              p: 3,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: 'white',
              zIndex: 10,
              flexShrink: 0
            }}>
              <Stack direction="row" spacing={2} alignItems="center">

                <Box>
                  <Typography variant="h5" fontWeight={900} sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
                    {selectedIdea.title}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    Submitted on: {new Date(selectedIdea.submitted_at).toLocaleDateString()}
                  </Typography>
                </Box>
              </Stack>
              <IconButton onClick={() => setSelectedIdea(null)} sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
                <X size={24} />
              </IconButton>
            </Box>

            <DialogContent
              dividers
              sx={{
                p: 4,
                bgcolor: '#fdfdfd',
                overflowY: 'auto',
                '&::-webkit-scrollbar': { width: '8px' },
                '&::-webkit-scrollbar-thumb': { bgcolor: '#ccc', borderRadius: '4px' }
              }}
            >
              <Grid container spacing={4}>

                <Grid item xs={12} md={4}>
                  <Stack spacing={3}>
                    <Box>
                      <Typography variant="caption" fontWeight={800} color="textSecondary">DOMAIN & STAGE</Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Chip label={selectedIdea.domain} size="small" sx={{ fontWeight: 700, bgcolor: '#e8f5e9', color: PRIMARY_COLOR }} />
                        <Chip label={selectedIdea.stage} size="small" variant="outlined" />
                      </Stack>
                    </Box>

                    <Box>
                      <Typography variant="caption" fontWeight={800} color="textSecondary">FINANCIALS & TIMELINE</Typography>
                      <Paper variant="outlined" sx={{ p: 2, mt: 1, borderRadius: 3, bgcolor: '#fafafa' }}>
                        <Typography variant="body2" fontWeight={700}>Budget: ₹{selectedIdea.budget}</Typography>
                        <Typography variant="body2" color="textSecondary">Timeline: {selectedIdea.timeline}</Typography>
                      </Paper>
                    </Box>

                    <Box>
                      <Typography variant="caption" fontWeight={800} color="textSecondary">TEAM STRUCTURE</Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}><strong>Type:</strong> {selectedIdea.ownership}</Typography>
                      {selectedIdea.teamMembers?.map((m, i) => (
                        <Typography key={i} variant="caption" display="block" color="textSecondary">
                          • {m.role} ({m.id})
                        </Typography>
                      ))}
                    </Box>

                    <Box>
                      <Typography variant="caption" fontWeight={800} color="textSecondary">SUPPORT REQUIRED</Typography>
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap sx={{ mt: 1 }}>
                        {selectedIdea.support?.map(s => (
                          <Chip key={s} label={s} size="small" variant="soft" sx={{ fontSize: '10px' }} />
                        ))}
                      </Stack>
                    </Box>
                  </Stack>
                </Grid>

                <Grid item xs={12} md={8}>
                  <Stack spacing={4}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight={900} color={PRIMARY_COLOR} gutterBottom>
                        Problem Statement
                      </Typography>
                      <Typography variant="body2" color="textSecondary" sx={{ lineHeight: 1.7 }}>
                        {selectedIdea.problem}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="subtitle1" fontWeight={900} color={PRIMARY_COLOR} gutterBottom>
                        The Ideology
                      </Typography>
                      <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#f1f8e9', borderRadius: 4, borderLeft: `5px solid ${PRIMARY_COLOR}` }}>
                        <Typography variant="body2" fontStyle="italic" color="#2e4d3e">
                          "{selectedIdea.ideology}"
                        </Typography>
                      </Paper>
                    </Box>

                    <Box>
                      <Typography variant="subtitle1" fontWeight={900} color={PRIMARY_COLOR} gutterBottom>
                        Impact & Outcomes
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {selectedIdea.impact || "No impact details provided."}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="subtitle1" fontWeight={900} color={PRIMARY_COLOR} gutterBottom>
                        Technical Roadmap
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 2 }}>{selectedIdea.roadmap || 'No roadmap specified.'}</Typography>
                      <Typography variant="caption" fontWeight={800} color="textSecondary">SOFTWARE STACK</Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1 }}>
                        {selectedIdea.techStack.map(t => (
                          <Chip key={t} label={t} size="small" color="primary" variant="soft" />
                        ))}
                      </Stack>
                    </Box>
                  </Stack>
                </Grid>

              </Grid>
            </DialogContent>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}