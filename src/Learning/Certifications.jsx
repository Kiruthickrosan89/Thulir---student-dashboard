import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, CircularProgress } from "@mui/material";
import axios from "axios";
import UnifiedCertificateCard from "../components/UnifiedCertificateCard";
import { PRIMARY_COLOR } from "../constants/theme";

export default function Certifications({ skillCertificates = [] }) {
  const [activeTab, setActiveTab] = useState("earned");
  const [earnedFromCourses, setEarnedFromCourses] = useState([]);
  const [skillFromDB, setSkillFromDB] = useState([]);
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(true);

  const normalizeEarnedCert = (cert) => ({
    _id: cert._id || cert.id || Math.random().toString(),
    title: cert.title || cert.course_name || "Untitled",
    date: cert.date || cert.completed_at || "",
    type: cert.type || "Course Certificate",
    org: cert.org || cert.organization || "Course Provider",
  });

  const normalizeSkillCert = (cert) => ({
    _id: cert._id || cert.id || Math.random().toString(),
    title: cert.title || cert.skill || cert.name || "Untitled",
    date: cert.date || cert.completedDate || cert.issued_at || "",
    type: cert.type || "Skill Certificate",
    org: cert.org || cert.provider || cert.source || "Manual Certificate Upload",
  });

  // Get email from localStorage
  useEffect(() => {
    const savedEmail = localStorage.getItem("savedUserEmail");
    if (savedEmail && savedEmail !== "undefined") {
      setUserEmail(savedEmail.trim().toLowerCase());
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch earned certificates from MongoDB
  useEffect(() => {
    if (!userEmail) return;
    const fetchEarned = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:8000/api/certificates/${userEmail}`
        );
        setEarnedFromCourses((response.data || []).map(normalizeEarnedCert));
      } catch (error) {
        console.error("Error fetching earned certificates:", error);
        setEarnedFromCourses([]);
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(fetchEarned, 300);
    return () => clearTimeout(t);
  }, [userEmail]);

  // Fetch skill certificates from DB
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/skills");
        if (response.ok) {
          const data = await response.json();
          setSkillFromDB(data.map(normalizeSkillCert));
        }
      } catch (error) {
        console.error("Error fetching skill certificates:", error);
        setSkillFromDB([]);
      }
    };
    fetchSkills();
  }, []);

  // Debug fetch with logs
  useEffect(() => {
    if (!userEmail) return;
    const fetchEarned = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:8000/api/certificates/${userEmail}`
        );
        console.log("📧 Fetching for email:", userEmail);
        console.log("📦 Raw response:", response.data);
        setEarnedFromCourses((response.data || []).map(normalizeEarnedCert));
      } catch (error) {
        console.error("❌ Fetch error:", error);
        setEarnedFromCourses([]);
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(fetchEarned, 300);
    return () => clearTimeout(t);
  }, [userEmail]);

  const normalizedSkillCerts =
    skillFromDB.length > 0
      ? skillFromDB
      : (skillCertificates || []).map(normalizeSkillCert);

  const tabs = [
    { key: "earned", label: "Earned Certificates", count: earnedFromCourses.length },
    { key: "skills", label: "Skill Certificates", count: normalizedSkillCerts.length },
  ];

  const currentDisplayData =
    activeTab === "earned" ? earnedFromCourses : normalizedSkillCerts;

  return (
    <Box sx={{ p: 4, minHeight: "80vh" }}>
      {/* Tab Header */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
        <Box
          sx={{
            display: "flex",
            gap: 6,
            borderBottom: "2px solid #e0e0e0",
            width: "100%",
            maxWidth: "900px",
            justifyContent: "center",
          }}
        >
          {tabs.map((tab) => (
            <Box
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              sx={{
                cursor: "pointer",
                pb: 2,
                px: 2,
                fontSize: "1.2rem",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                color: activeTab === tab.key ? PRIMARY_COLOR : "#9e9e9e",
                borderBottom:
                  activeTab === tab.key
                    ? `4px solid ${PRIMARY_COLOR}`
                    : "4px solid transparent",
                transition: "0.3s ease",
              }}
            >
              {tab.label}
              <Box
                sx={{
                  bgcolor: activeTab === tab.key ? PRIMARY_COLOR : "#f0f0f0",
                  color: activeTab === tab.key ? "white" : "#9e9e9e",
                  px: 1.2,
                  py: 0.2,
                  borderRadius: "10px",
                  fontSize: "0.85rem",
                }}
              >
                {tab.count}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Content */}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mt: 10,
          }}
        >
          <CircularProgress sx={{ color: PRIMARY_COLOR, mb: 2 }} />
          <Typography color="text.secondary">Loading certificates...</Typography>
        </Box>
      ) : currentDisplayData.length === 0 ? (
        <Typography
          align="center"
          sx={{ mt: 10, color: "#9e9e9e", fontSize: "1.1rem" }}
        >
          No {activeTab === "earned" ? "earned" : "skill"} certificates found.
        </Typography>
      ) : (
        <Grid
          container
          spacing={3}
          sx={{ maxWidth: "1200px", mx: "auto" }}
        >
          {currentDisplayData.map((cert, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={cert._id || index}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <UnifiedCertificateCard
                title={cert.title}
                date={cert.date}
                type={cert.type}
                org={cert.org}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}