import React, { useState, useCallback } from "react";
import {
  Box, Grid, Typography, Button, Dialog, DialogContent,
  IconButton, Stack, TextField, Divider,
} from "@mui/material";
import { Add, Verified, Close, Storage, CloudUpload } from "@mui/icons-material";
import SkillCard from "../components/SkillCard";
import { PRIMARY_COLOR, FIXED_CARD_WIDTH } from "../constants/theme";

export default function AdditionalSkills({ entries, onAddSkill }) {
  const [open, setOpen] = useState(false);
  const [skillName, setSkillName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const fetchSkillsFromDB = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:8000/api/skills");
      if (response.ok) {
        const result = await response.json();
        onAddSkill(result, true);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  }, [onAddSkill]);

  const handleUpdateSkill = async (skillId, newTitle) => {
    try {
      const response = await fetch(`http://localhost:8000/api/skills/${skillId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle }),
      });
      if (response.ok) {
        console.log("Update successful");
        fetchSkillsFromDB();
      }
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const handleDeleteSkill = async (skillId) => {
    if (window.confirm("Are you sure you want to delete this skill?")) {
      try {
        const response = await fetch(`http://localhost:8000/api/skills/${skillId}`, {
          method: "DELETE",
        });
        if (response.ok) {
          fetchSkillsFromDB();
        }
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setSkillName("");
    setSelectedFile(null);
  };

  const handleSave = async () => {
    if (!skillName) return;

    const skillList = skillName
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== "")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase());

    const newEntries = skillList.map((skill) => ({
      name: `Workshop / Skill: ${skill}`,
      title: skill,
      org: "Manual Certificate Upload",
      type: "Skill",
      progress: 100,
      fileName: selectedFile ? selectedFile.name : "Certificate_Verification_Doc.pdf",
      date: new Date().toLocaleDateString("en-GB"),
    }));

    try {
      for (const entry of newEntries) {
        await fetch("http://localhost:8000/api/skills", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(entry),
        });
      }
      await fetchSkillsFromDB();
      handleClose();
    } catch (error) {
      console.error("Failed to save skills:", error);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ mb: 6, textAlign: "center" }}>
        <Typography variant="h4" fontWeight="bold" sx={{ color: PRIMARY_COLOR, mb: 1 }}>
          Professional Competencies
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Document your extra-curricular learning, workshops, and verified skills in one place.
        </Typography>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpen}
          sx={{
            mt: 4,
            bgcolor: PRIMARY_COLOR,
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontWeight: "bold",
            textTransform: "none",
            "&:hover": { bgcolor: "#122b25" },
          }}
        >
          Add Additional Skills
        </Button>
      </Box>

      {entries.length === 0 ? (
        <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
          <Grid item>
            <Box
              sx={{
                width: FIXED_CARD_WIDTH,
                height: 250,
                p: 5,
                textAlign: "center",
                borderRadius: 4,
                border: "2px dashed #e0e0e0",
                bgcolor: "transparent",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Storage sx={{ fontSize: 60, color: "#ccc", mb: 2 }} />
              <Typography variant="h6" fontWeight="bold" color="text.secondary">
                No Skills Added Yet
              </Typography>
            </Box>
          </Grid>
        </Grid>
      ) : (
        <Grid container spacing={3} justifyContent="center">
          {entries.map((item) => (
            <Grid item key={item._id || item.id}>
              <SkillCard
                item={item}
                onUpdate={handleUpdateSkill}
                onDelete={handleDeleteSkill}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Add Skill Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, overflow: "hidden" } }}
      >
        <Box
          sx={{
            bgcolor: PRIMARY_COLOR,
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "white",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Verified fontSize="small" />
            <Typography variant="h6" fontWeight="bold">
              Add Additional Skills
            </Typography>
          </Box>
          <IconButton onClick={handleClose} sx={{ color: "white" }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 4 }}>
          <Stack spacing={3}>
            <Box>
              <Typography
                variant="body2"
                fontWeight="bold"
                sx={{ mb: 1, color: PRIMARY_COLOR }}
              >
                Skill / Course Name (Separate multiple with commas) *
              </Typography>
              <TextField
                fullWidth
                placeholder="e.g. Python, Java, AR/VR"
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
            </Box>

            <Box>
              <Typography
                variant="body2"
                fontWeight="bold"
                sx={{ mb: 1, color: PRIMARY_COLOR }}
              >
                Upload certificates if you have
              </Typography>
              <Box
                component="label"
                sx={{
                  border: "2px dashed #ccc",
                  borderRadius: 3,
                  p: 3,
                  textAlign: "center",
                  bgcolor: selectedFile ? "rgba(26, 61, 53, 0.05)" : "#fafafa",
                  display: "block",
                  cursor: "pointer",
                  "&:hover": { borderColor: PRIMARY_COLOR },
                }}
              >
                <input
                  type="file"
                  hidden
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                />
                <CloudUpload
                  sx={{ fontSize: 40, color: PRIMARY_COLOR, mb: 1, opacity: 0.7 }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedFile ? selectedFile.name : "Click to select certificate"}
                </Typography>
              </Box>
            </Box>

            <Divider />

            <Stack direction="row" spacing={2}>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleClose}
                sx={{
                  py: 1.2,
                  borderRadius: 2,
                  color: PRIMARY_COLOR,
                  borderColor: PRIMARY_COLOR,
                  fontWeight: "bold",
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                fullWidth
                onClick={handleSave}
                disabled={!skillName}
                sx={{
                  py: 1.2,
                  borderRadius: 2,
                  bgcolor: PRIMARY_COLOR,
                  fontWeight: "bold",
                }}
              >
                Save Achievement
              </Button>
            </Stack>
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}