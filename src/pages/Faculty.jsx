import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

const facultyData = [
  {
    id: "FAC001",
    name: "Dr. Rajesh Kumar",
    department: "Computer Science",
    designation: "Professor",
    subject: "Data Structures",
    experience: "15 Years",
    status: "Active",
  },
  {
    id: "FAC002",
    name: "Mrs. Priya Sharma",
    department: "Computer Science",
    designation: "Assistant Professor",
    subject: "Java Programming",
    experience: "8 Years",
    status: "Active",
  },
  {
    id: "FAC003",
    name: "Mr. Arjun Reddy",
    department: "Electronics",
    designation: "Associate Professor",
    subject: "Digital Electronics",
    experience: "10 Years",
    status: "On Leave",
  },
  {
    id: "FAC004",
    name: "Mrs. Sneha Patel",
    department: "Mechanical",
    designation: "Assistant Professor",
    subject: "Thermodynamics",
    experience: "6 Years",
    status: "Active",
  },
  {
    id: "FAC005",
    name: "Dr. Ravi Verma",
    department: "Civil",
    designation: "Professor",
    subject: "Structural Engineering",
    experience: "18 Years",
    status: "Active",
  },
];

export default function Faculty() {
  const [search, setSearch] = useState("");

  const filteredFaculty = facultyData.filter((faculty) =>
    faculty.name.toLowerCase().includes(search.toLowerCase()) ||
    faculty.department.toLowerCase().includes(search.toLowerCase()) ||
    faculty.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Faculty Management
      </Typography>

      {/* Dashboard Cards */}

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Total Faculty
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                {facultyData.length}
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
                color="primary"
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
                Active Faculty
              </Typography>

              <Typography
                variant="h4"
                color="success.main"
                fontWeight="bold"
              >
                4
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                On Leave
              </Typography>

              <Typography
                variant="h4"
                color="warning.main"
                fontWeight="bold"
              >
                1
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search */}

      <TextField
        fullWidth
        label="Search Faculty"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      {/* Faculty Table */}

      <Paper elevation={3}>
        <TableContainer>
          <Table>

            <TableHead sx={{ background: "#1976d2" }}>
              <TableRow>

                <TableCell sx={{ color: "white" }}>
                  Faculty
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Department
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Designation
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Subject
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Experience
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Status
                </TableCell>

              </TableRow>
            </TableHead>

            <TableBody>

              {filteredFaculty.map((faculty) => (

                <TableRow hover key={faculty.id}>

                  <TableCell>

                    <Box display="flex" alignItems="center">

                      <Avatar sx={{ mr: 2 }}>
                        {faculty.name.charAt(0)}
                      </Avatar>

                      <Box>
                        <Typography fontWeight="bold">
                          {faculty.name}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {faculty.id}
                        </Typography>
                      </Box>

                    </Box>

                  </TableCell>

                  <TableCell>
                    {faculty.department}
                  </TableCell>

                  <TableCell>
                    {faculty.designation}
                  </TableCell>

                  <TableCell>
                    {faculty.subject}
                  </TableCell>

                  <TableCell>
                    {faculty.experience}
                  </TableCell>

                  <TableCell>

                    <Chip
                      label={faculty.status}
                      color={
                        faculty.status === "Active"
                          ? "success"
                          : "warning"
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