import React from "react";
import { Box, Grid, Card, Typography, Avatar, Button } from "@mui/material";
import { School, WorkspacePremium, Add } from "@mui/icons-material";
import { PRIMARY_COLOR, FIXED_CARD_WIDTH } from "../constants/theme";

export default function LearningHub({ setView }) {
  const modules = [
    {
      title: "My Courses",
      desc: "Access your ongoing, completed, and upcoming academic courses.",
      icon: <School />,
      target: "my-courses",
      linkText: "View Courses",
    },
    {
      title: "Additional Skills",
      desc: "Document workshops and manual skill uploads for your portfolio.",
      icon: <Add />,
      target: "additional-skills",
      linkText: "Manage Skills",
    },
    {
      title: "Certifications",
      desc: "View and download your verified digital certificates and IDs.",
      icon: <WorkspacePremium />,
      target: "certifications",
      linkText: "View Certificates",
    },
  ];

  return (
    <Box sx={{ p: 6, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Box sx={{ mb: 8, textAlign: "center", maxWidth: 800 }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          sx={{ color: PRIMARY_COLOR, mb: 2 }}
        >
          Learning Dashboard
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Manage your modules and learning progress in one place.
        </Typography>
      </Box>

      <Grid
        container
        spacing={4}
        justifyContent="center"
        sx={{ width: "100%", maxWidth: 1200 }}
      >
        {modules.map((mod) => (
          <Grid item key={mod.title}>
            <Card
              sx={{
                width: FIXED_CARD_WIDTH,
                minHeight: 250,
                p: 4,
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                cursor: "pointer",
                border: "1px solid #f0f0f0",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: PRIMARY_COLOR,
                  transform: "translateY(-10px)",
                  "& .MuiTypography-root": { color: "#ffffff" },
                  "& .icon-box": {
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    color: "#ffffff",
                  },
                  "& .action-btn": { color: "#ffffff" },
                },
              }}
            >
              <Avatar
                className="icon-box"
                sx={{
                  bgcolor: "#f0f7f4",
                  color: PRIMARY_COLOR,
                  mb: 3,
                  width: 60,
                  height: 60,
                  transition: "0.3s",
                }}
              >
                {mod.icon}
              </Avatar>

              <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
                sx={{ color: PRIMARY_COLOR, transition: "0.3s" }}
              >
                {mod.title}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 4, flexGrow: 1, transition: "0.3s" }}
              >
                {mod.desc}
              </Typography>

              <Button
                className="action-btn"
                onClick={() => setView(mod.target)}
                endIcon={<span style={{ fontSize: "1.2rem" }}>→</span>}
                sx={{
                  textTransform: "none",
                  fontWeight: "bold",
                  color: PRIMARY_COLOR,
                  transition: "0.3s",
                  "&:hover": { backgroundColor: "transparent" },
                }}
              >
                {mod.linkText}
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}