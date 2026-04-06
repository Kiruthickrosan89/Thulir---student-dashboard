import React from "react";
import { Card, CardContent, Box, Typography, Button } from "@mui/material";
import { School } from "@mui/icons-material";
import { PRIMARY_COLOR, FIXED_CARD_WIDTH, FIXED_CARD_HEIGHT } from "../constants/theme";

const SkillCard = ({ item }) => (
  <Card
    sx={{
      width: FIXED_CARD_WIDTH,
      height: FIXED_CARD_HEIGHT,
      borderRadius: 3,
      border: "1px solid #e0e0e0",
      boxShadow: "none",
      display: "flex",
      flexDirection: "column",
      transition: "0.3s",
      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: "0px 10px 20px rgba(0,0,0,0.05)",
        borderColor: PRIMARY_COLOR,
      },
    }}
  >
    <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", p: 3 }}>
      <Box sx={{ mb: 2 }}>
        <School sx={{ color: PRIMARY_COLOR, fontSize: 35 }} />
      </Box>

      <Box sx={{ height: 60, mb: 1 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.2rem",
            color: PRIMARY_COLOR,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {item.name}
        </Typography>
      </Box>

      <Box sx={{ mb: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Source: <span style={{ fontWeight: 600 }}>{item.fileName}</span>
        </Typography>
        <Typography variant="caption" color="text.disabled">
          Verified Digital Record on {item.date}
        </Typography>
      </Box>

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ mt: "auto" }}>
        <Button
          fullWidth
          variant="outlined"
          sx={{
            height: 42,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: "bold",
            color: PRIMARY_COLOR,
            borderColor: PRIMARY_COLOR,
            borderWidth: "2px",
            "&:hover": { bgcolor: PRIMARY_COLOR, color: "white" },
          }}
        >
          View Certificate
        </Button>
      </Box>
    </CardContent>
  </Card>
);

export default SkillCard;