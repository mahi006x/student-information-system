import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Paper,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  CircularProgress,
  Alert,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import GroupsIcon from "@mui/icons-material/Groups";
import WorkIcon from "@mui/icons-material/Work";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { getStudents } from "../services/api";

const colors = ["#22C55E", "#EF4444"];

const placementData = [
  { company: "TCS", students: 65 },
  { company: "Infosys", students: 54 },
  { company: "Accenture", students: 43 },
  { company: "Capgemini", students: 32 },
  { company: "Wipro", students: 28 },
];

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Compute metrics from backend student data
  const totalStudents = students.length;
  const avgCgpa =
    totalStudents > 0
      ? (students.reduce((sum, s) => sum + s.cgpa, 0) / totalStudents).toFixed(2)
      : "0.00";

  // Derive "present today" and "absent" metrics
  const presentToday = Math.round(students.reduce((sum, s) => sum + s.attendance / 100, 0));
  const absent = Math.max(0, totalStudents - presentToday);

  const attendanceChartData = [
    { name: "Present", value: presentToday },
    { name: "Absent", value: absent },
  ];

  // Helper to get average attendance for a department
  const getDeptAttendance = (deptName) => {
    const deptStudents = students.filter(
      (s) => s.department.toLowerCase() === deptName.toLowerCase()
    );
    if (deptStudents.length === 0) return 0;
    const sum = deptStudents.reduce((acc, s) => acc + s.attendance, 0);
    return Math.round(sum / deptStudents.length);
  };

  // Helper to count unique departments
  const departments = [...new Set(students.map((s) => s.department.toUpperCase()))];

  return (
    <MainLayout>
      <Typography variant="h3" fontWeight={700} sx={{ mb: 5 }}>
        Dashboard
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      )}

      {/* ===================== DASHBOARD CARDS ===================== */}
      <Grid container spacing={4} sx={{ mb: 5 }}>
        {/* Students */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography color="text.secondary">Total Students</Typography>
                  <Typography variant="h4" fontWeight={700} mt={1}>
                    {loading ? <CircularProgress size={24} /> : totalStudents}
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    bgcolor: "#2563EB",
                    width: 56,
                    height: 56,
                  }}
                >
                  <SchoolIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Faculty */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography color="text.secondary">Faculty</Typography>
                  <Typography variant="h4" fontWeight={700} mt={1}>
                    38
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    bgcolor: "#9333EA",
                    width: 56,
                    height: 56,
                  }}
                >
                  <GroupsIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Placements */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography color="text.secondary">Placements</Typography>
                  <Typography variant="h4" fontWeight={700} mt={1}>
                    285
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    bgcolor: "#22C55E",
                    width: 56,
                    height: 56,
                  }}
                >
                  <WorkIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* CGPA */}
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography color="text.secondary">Average CGPA</Typography>
                  <Typography variant="h4" fontWeight={700} mt={1}>
                    {loading ? <CircularProgress size={24} /> : avgCgpa}
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    bgcolor: "#F59E0B",
                    width: 56,
                    height: 56,
                  }}
                >
                  <TrendingUpIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ===================== CHARTS ===================== */}
      <Grid container spacing={4} sx={{ mb: 5 }}>
        {/* Attendance Overview Chart */}
        <Grid item xs={12} lg={6}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={3}>
              Attendance Overview
            </Typography>

            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" height={320}>
                <CircularProgress />
              </Box>
            ) : totalStudents === 0 ? (
              <Box display="flex" justifyContent="center" alignItems="center" height={320}>
                <Typography color="text.secondary">No attendance details available.</Typography>
              </Box>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={attendanceChartData}
                    dataKey="value"
                    outerRadius={110}
                    label
                  >
                    {attendanceChartData.map((_, index) => (
                      <Cell key={index} fill={colors[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Paper>
        </Grid>

        {/* Placement Statistics Chart */}
        <Grid item xs={12} lg={6}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={3}>
              Placement Statistics
            </Typography>

            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={placementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="company" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" radius={[8, 8, 0, 0]} fill="#2563EB" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* ===================== BOTTOM SECTION ===================== */}
      <Grid container spacing={4} sx={{ mb: 5 }}>
        {/* Department Attendance */}
        <Grid item xs={12} lg={6}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={4}>
              Department Attendance
            </Typography>

            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
                <CircularProgress />
              </Box>
            ) : totalStudents === 0 ? (
              <Typography color="text.secondary">No department details found.</Typography>
            ) : (
              // Define departments to render (CSE, ECE, EEE, ME, etc.)
              ["CSE", "ECE", "EEE", "ME"].map((dept) => {
                const percentage = getDeptAttendance(dept);
                return (
                  <Box mb={3} key={dept}>
                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <Typography>{dept}</Typography>
                      <Typography fontWeight={600}>{percentage}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={percentage}
                      sx={{ height: 10, borderRadius: 5 }}
                    />
                  </Box>
                );
              })
            )}
          </Paper>
        </Grid>

        {/* Recent Activities */}
        <Grid item xs={12} lg={6}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              height: "100%",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={3}>
              Recent Activities
            </Typography>

            <List>
              <ListItem sx={{ mb: 2 }}>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "#2563EB" }}>A</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary="Attendance Updated"
                  secondary="Faculty uploaded today's attendance."
                />
              </ListItem>

              <ListItem sx={{ mb: 2 }}>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "#22C55E" }}>R</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary="Semester Results Published"
                  secondary="Students can now view Semester 6 results."
                />
              </ListItem>

              <ListItem sx={{ mb: 2 }}>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "#F59E0B" }}>P</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary="Placement Drive"
                  secondary="Infosys campus recruitment starts Monday."
                />
              </ListItem>

              <ListItem>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "#EF4444" }}>N</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary="College Notice"
                  secondary="Holiday declared for Friday."
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>
    </MainLayout>
  );
}
