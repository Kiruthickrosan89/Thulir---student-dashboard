import React from "react";
import { Card, CardContent, Box, Typography, Button } from "@mui/material";
import { School } from "@mui/icons-material";
import { PRIMARY_COLOR, FIXED_CARD_WIDTH, FIXED_CARD_HEIGHT } from "../constants/theme";

const UnifiedCertificateCard = ({ title, date, type, org }) => (
  <Card
    sx={{
      width: FIXED_CARD_WIDTH,
      height: FIXED_CARD_HEIGHT,
      borderRadius: 3,
      border: "1.5px solid #e0e0e0",
      boxShadow: "none",
      display: "flex",
      flexDirection: "column",
      transition: "0.2s ease-in-out",
      "&:hover": {
        transform: "translateY(-5px)",
        borderColor: PRIMARY_COLOR,
        boxShadow: "0px 10px 20px rgba(0,0,0,0.05)",
      },
    }}
  >
    <CardContent
      sx={{
        display: "flex",
        flexDirection: "column",
        p: 3,
        gap: 1,
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <School sx={{ color: PRIMARY_COLOR, fontSize: 32, mb: 1 }} />

      <Typography
        sx={{
          fontWeight: 700,
          fontSize: "1.05rem",
          color: "#111",
          mb: 0.5,
          overflow: "hidden",
          textOverflow: "ellipsis",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
        }}
      >
        {title || "Untitled"}
      </Typography>

      {type && (
        <Typography variant="body2" sx={{ color: PRIMARY_COLOR, fontWeight: 600 }}>
          {type}
        </Typography>
      )}

      <Box sx={{ mt: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Source: <strong>{org || "Verified Provider"}</strong>
        </Typography>
        {date && (
          <Typography variant="caption" color="text.secondary">
            Verified on {date}
          </Typography>
        )}
      </Box>

      <Box sx={{ flexGrow: 1 }} />

      <Button
        fullWidth
        variant="outlined"
        sx={{
          height: 44,
          borderRadius: 2,
          textTransform: "none",
          fontWeight: "bold",
          fontSize: "0.95rem",
          color: PRIMARY_COLOR,
          borderColor: PRIMARY_COLOR,
          borderWidth: "2px",
          "&:hover": {
            bgcolor: PRIMARY_COLOR,
            color: "white",
            borderColor: PRIMARY_COLOR,
          },
        }}
      >
        View Certificate
      </Button>
    </CardContent>
  </Card>
);

export default UnifiedCertificateCard;