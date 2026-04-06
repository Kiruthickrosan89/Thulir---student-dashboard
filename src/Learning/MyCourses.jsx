import React, { useState, useEffect } from "react";
import {
  Box, Grid, Typography, TextField, MenuItem, Dialog, DialogContent,
  DialogActions, IconButton, Button, Stack, InputAdornment,
} from "@mui/material";
import {
  Search, Close, Handyman, Groups, WorkspacePremium, Public, Verified,
} from "@mui/icons-material";
import CourseCard from "../components/CourseCard";
import { PRIMARY_COLOR } from "../constants/theme";

export default function MyCourses({ setOpen }) {
  const [activeTab, setActiveTab] = useState("available");
  const [applied, setApplied] = useState([]);
  const [openApply, setOpenApply] = useState(false);
  const [openDetails, setOpenDetails] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [dbAppliedCourses, setDbAppliedCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    mobileNumber: "",
    dob: "",
    address: "",
    skillLevel: "Beginner",
    reason: "Career Growth",
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!formData.email || !formData.email.includes("@")) return;
      try {
        const response = await fetch(`http://localhost:8000/user/${formData.email}`);
        if (response.ok) {
          const profileData = await response.json();
          setFormData((prev) => ({
            ...prev,
            fullName: profileData.fullName || prev.fullName,
            mobileNumber: profileData.mobileNumber || prev.mobileNumber,
            dob: profileData.dob || prev.dob,
            address: profileData.address || prev.address,
            skillLevel: profileData.skillLevel || prev.skillLevel,
          }));
        }
      } catch (error) {
        console.error("Profile fetch error:", error);
      }
    };
    const timeoutId = setTimeout(fetchUserProfile, 500);
    return () => clearTimeout(timeoutId);
  }, [formData.email]);

  useEffect(() => {
    const fetchMyApplications = async () => {
      if (!formData.email) return;
      try {
        const response = await fetch(
          `http://localhost:8000/api/courses/user-apps/${formData.email}`
        );
        if (response.ok) {
          const data = await response.json();
          const appliedTitles = data.map((app) => app.courseTitle);
          setApplied(appliedTitles);
        }
      } catch (error) {
        console.error("Failed to load user applications:", error);
      }
    };
    fetchMyApplications();
  }, [formData.email]);

  const availableCourses = [
    {
      title: "Cloud Architecture and Infrastructure Design - AWS Professional Path",
      org: "Amazon Web Services",
      isPaid: true,
    },
    {
      title: "Advanced Generative AI Systems and Large Language Model Optimization",
      org: "OpenAI Academy",
      isPaid: true,
    },
    {
      title: "Cybersecurity Operations: End-to-End Enterprise Protection Strategies",
      org: "Cisco Networking Academy",
      isPaid: false,
    },
    {
      title: "Advanced Java Programming & Spring Boot",
      org: "Cisco Networking Academy",
      isPaid: false,
    },
    {
      title: "Data Structures and Algorithms in C++",
      org: "Cisco Networking Academy",
      isPaid: true,
    },
    {
      title: "Machine Learning Specialization - Neural Networks & AI",
      org: "Amazon Web Services",
      isPaid: false,
    },
  ];

  const completedCourses = [];

  const currentData = (() => {
    if (activeTab === "available") return availableCourses;
    if (activeTab === "completed") return completedCourses;
    if (activeTab === "applied") {
      return availableCourses.filter((course) => applied.includes(course.title));
    }
    return [];
  })();

  const filteredData = currentData.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === "all" ||
      (filterType === "paid" && course.isPaid) ||
      (filterType === "free" && !course.isPaid);
    return matchesSearch && matchesFilter;
  });

  const checkExistingRegistrations = async (email) => {
    if (!email || !email.includes("@")) return;
    try {
      const response = await fetch(
        `http://localhost:8000/api/courses/user-apps/${email}`
      );
      if (response.ok) {
        const data = await response.json();
        const titles = data.map((app) => app.courseTitle);
        setDbAppliedCourses(titles);
      }
    } catch (error) {
      console.error("Failed to load user applications:", error);
    }
  };

  const handleEmailCheck = (e) => {
    const email = e.target.value;
    setFormData({ ...formData, email });
    if (email.includes("@")) {
      checkExistingRegistrations(email);
    }
  };

  const handleApplyClick = (course) => {
    setSelectedCourse(course);
    setOpenApply(true);
  };

  const handleViewDetails = (course) => {
    setSelectedCourse(course);
    setOpenDetails(true);
  };

  const handleSubmitApplication = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          courseTitle: selectedCourse?.title,
          organization: selectedCourse?.org,
        }),
      });

      if (response.ok) {
        alert("Application Submitted!");
        const updatedList = [...applied, selectedCourse.title];
        setApplied(updatedList);
        localStorage.setItem("appliedCourses", JSON.stringify(updatedList));
        setOpenApply(false);
        if (typeof setOpen === "function") {
          setOpen((prev) => ({ ...prev, learning: false }));
        }
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const handleEmailKeyPress = async (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const email = formData?.email?.trim() || "";
      if (!email) return;
      try {
        const response = await fetch(`http://localhost:8000/user/${email}`);
        if (response.ok) {
          const data = await response.json();
          setFormData((prev) => ({
            ...prev,
            fullName: `${data.firstName || ""} ${data.lastName || ""}`.trim(),
            mobileNumber: data.mobile || data.mobileNumber || "",
            dob: data.dob || "",
            address: data.address || "",
          }));
        }
      } catch (error) {
        console.error("Autofill error:", error);
      }
    }
  };

  const tabs = [
    { key: "available", label: "Available Courses", count: availableCourses.length },
    { key: "applied", label: "Applied Courses", count: applied.length },
    { key: "completed", label: "Completed Courses", count: completedCourses.length },
  ];

  const isFormValid =
    (formData?.email?.trim() || "") !== "" &&
    (formData?.fullName?.trim() || "") !== "" &&
    (formData?.mobileNumber?.trim() || "") !== "" &&
    (formData?.dob?.trim() || "") !== "" &&
    (formData?.address?.trim() || "") !== "" &&
    (formData?.skillLevel || "") !== "" &&
    (formData?.reason || "") !== "";

  return (
    <Box sx={{ p: 4 }}>
      {/* Tabs */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            gap: 6,
            borderBottom: "2px solid #e0e0e0",
            width: "90%",
            justifyContent: "center",
          }}
        >
          {tabs.map((tab) => (
            <Box
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              sx={{
                cursor: "pointer",
                pb: 2.5,
                px: 2,
                fontSize: "1.3rem",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                color: activeTab === tab.key ? PRIMARY_COLOR : "text.secondary",
                borderBottom:
                  activeTab === tab.key
                    ? `5px solid ${PRIMARY_COLOR}`
                    : "5px solid transparent",
                transition: "0.25s ease",
              }}
            >
              {tab.label}
              <Box
                sx={{
                  bgcolor: activeTab === tab.key ? PRIMARY_COLOR : "#f0f0f0",
                  color: activeTab === tab.key ? "white" : "text.secondary",
                  px: 1.2,
                  py: 0.2,
                  borderRadius: "12px",
                  fontSize: "0.9rem",
                }}
              >
                {tab.count}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Search & Filter */}
      {activeTab !== "completed" && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: 2,
            mb: 5,
            px: 2,
          }}
        >
          <TextField
            placeholder="Search Courses..."
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ fontSize: 20, color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
            sx={{
              width: 300,
              "& .MuiOutlinedInput-root": {
                borderRadius: 8,
                height: 40,
                backgroundColor: "white",
              },
            }}
          />
          <TextField
            select
            size="small"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            sx={{
              width: 160,
              "& .MuiOutlinedInput-root": {
                borderRadius: 8,
                height: 40,
                backgroundColor: "white",
              },
            }}
          >
            <MenuItem value="all">All Courses</MenuItem>
            <MenuItem value="paid">Paid</MenuItem>
            <MenuItem value="free">Non-Paid</MenuItem>
          </TextField>
        </Box>
      )}

      {/* Course Cards */}
      <Grid
        container
        spacing={3}
        justifyContent="center"
        sx={{ maxWidth: "1200px", mx: "auto" }}
      >
        {filteredData.length > 0 ? (
          filteredData.map((course, i) => (
            <Grid
              item
              key={i}
              xs={12}
              sm={6}
              md={4}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <CourseCard
                name={course.title}
                instructor={course.org}
                isPaid={course.isPaid}
                price={course.price}
                showViewDetails={activeTab === "available"}
                onViewDetails={() => handleViewDetails(course)}
                actionText={
                  activeTab === "applied"
                    ? "View Status"
                    : activeTab === "completed"
                    ? "Download Certificate"
                    : applied.includes(course.title)
                    ? "Applied"
                    : "Register Now"
                }
                onAction={() => {
                  if (activeTab === "available") handleApplyClick(course);
                  if (activeTab === "applied") {
                    alert(`Application for ${course.title} is currently under review.`);
                  }
                }}
                disabled={activeTab === "available" && applied.includes(course.title)}
              />
            </Grid>
          ))
        ) : (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 4 }} />
        )}
      </Grid>

      {/* Course Details Dialog */}
      <Dialog
        open={openDetails}
        onClose={() => setOpenDetails(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, overflow: "hidden" } }}
      >
        <Box
          sx={{
            bgcolor: PRIMARY_COLOR,
            p: 2.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "white",
          }}
        >
          <Typography variant="h6" fontWeight="800">
            Course Information
          </Typography>
          <IconButton onClick={() => setOpenDetails(false)} sx={{ color: "white" }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 4 }}>
          <Typography variant="overline" color="text.secondary" sx={{ fontWeight: "bold" }}>
            Official Course Path
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 900, mb: 2, color: PRIMARY_COLOR }}>
            {selectedCourse?.title}
          </Typography>

          <Grid container spacing={5} sx={{ mb: 4 }}>
            {[
              { label: "Organization", value: selectedCourse?.org },
              { label: "Duration", value: "40-60 Hours" },
              { label: "Level", value: "Professional" },
              { label: "Certification", value: "Included" },
            ].map((info) => (
              <Grid item xs={6} md={3} key={info.label}>
                <Typography variant="caption" color="text.secondary">
                  {info.label}
                </Typography>
                <Typography variant="body1" fontWeight="700">
                  {info.value}
                </Typography>
              </Grid>
            ))}
          </Grid>

          <Typography variant="h6" fontWeight="800" gutterBottom>
            Description
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            This comprehensive program is designed in collaboration with {selectedCourse?.org} to
            provide industry-standard skills. Students will engage in hands-on labs, real-world
            projects, and theoretical deep-dives to ensure mastery of the subject matter.
          </Typography>

          <Typography variant="h6" fontWeight="800" gutterBottom>
            Key Learning Outcomes
          </Typography>
          <Box component="ul" sx={{ pl: 2, color: "text.secondary" }}>
            <li>Mastery of core industry frameworks and tools.</li>
            <li>Ability to design and deploy scalable enterprise solutions.</li>
            <li>Preparation for official {selectedCourse?.org} certification exams.</li>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: "1px solid #f0f0f0" }}>
          <Button
            variant="contained"
            onClick={() => {
              setOpenDetails(false);
              setOpenApply(true);
            }}
            sx={{
              height: 42,
              px: 4,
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
            Go to Registration
          </Button>
        </DialogActions>
      </Dialog>

      {/* Apply Dialog */}
      <Dialog
        open={openApply}
        onClose={() => setOpenApply(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, overflow: "hidden", boxShadow: "0 24px 48px rgba(0,0,0,0.15)" },
        }}
      >
        <Box
          sx={{
            bgcolor: PRIMARY_COLOR,
            p: 2.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "white",
          }}
        >
          <Typography variant="h6" fontWeight="800">
            Course Registration
          </Typography>
          <IconButton onClick={() => setOpenApply(false)} sx={{ color: "white" }}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 0, bgcolor: "white" }}>
          <Grid container sx={{ display: "flex", flexDirection: "row", flexWrap: "nowrap" }}>
            {/* Left Panel */}
            <Grid
              item
              xs={6}
              size={6}
              sx={{
                p: 5,
                display: "flex",
                flexDirection: "column",
                borderRight: "1px solid #f0f0f0",
              }}
            >
              <Box sx={{ minHeight: "5.2rem", mb: 1 }}>
                <Typography
                  variant="h5"
                  fontWeight="900"
                  color={PRIMARY_COLOR}
                  sx={{
                    lineHeight: 1.15,
                    fontSize: "1.4rem",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {selectedCourse?.title}
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 4, fontWeight: 500 }}>
                Organized by {selectedCourse?.org || "Institutional Partner"}
              </Typography>

              <Box sx={{ mt: 2 }}>
                <Typography
                  variant="overline"
                  fontWeight="800"
                  sx={{ mb: 2.5, color: "#aaa", display: "block" }}
                >
                  Benefits
                </Typography>
                <Stack spacing={2.5}>
                  {[
                    { text: "Hands-on Experience", icon: <Handyman /> },
                    { text: "Industry Expert Mentors", icon: <Groups /> },
                    { text: "E-Certificate on Completion", icon: <WorkspacePremium /> },
                    { text: "Networking Opportunities", icon: <Public /> },
                  ].map((item, index) => (
                    <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 36,
                          height: 36,
                          borderRadius: "10px",
                          bgcolor: "#f0f7f4",
                          color: PRIMARY_COLOR,
                        }}
                      >
                        {React.cloneElement(item.icon, { sx: { fontSize: 20 } })}
                      </Box>
                      <Typography variant="body2" fontWeight="700" sx={{ color: "#444" }}>
                        {item.text}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>

            {/* Right Panel - Form */}
            <Grid item xs={6} size={6} sx={{ p: 5 }}>
              <Typography variant="subtitle1" fontWeight="800" sx={{ mb: 3, color: "#222" }}>
                Complete Your Application
              </Typography>

              <Stack spacing={2}>
                {[
                  { id: "email", label: "Email Address" },
                  { id: "fullName", label: "Full Name" },
                  { id: "mobileNumber", label: "Mobile Number", startAdornment: "🇮🇳" },
                  { id: "dob", label: "Date of Birth", placeholder: "DD/MM/YYYY" },
                  { id: "address", label: "Full Address" },
                  {
                    id: "skillLevel",
                    label: "Skill Level",
                    select: true,
                    options: ["Beginner", "Intermediate", "Advanced"],
                  },
                  {
                    id: "reason",
                    label: "Reason for Joining",
                    select: true,
                    options: ["Career Growth", "Skill Enhancement", "Networking", "Certification"],
                  },
                ].map((f) => (
                  <TextField
                    key={f.id}
                    select={f.select || false}
                    fullWidth
                    size="small"
                    variant="outlined"
                    label={f.label}
                    placeholder={f.placeholder}
                    value={formData[f.id]}
                    onChange={
                      f.id === "email"
                        ? handleEmailCheck
                        : (e) => setFormData({ ...formData, [f.id]: e.target.value })
                    }
                    onKeyDown={f.id === "email" ? handleEmailKeyPress : null}
                    helperText={
                      f.id === "email"
                        ? dbAppliedCourses.includes(selectedCourse?.title)
                          ? "⚠️ You have already registered for this course!"
                          : "Press Enter to autofill your profile"
                        : ""
                    }
                    error={f.id === "email" && dbAppliedCourses.includes(selectedCourse?.title)}
                    InputLabelProps={{
                      sx: { fontWeight: 600, fontSize: "0.85rem" },
                      shrink: f.id === "dob" || f.select ? true : undefined,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                      "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                        borderColor:
                          f.id === "email" && dbAppliedCourses.includes(selectedCourse?.title)
                            ? "red"
                            : PRIMARY_COLOR,
                        borderWidth: "2px",
                      },
                    }}
                    InputProps={
                      f.startAdornment
                        ? {
                            startAdornment: (
                              <InputAdornment position="start" sx={{ mr: 1 }}>
                                {f.startAdornment}
                              </InputAdornment>
                            ),
                          }
                        : {}
                    }
                  >
                    {f.select &&
                      f.options.map((option) => (
                        <MenuItem key={option} value={option} sx={{ fontSize: "0.9rem" }}>
                          {option}
                        </MenuItem>
                      ))}
                  </TextField>
                ))}

                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleSubmitApplication}
                  disabled={
                    !isFormValid || dbAppliedCourses.includes(selectedCourse?.title)
                  }
                  sx={{
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: "900",
                    borderRadius: 2,
                    mt: 1,
                    textTransform: "none",
                    bgcolor:
                      isFormValid && !dbAppliedCourses.includes(selectedCourse?.title)
                        ? PRIMARY_COLOR
                        : "#f5f5f5",
                    color:
                      isFormValid && !dbAppliedCourses.includes(selectedCourse?.title)
                        ? "white"
                        : "#999",
                    transition: "0.3s ease",
                    "&:hover": {
                      bgcolor:
                        isFormValid && !dbAppliedCourses.includes(selectedCourse?.title)
                          ? "#122b25"
                          : "#f5f5f5",
                    },
                  }}
                >
                  {dbAppliedCourses.includes(selectedCourse?.title)
                    ? "ALREADY REGISTERED"
                    : "REGISTER NOW"}
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>
    </Box>
  );
}