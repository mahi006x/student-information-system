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
  Chip,
  TextField,
  InputAdornment,
  Avatar,
  Box,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

const placementData = [
  {
    id: "STU001",
    name: "Rahul Sharma",
    company: "TCS",
    package: "4.5 LPA",
    status: "Placed",
  },
  {
    id: "STU002",
    name: "Priya Reddy",
    company: "Infosys",
    package: "5 LPA",
    status: "Placed",
  },
  {
    id: "STU003",
    name: "Arjun Kumar",
    company: "-",
    package: "-",
    status: "Interview",
  },
  {
    id: "STU004",
    name: "Sneha Patel",
    company: "-",
    package: "-",
    status: "Eligible",
  },
  {
    id: "STU005",
    name: "Vikram Singh",
    company: "Accenture",
    package: "6.5 LPA",
    status: "Placed",
  },
];

export default function Placements() {
  const [search, setSearch] = useState("");

  const filteredData = placementData.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.company.toLowerCase().includes(search.toLowerCase())
  );

  const getChipColor = (status) => {
    switch (status) {
      case "Placed":
        return "success";
      case "Interview":
        return "warning";
      case "Eligible":
        return "primary";
      default:
        return "default";
    }
  };

  return (
    <MainLayout>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Placement Management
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
                Placed
              </Typography>

              <Typography
                variant="h4"
                color="success.main"
                fontWeight="bold"
              >
                285
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Placement Rate
              </Typography>

              <Typography
                variant="h4"
                color="primary.main"
                fontWeight="bold"
              >
                68%
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">
                Highest Package
              </Typography>

              <Typography
                variant="h4"
                color="secondary.main"
                fontWeight="bold"
              >
                18 LPA
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search */}

      <TextField
        fullWidth
        label="Search Student or Company"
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

      {/* Table */}

      <Paper elevation={3}>
        <TableContainer>
          <Table>

            <TableHead sx={{ bgcolor: "#1976d2" }}>
              <TableRow>

                <TableCell sx={{ color: "white" }}>
                  Student
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Company
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Package
                </TableCell>

                <TableCell sx={{ color: "white" }}>
                  Status
                </TableCell>

              </TableRow>
            </TableHead>

            <TableBody>

              {filteredData.map((student) => (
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

                  <TableCell>{student.company}</TableCell>

                  <TableCell>{student.package}</TableCell>

                  <TableCell>
                    <Chip
                      label={student.status}
                      color={getChipColor(student.status)}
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