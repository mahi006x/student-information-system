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
} from "@mui/material";

const attendanceData = [
  {
    id: "CSE001",
    name: "Rahul Sharma",
    department: "CSE",
    year: "4th",
    attendance: 96,
  },
  {
    id: "CSE002",
    name: "Priya Reddy",
    department: "CSE",
    year: "4th",
    attendance: 91,
  },
  {
    id: "CSE003",
    name: "Arjun Kumar",
    department: "ECE",
    year: "3rd",
    attendance: 82,
  },
  {
    id: "CSE004",
    name: "Sneha Patel",
    department: "EEE",
    year: "2nd",
    attendance: 73,
  },
  {
    id: "CSE005",
    name: "Vikram Singh",
    department: "ME",
    year: "1st",
    attendance: 65,
  },
];

const getStatus = (value) => {
  if (value >= 90) return { label: "Excellent", color: "success" };
  if (value >= 75) return { label: "Good", color: "primary" };
  return { label: "Low", color: "error" };
};

export default function Attendance() {
  return (
    <MainLayout>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Attendance Management
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Total Students
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                420
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Present Today
              </Typography>

              <Typography
                variant="h4"
                color="success.main"
                fontWeight="bold"
              >
                398
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Absent
              </Typography>

              <Typography
                variant="h4"
                color="error.main"
                fontWeight="bold"
              >
                22
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Overall Attendance
              </Typography>

              <Typography
                variant="h4"
                color="primary"
                fontWeight="bold"
              >
                94%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>
          Student Attendance Report
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>ID</b></TableCell>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Department</b></TableCell>
                <TableCell><b>Year</b></TableCell>
                <TableCell><b>Attendance</b></TableCell>
                <TableCell><b>Progress</b></TableCell>
                <TableCell><b>Status</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {attendanceData.map((student) => {
                const status = getStatus(student.attendance);

                return (
                  <TableRow key={student.id}>
                    <TableCell>{student.id}</TableCell>

                    <TableCell>{student.name}</TableCell>

                    <TableCell>{student.department}</TableCell>

                    <TableCell>{student.year}</TableCell>

                    <TableCell>{student.attendance}%</TableCell>

                    <TableCell width="30%">
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <LinearProgress
                          variant="determinate"
                          value={student.attendance}
                          sx={{
                            width: "100%",
                            height: 10,
                            borderRadius: 5,
                          }}
                        />
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={status.label}
                        color={status.color}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>

          </Table>
        </TableContainer>
      </Paper>
    </MainLayout>
  );
}