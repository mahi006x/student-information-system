import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  LinearProgress,
  Chip,
  Box,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";
import { getStudents } from "../services/api";

const getStatus = (value) => {
  if (value >= 90) return { label: "Excellent", color: "success" };
  if (value >= 75) return { label: "Good", color: "primary" };
  return { label: "Low", color: "error" };
};

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAttendanceData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load attendance report.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendanceData();
  }, []);

  // Compute metrics from backend student data
  const totalStudents = students.length;
  const overallAttendance =
    totalStudents > 0
      ? Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / totalStudents)
      : 0;

  // Derive "present today" by accumulating expected attendance rates of students
  const presentToday = Math.round(students.reduce((sum, s) => sum + s.attendance / 100, 0));
  const absent = Math.max(0, totalStudents - presentToday);

  return (
    <MainLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Attendance Management
        </Typography>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchAttendanceData}
          disabled={loading}
        >
          Reload
        </Button>
      </Box>

      {/* Metric Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Total Students</Typography>
              <Typography variant="h4" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : totalStudents}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Present Today</Typography>
              <Typography variant="h4" color="success.main" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : presentToday}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Absent</Typography>
              <Typography variant="h4" color="error.main" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : absent}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Overall Attendance</Typography>
              <Typography variant="h4" color="primary" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : `${overallAttendance}%`}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main UI Body */}
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
          <CircularProgress />
          <Typography variant="body1" sx={{ ml: 2 }}>
            Loading attendance records...
          </Typography>
        </Box>
      ) : error ? (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={fetchAttendanceData}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      ) : (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" mb={2}>
            Student Attendance Report
          </Typography>

          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: "#1976d2" }}>
                <TableRow>
                  <TableCell sx={{ color: "white" }}><b>Student ID</b></TableCell>
                  <TableCell sx={{ color: "white" }}><b>Name</b></TableCell>
                  <TableCell sx={{ color: "white" }}><b>Department</b></TableCell>
                  <TableCell sx={{ color: "white" }}><b>Year</b></TableCell>
                  <TableCell sx={{ color: "white" }}><b>Attendance Rate</b></TableCell>
                  <TableCell sx={{ color: "white" }}><b>Progress</b></TableCell>
                  <TableCell sx={{ color: "white" }}><b>Status Status</b></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {students.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Typography color="text.secondary" sx={{ py: 3 }}>
                        No attendance records available. Please add students first.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  students.map((student) => {
                    const status = getStatus(student.attendance);

                    return (
                      <TableRow hover key={student._id}>
                        <TableCell>{student.studentId}</TableCell>
                        <TableCell fontWeight="bold">{student.name}</TableCell>
                        <TableCell>{student.department}</TableCell>
                        <TableCell>{student.year}</TableCell>
                        <TableCell>{student.attendance}%</TableCell>
                        <TableCell width="30%">
                          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <LinearProgress
                              variant="determinate"
                              value={student.attendance}
                              color={status.color}
                              sx={{
                                width: "100%",
                                height: 10,
                                borderRadius: 5,
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip label={status.label} color={status.color} />
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </MainLayout>
  );
}