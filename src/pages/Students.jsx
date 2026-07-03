import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

import {
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  TextField,
  Button,
  Chip,
  Avatar,
  Box,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

const studentData = [
  {
    id: "CSE001",
    name: "Rahul Sharma",
    department: "CSE",
    year: "4th",
    cgpa: 9.2,
    attendance: 95,
    status: "Active",
  },
  {
    id: "CSE002",
    name: "Priya Reddy",
    department: "CSE",
    year: "4th",
    cgpa: 8.8,
    attendance: 91,
    status: "Active",
  },
  {
    id: "CSE003",
    name: "Arjun Kumar",
    department: "ECE",
    year: "3rd",
    cgpa: 8.1,
    attendance: 82,
    status: "Active",
  },
  {
    id: "CSE004",
    name: "Sneha Patel",
    department: "EEE",
    year: "2nd",
    cgpa: 7.4,
    attendance: 76,
    status: "Inactive",
  },
  {
    id: "CSE005",
    name: "Vikram Singh",
    department: "ME",
    year: "1st",
    cgpa: 8.6,
    attendance: 89,
    status: "Active",
  },
];

export default function Students() {
  const [search, setSearch] = useState("");

  const filteredStudents = studentData.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase()) ||
      student.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Student Management
      </Typography>

      {/* Dashboard Cards */}

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={3}>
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

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Departments
              </Typography>

              <Typography
                variant="h4"
                color="primary.main"
                fontWeight="bold"
              >
                5
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Average CGPA
              </Typography>

              <Typography
                variant="h4"
                color="success.main"
                fontWeight="bold"
              >
                8.45
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Placement Eligible
              </Typography>

              <Typography
                variant="h4"
                color="secondary.main"
                fontWeight="bold"
              >
                312
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search & Add */}

      <Box
        display="flex"
        justifyContent="space-between"
        mb={3}
        gap={2}
        flexWrap="wrap"
      >
        <TextField
          label="Search Student"
          sx={{ minWidth: 350 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          size="large"
        >
          Add Student
        </Button>
      </Box>

      {/* Student Table */}

      <Paper elevation={3}>
        <TableContainer>
          <Table>

            <TableHead sx={{ bgcolor: "#1976d2" }}>
              <TableRow>

                <TableCell sx={{ color: "white" }}>
                  Student
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Department
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Year
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  CGPA
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Attendance
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Status
                </TableCell>

              </TableRow>
            </TableHead>

            <TableBody>

              {filteredStudents.map((student) => (

                <TableRow hover key={student.id}>

                  <TableCell>

                    <Box display="flex" alignItems="center">

                      <Avatar sx={{ mr: 2 }}>
                        {student.name.charAt(0)}
                      </Avatar>

                      <Box>

                        <Typography fontWeight="bold">
                          {student.name}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {student.id}
                        </Typography>

                      </Box>

                    </Box>

                  </TableCell>

                  <TableCell>
                    {student.department}
                  </TableCell>

                  <TableCell>
                    {student.year}
                  </TableCell>

                  <TableCell>
                    {student.cgpa}
                  </TableCell>

                  <TableCell>
                    {student.attendance}%
                  </TableCell>

                  <TableCell>

                    <Chip
                      label={student.status}
                      color={
                        student.status === "Active"
                          ? "success"
                          : "error"
                      }
                    />

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>
        </TableContainer>
      </Paper>
    </MainLayout>
  );
}