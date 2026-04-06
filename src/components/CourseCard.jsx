import React from "react";
import { Card, CardContent, Box, Typography, Button, Chip } from "@mui/material";
import { School, Verified } from "@mui/icons-material";
import { PRIMARY_COLOR, FIXED_CARD_WIDTH, FIXED_CARD_HEIGHT } from "../constants/theme";

const CourseCard = ({
  name,
  instructor,
  onAction,
  actionText,
  disabled,
  isPaid,
  price,
  onViewDetails,
  showViewDetails,
}) => (
  <Card
    sx={{
      width: FIXED_CARD_WIDTH,
      height: FIXED_CARD_HEIGHT,
      borderRadius: 3,
      border: "1px solid #e0e0e0",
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
    <CardContent sx={{ p: 3, flexGrow: 1, display: "flex", flexDirection: "column" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <School sx={{ color: PRIMARY_COLOR, fontSize: 20 }} />
          <Typography variant="caption" sx={{ fontWeight: 700, color: PRIMARY_COLOR }}>
            FULL COURSE
          </Typography>
        </Box>
        <Chip
          label={isPaid ? "PAID" : "NON-PAID"}
          size="small"
          sx={{
            height: 22,
            fontSize: "10px",
            fontWeight: "900",
            bgcolor: isPaid ? "#fff4e5" : "#e8f5e9",
            color: isPaid ? "#ab47bc" : "#2e7d32",
            border: `1px solid ${isPaid ? "#ce93d8" : "#a5d6a7"}`,
          }}
        />
      </Box>

      <Box sx={{ height: 60, mb: 1 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.1rem",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {name}
        </Typography>
      </Box>

      <Box sx={{ mb: 1 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          noWrap
          sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
        >
          {instructor} <Verified sx={{ color: "#4caf50", fontSize: 16 }} />
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 800, mt: 1, color: PRIMARY_COLOR }}>
          {price}
        </Typography>
      </Box>

      <Box sx={{ flexGrow: 1 }} />

      {showViewDetails && (
        <Button
          fullWidth
          onClick={onViewDetails}
          sx={{
            mb: 1.5,
            height: 42,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: "bold",
            bgcolor: "white",
            color: "black",
            border: `1px solid ${PRIMARY_COLOR}`,
            "&:hover": {
              bgcolor: PRIMARY_COLOR,
              color: "white",
              border: `1px solid ${PRIMARY_COLOR}`,
            },
          }}
        >
          View Details
        </Button>
      )}

      <Button
        fullWidth
        variant="outlined"
        onClick={onAction}
        disabled={disabled}
        sx={{
          height: 42,
          borderRadius: 2,
          textTransform: "none",
          fontWeight: "bold",
          color: PRIMARY_COLOR,
          borderColor: PRIMARY_COLOR,
          borderWidth: "1px",
          "&:hover": { bgcolor: PRIMARY_COLOR, color: "white" },
        }}
      >
        {actionText}
      </Button>
    </CardContent>
  </Card>
);

export default CourseCard;