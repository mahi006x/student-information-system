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

const attendanceData = [
  { name: "Present", value: 398 },
  { name: "Absent", value: 22 },
];

const placementData = [
  { company: "TCS", students: 65 },
  { company: "Infosys", students: 54 },
  { company: "Accenture", students: 43 },
  { company: "Capgemini", students: 32 },
  { company: "Wipro", students: 28 },
];

const colors = ["#22C55E", "#EF4444"];

export default function Dashboard() {
  return (
    <MainLayout>
      <Typography variant="h3" fontWeight={700} sx={{ mb: 5 }}>
        Dashboard
      </Typography>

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
                    420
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
                    8.45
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

            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie data={attendanceData} dataKey="value" outerRadius={110} label>
                  {attendanceData.map((_, index) => (
                    <Cell key={index} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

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

            <Box mb={3}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>CSE</Typography>
                <Typography fontWeight={600}>95%</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={95}
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>

            <Box mb={3}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>ECE</Typography>
                <Typography fontWeight={600}>91%</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={91}
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>

            <Box mb={3}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>EEE</Typography>
                <Typography fontWeight={600}>88%</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={88}
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>

            <Box>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Mechanical</Typography>
                <Typography fontWeight={600}>84%</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={84}
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Box>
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

