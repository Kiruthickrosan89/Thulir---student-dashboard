import React, { useState, useContext } from 'react';
import { 
  Box, Typography, Paper, List, ListItem, ListItemAvatar, 
  Avatar, ListItemText, Divider, Chip, Button, TextField,
  Stack, IconButton, InputAdornment, Tooltip,
  ListItemButton, // Import ListItemButton for the modern hoverable list
  Badge          // Added this missing import to fix your crash
} from '@mui/material';
import { 
  ChatBubbleOutline, Visibility, ThumbUpOffAlt, 
  Search, Add, ArrowBack, Send, MoreVert, TrendingUp 
} from '@mui/icons-material';
import { DashboardContext } from './context/DashboardContext.jsx';

export default function ForumPage() {
  const [selectedThread, setSelectedThread] = useState(null);
  const [search, setSearch] = useState('');
  const [newReply, setNewReply] = useState('');

  // Enhanced Fake Content
  const threads = [
    { 
      id: 1, 
      title: "How to apply for the 2026 'Green Future' Scholarship?", 
      author: "Amit Sharma", 
      role: "Student",
      date: "2 hours ago",
      content: "I've been trying to find the official portal for the Green Future grant. Is the 10th marksheet mandatory or can we use a bonafide certificate?",
      category: "Career Help",
      replies: [
        { id: 101, user: "Dr. Anjali", text: "The bonafide is sufficient for the preliminary round. Good luck!", time: "1h ago" },
        { id: 102, user: "Sneha G.", text: "I applied yesterday, the server is a bit slow so try after 10 PM.", time: "30m ago" }
      ],
      stats: { views: 420, likes: 24, comments: 12 },
      isTrending: true
    },
    { 
      id: 2, 
      title: "Looking for IoT Project Partners: Automated Hydroponics", 
      author: "Priya Menon", 
      role: "M.Tech Student",
      date: "5 hours ago",
      content: "Building a team for the upcoming Mumbai Hackathon. Need someone familiar with Raspberry Pi and sensor calibration.",
      category: "Projects",
      replies: [],
      stats: { views: 156, likes: 8, comments: 0 },
      isTrending: false
    },
    { 
      id: 3, 
      title: "Experience with Drone Pilot Certification in Pune?", 
      author: "Vikram S.", 
      role: "Alumni",
      date: "1 day ago",
      content: "Has anyone here taken the DGCA authorized drone pilot course? Looking for reviews on the training quality.",
      category: "Certification",
      replies: [{ id: 103, user: "Rahul V.", text: "The Pune center is great, very hands-on.", time: "5h ago" }],
      stats: { views: 890, likes: 45, comments: 1 },
      isTrending: true
    }
  ];

  const filteredThreads = threads.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // --- THREAD DETAIL VIEW ---
  if (selectedThread) {
    return (
      <Box sx={{ animation: 'fadeIn 0.3s ease' }}>
        <Button startIcon={<ArrowBack />} onClick={() => setSelectedThread(null)} sx={{ mb: 3 }}>
          Back to Community
        </Button>
        
        <Paper sx={{ p: 4, borderRadius: 4, mb: 4, border: '1px solid #e0e0e0' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Chip label={selectedThread.category} color="primary" size="small" sx={{ fontWeight: 700 }} />
            <IconButton><MoreVert /></IconButton>
          </Stack>
          
          <Typography variant="h4" fontWeight={800} gutterBottom>{selectedThread.title}</Typography>
          
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            <Avatar sx={{ bgcolor: 'secondary.main', color: 'black' }}>{selectedThread.author[0]}</Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight="bold">{selectedThread.author}</Typography>
              <Typography variant="caption" color="text.secondary">{selectedThread.role} • {selectedThread.date}</Typography>
            </Box>
          </Box>

          <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#444', mb: 4 }}>
            {selectedThread.content}
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" sx={{ mb: 3 }}>Replies ({selectedThread.replies.length})</Typography>
          
          <Stack spacing={3}>
            {selectedThread.replies.map(r => (
              <Box key={r.id} sx={{ pl: 2, borderLeft: '3px solid #1b3a2f' }}>
                <Typography variant="subtitle2" fontWeight="bold">{r.user} <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 400 }}>• {r.time}</Typography></Typography>
                <Typography variant="body2">{r.text}</Typography>
              </Box>
            ))}
          </Stack>
        </Paper>

        <Paper sx={{ p: 2, borderRadius: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField 
            fullWidth 
            placeholder="Write a helpful reply..." 
            variant="standard" 
            value={newReply}
            onChange={(e) => setNewReply(e.target.value)}
            InputProps={{ disableUnderline: true, sx: { px: 2 } }} 
          />
          <Button variant="contained" endIcon={<Send />} disabled={!newReply.trim()}>Reply</Button>
        </Paper>
      </Box>
    );
  }

  // --- MAIN LIST VIEW ---
  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b3a2f' }}>Community Forum</Typography>
          <Typography variant="body1" color="text.secondary">Share knowledge, ask questions, and collaborate with peers.</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} sx={{ borderRadius: 2, px: 3 }}>New Topic</Button>
      </Box>

      <TextField
        fullWidth
        placeholder="Search discussions by topic or keyword..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 4, bgcolor: 'white', borderRadius: 2 }}
        InputProps={{
          startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
        }}
      />

      <Paper sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #e0e0e0' }}>
        <List disablePadding>
          {filteredThreads.map((t, i) => (
            <React.Fragment key={t.id}>
              {/* Fix: Using ListItemButton inside ListItem instead of the 'button' prop */}
              <ListItem disablePadding>
                <ListItemButton 
                  onClick={() => setSelectedThread(t)}
                  sx={{ 
                    py: 3, px: 4, 
                    transition: '0.2s'
                  }}
                >
                  <ListItemAvatar sx={{ minWidth: 70 }}>
                    {/* Fix: Badge is now imported and defined */}
                    <Badge
                      overlap="circular"
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      badgeContent={t.isTrending ? <Tooltip title="Trending Topic"><TrendingUp sx={{ color: '#ff9800', fontSize: 16, bgcolor: 'white', borderRadius: '50%' }} /></Tooltip> : null}
                    >
                      <Avatar sx={{ width: 48, height: 48, bgcolor: i % 2 === 0 ? 'primary.main' : 'secondary.main', color: i % 2 === 0 ? 'white' : 'black' }}>
                        {t.author[0]}
                      </Avatar>
                    </Badge>
                  </ListItemAvatar>
                  
                  <ListItemText 
                    primary={
                      <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 700 }}>{t.title}</Typography>
                        <Chip label={t.category} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                      </Box>
                    }
                    secondary={
                      <Stack direction="row" spacing={3} mt={1} color="text.secondary">
                        <Typography variant="caption">Posted by <b>{t.author}</b> • {t.date}</Typography>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <ChatBubbleOutline sx={{ fontSize: 14 }} />
                          <Typography variant="caption">{t.stats.comments}</Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <ThumbUpOffAlt sx={{ fontSize: 14 }} />
                          <Typography variant="caption">{t.stats.likes}</Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <Visibility sx={{ fontSize: 14 }} />
                          <Typography variant="caption">{t.stats.views}</Typography>
                        </Box>
                      </Stack>
                    }
                  />
                </ListItemButton>
              </ListItem>
              {i < filteredThreads.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  );
}