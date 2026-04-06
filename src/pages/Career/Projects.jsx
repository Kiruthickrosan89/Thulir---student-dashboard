import React, { useState, useMemo, useEffect } from 'react';
// 1. Ensure these imports match the filenames in your Career folder exactly
import ProjectDetail from "./ProjectDetail";
import ProjectApplyForm from "./ProjectApplyForm.jsx";
import {
  Box, Typography, TextField, MenuItem, Grid, Card, CardContent, Button, Avatar, Chip, Stack, InputAdornment, IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import CodeIcon from '@mui/icons-material/Code';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EastIcon from '@mui/icons-material/East';
import CloseIcon from "@mui/icons-material/Close";
// const PROJECT_DATA = [
//   { 
//     id: 1, 
//     title: 'E-Commerce AI Chatbot', 
//     startup: 'TechNexus', 
//     duration: '3 Months', 
//     type: 'Paid', 
//     domain: 'IT', 
//     tech: ['React', 'Node.js'], 
//     description: 'Build an AI-powered bot for retail to automate customer support and product recommendations.', 
//     responsibilities: [
//       'Design and implement the conversational UI using React components',
//       'Integrate Natural Language Processing (NLP) APIs for intent recognition',
//       'Develop backend webhooks in Node.js to fetch real-time order status'
//     ]
//   },
//   { 
//     id: 2, 
//     title: 'Autonomous Drone Navigator', 
//     startup: 'SkyBots', 
//     duration: '6 Months', 
//     type: 'Non-Paid', 
//     domain: 'Robotics/AI', 
//     tech: ['Python', 'ROS'], 
//     description: 'Develop navigation logic for drones to operate autonomously in complex environments.', 
//     responsibilities: [
//       'Implement A* and Dijkstra algorithms for efficient path planning',
//       'Process real-time LIDAR and camera sensor data for obstacle avoidance',
//       'Develop and test flight control scripts using the ROS framework'
//     ]
//   },
//   { 
//     id: 3, 
//     title: 'Blockchain Auth System', 
//     startup: 'CipherGuard', 
//     duration: '4 Months', 
//     type: 'Paid', 
//     domain: 'Cybersecurity', 
//     tech: ['Solidity', 'Web3'],
//     description: 'Create a decentralized authentication system that replaces traditional passwords with digital signatures.',
//     responsibilities: [
//       'Develop secure Smart Contracts using Solidity for user identity storage',
//       'Integrate Web3 providers to allow wallet-based login for web apps',
//       'Optimize gas consumption for on-chain credential verification'
//     ]
//   },
//   { 
//     id: 4, 
//     title: 'Predictive Health Monitor', 
//     startup: 'BioPulse', 
//     duration: '2 Months', 
//     type: 'Non-Paid', 
//     domain: 'Robotics/AI', 
//     tech: ['TensorFlow', 'IoT'],
//     description: 'Develop a system that uses wearable IoT sensors to predict potential health issues.',
//     responsibilities: [
//       'Build data pipelines to stream vital sign data from IoT hardware',
//       'Train predictive machine learning models using TensorFlow',
//       'Design an alert system for anomalous health patterns'
//     ]
//   },
//   { 
//     id: 5, 
//     title: 'Inventory Management SaaS', 
//     startup: 'FlowState', 
//     duration: '5 Months', 
//     type: 'Paid', 
//     domain: 'IT', 
//     tech: ['Next.js', 'PostgreSQL'],
//     description: 'Build a scalable SaaS platform for real-time inventory tracking and automated restocking.',
//     responsibilities: [
//       'Architect a relational database schema for high-volume inventory logs',
//       'Develop high-performance dashboard views using Next.js SSR',
//       'Implement role-based access control (RBAC) for warehouse managers'
//     ]
//   },
//   { 
//     id: 6, 
//     title: 'Network Intrusion Detector', 
//     startup: 'WallSecure', 
//     duration: '3 Months', 
//     type: 'Paid', 
//     domain: 'Cybersecurity', 
//     tech: ['C++', 'Linux'],
//     description: 'Develop a low-level network monitoring tool that flags unauthorized access attempts in real-time.',
//     responsibilities: [
//       'Capture and analyze raw network packets using libpcap in C++',
//       'Create a pattern-matching engine to detect known attack signatures',
//       'Develop an automated logging and notification system for security alerts'
//     ]
//   }
// ];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [view, setView] = useState('list');
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [applications, setApplications] = useState([]);
  const [showApplications, setShowApplications] = useState(false);


  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/projects/getallprojects");
        const data = await response.json();
        console.log("backend data", data);
        const list = Array.isArray(data) ? data : data.projects || data.data || data.results || [];
        setProjects(list);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      }
    };
    fetchProjects();
  }, []);
  const filteredProjects = useMemo(() => {
    return projects.filter((item) => {
      const matchesSearch = item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.startup?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'All' || item.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, typeFilter, projects]);
  // --- VIEW LOGIC ---
  if (view === 'detail') {
    return (
      <ProjectDetail
        project={selectedProject}
        onBack={() => setView('list')}
        onApply={() => setView('apply')}
      />
    );
  }



  if (view === 'apply') {
    return (
      <ProjectApplyForm
        project={selectedProject}
        onBack={() => setView('detail')}
      />
    );
  }

  const fetchApplications = async () => {

    try {

      const email = localStorage.getItem("email");

      const response = await fetch(
        `http://127.0.0.1:8000/api/projects/myapplications?email=${email}`
      );

      const data = await response.json();

      console.log("Applications from backend:", data);

      // Backend already returns an array
      setApplications(Array.isArray(data) ? data : []);

      setShowApplications(true);

    } catch (error) {
      console.error("Error fetching applications:", error);
    }

  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: '#f4f7f5', minHeight: '100vh' }}>

      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a3e2f', mb: 1 }}>
            Projects
          </Typography>
          <Typography variant="body1" sx={{ color: '#555' }}>
            Contribute to real-world projects and earn rewards or certificates.
          </Typography>
        </Box>

        <Button
          onClick={fetchApplications}
          endIcon={<EastIcon />}
          sx={{
            bgcolor: '#fff',
            color: '#1a3e2f',
            borderRadius: '16px',
            px: 3,
            py: 1.5,
            fontWeight: 'bold',
            textTransform: 'none',
            boxShadow: '0 4px 20px rgba(26, 62, 47, 0.08)',
            border: '1px solid rgba(26, 62, 47, 0.1)',
            '&:hover': {
              bgcolor: '#1a3e2f',
              color: '#fff',
              transform: 'translateY(-3px)',
              boxShadow: '0 8px 25px rgba(26, 62, 47, 0.2)',
            },
            transition: '0.3s'
          }}
        >
          My Applications
        </Button>
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mb: 5, alignItems: 'center', flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search Projects..."
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{
            width: { xs: '100%', md: 350 },
            '& .MuiOutlinedInput-root': { borderRadius: 10, bgcolor: '#fff', fontSize: '0.85rem' }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" sx={{ color: '#1a3e2f' }} />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          select
          value={typeFilter}
          size="small"
          onChange={(e) => setTypeFilter(e.target.value)}
          sx={{ width: { xs: '100%', md: 180 }, '& .MuiOutlinedInput-root': { borderRadius: 10, bgcolor: '#fff', fontSize: '0.85rem' } }}
        >
          <MenuItem value="All">All Projects</MenuItem>
          <MenuItem value="Paid">Paid</MenuItem>
          <MenuItem value="Non-Paid">Non-Paid</MenuItem>
        </TextField>

        <Button
          variant="contained"
          sx={{
            borderRadius: 10, bgcolor: '#1a3e2f', textTransform: 'none', px: 4, fontWeight: 'bold', height: '40px',
            '&:hover': { bgcolor: '#122b21' }
          }}
        >
          Search
        </Button>
      </Stack>

      <Grid container spacing={3}>

        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={project.id}>
              <Card
                sx={{
                  display: 'flex', flexDirection: 'column', width: '350px', height: '350px', borderRadius: 4,
                  transition: 'all 0.3s ease', border: '1px solid #eef2f0',
                  '&:hover': { transform: 'translateY(-5px)', boxShadow: '0px 12px 30px rgba(26, 62, 47, 0.15)', borderColor: '#1a3e2f' }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Avatar sx={{ bgcolor: '#1a3e2f', color: '#fff', width: 48, height: 48 }}>
                      <RocketLaunchIcon fontSize="small" />
                    </Avatar>
                    <Chip
                      label={project.type}
                      size="small"
                      sx={{ bgcolor: project.type === 'Paid' ? '#e8f5e9' : '#f5f5f5', color: project.type === 'Paid' ? '#2e7d32' : '#757575', fontWeight: 700 }}
                    />
                  </Stack>

                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a3e2f', mb: 0.5 }}>
                    {project.title}
                  </Typography>

                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {project.startup} • {project.domain}
                  </Typography>

                  <Stack spacing={1.5} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AccessTimeIcon sx={{ fontSize: 18, color: '#666' }} />
                      <Typography variant="body2">{project.duration}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0.5 }}>
                      <CodeIcon sx={{ fontSize: 18, color: '#666', mr: 0.5 }} />
                      {/* Fixed: Use optional chaining for tech array */}
                      {project.tech?.map((t) => (
                        <Chip key={t} label={t} size="small" sx={{ height: 20, fontSize: '0.65rem' }} />
                      ))}
                    </Box>
                  </Stack>
                </CardContent>
                <Box sx={{ p: 2, mt: 'auto' }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => {
                      setSelectedProject(project);
                      setView('detail');
                    }}
                    sx={{
                      borderRadius: 2, color: '#1a3e2f', borderColor: '#1a3e2f', textTransform: 'none', fontWeight: 'bold',
                      '&:hover': { bgcolor: '#1a3e2f', color: '#fff' }
                    }}
                  >
                    View Details
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))
        ) : (
          <Box sx={{ textAlign: 'center', width: '100%', py: 10 }}>
            <Typography variant="h6" color="textSecondary">
              No projects available. Check your MongoDB connection.
            </Typography>
          </Box>
        )}
      </Grid>

      {/* Professional Overlay Section */}
      {showApplications && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(26, 62, 47, 0.4)", // Translucent Forest Green
            backdropFilter: "blur(10px)", // Glassmorphism
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1300,
            p: 2
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: "650px",
              maxHeight: "85vh",
              overflowY: "auto",
              backgroundColor: "#f7fff7", // Mint Background
              borderRadius: "28px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              p: 4,
              position: "relative",
              border: "1px solid rgba(255, 255, 255, 0.3)"
            }}
          >
            {/* Header Section */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a3e2f', letterSpacing: '-0.5px' }}>
                  My Applications
                </Typography>
                <Typography variant="body2" sx={{ color: '#5a7167' }}>
                  You have submitted {applications.length} applications
                </Typography>
              </Box>
              <IconButton
                onClick={() => setShowApplications(false)}
                sx={{
                  bgcolor: '#fff',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: '0.3s',
                  '&:hover': { bgcolor: '#ff4d4d', color: '#fff', transform: 'rotate(90deg)' }
                }}
              >
                <CloseIcon />
              </IconButton>
            </Stack>

            {applications?.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <WorkOutlineIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                <Typography sx={{ color: '#666' }}>No applications submitted yet.</Typography>
              </Box>
            ) : (
              <Stack spacing={3}>
                {applications.map((app, index) => (
                  <Card
                    key={index}
                    sx={{
                      borderRadius: "20px",
                      border: '1px solid rgba(26, 62, 47, 0.1)',
                      transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                      overflow: 'visible',
                      position: 'relative',
                      '&:hover': {
                        transform: "scale(1.02)",
                        boxShadow: "0 20px 40px rgba(26, 62, 47, 0.12)",
                        borderColor: '#1a3e2f'
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                        <Avatar
                          sx={{
                            bgcolor: "#1a3e2f",
                            width: 56,
                            height: 56,
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            boxShadow: '0 4px 10px rgba(26, 62, 47, 0.3)'
                          }}
                        >
                          {app.company?.charAt(0)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a3e2f', lineHeight: 1.2 }}>
                            {app.internshipTitle}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#555', fontWeight: 500 }}>
                            {app.company}
                          </Typography>
                        </Box>
                        <Chip
                          label="Under Review"
                          size="small"
                          sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontWeight: 700, borderRadius: '8px' }}
                        />
                      </Stack>

                      <Grid container spacing={2}>
                        <Grid size={{ xs: 6 }}>
                          <Typography variant="caption" sx={{ color: '#999', fontWeight: 600, textTransform: 'uppercase' }}>Links</Typography>
                          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                            <Chip label="LinkedIn" size="small" variant="outlined" component="a" href={app.linkedinUrl} clickable sx={{ borderRadius: '6px' }} />
                            <Chip label="GitHub" size="small" variant="outlined" component="a" href={app.githubUrl} clickable sx={{ borderRadius: '6px' }} />
                          </Stack>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: '#999', fontWeight: 600, textTransform: 'uppercase' }}>Key Skills</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#333' }}>
                            {app.skills?.join(", ") || "General"}
                          </Typography>
                        </Grid>
                      </Grid>

                      <Box sx={{ mt: 2, p: 2, bgcolor: '#f0f4f2', borderRadius: '12px' }}>
                        <Typography variant="caption" sx={{ color: '#5a7167', fontWeight: 700, display: 'block', mb: 0.5 }}>WHY INTERESTED:</Typography>
                        <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#444' }}>
                          "{app.interestReason}"
                        </Typography>
                      </Box>

                      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                        <Typography variant="caption" sx={{ color: '#aaa' }}>
                          Applied on {new Date(app.submitted_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Projects;