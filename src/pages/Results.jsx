import MainLayout from "../layouts/MainLayout";

import {
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
} from "@mui/material";

const results = [
  {
    id: "CSE001",
    name: "Rahul Sharma",
    semester: "Semester 6",
    sgpa: 9.10,
    cgpa: 8.95,
    grade: "A+",
    status: "Pass",
  },
  {
    id: "CSE002",
    name: "Priya Reddy",
    semester: "Semester 6",
    sgpa: 8.80,
    cgpa: 8.55,
    grade: "A",
    status: "Pass",
  },
  {
    id: "CSE003",
    name: "Arjun Kumar",
    semester: "Semester 6",
    sgpa: 7.40,
    cgpa: 7.25,
    grade: "B+",
    status: "Pass",
  },
  {
    id: "CSE004",
    name: "Sneha Patel",
    semester: "Semester 6",
    sgpa: 5.90,
    cgpa: 6.10,
    grade: "C",
    status: "Supplementary",
  },
];

export default function Results() {
  return (
    <MainLayout>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Examination Results
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography>Total Students</Typography>
              <Typography variant="h4">420</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography>Pass Percentage</Typography>
              <Typography variant="h4" color="success.main">
                94%
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography>Average CGPA</Typography>
              <Typography variant="h4">
                8.45
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography>Topper CGPA</Typography>
              <Typography
                variant="h4"
                color="primary"
              >
                9.90
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper elevation={3}>
        <TableContainer>

          <Table>

            <TableHead sx={{ bgcolor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>ID</TableCell>
                <TableCell sx={{ color: "white" }}>Student</TableCell>
                <TableCell sx={{ color: "white" }}>Semester</TableCell>
                <TableCell sx={{ color: "white" }}>SGPA</TableCell>
                <TableCell sx={{ color: "white" }}>CGPA</TableCell>
                <TableCell sx={{ color: "white" }}>Grade</TableCell>
                <TableCell sx={{ color: "white" }}>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>

              {results.map((student) => (

                <TableRow hover key={student.id}>
                  <TableCell>{student.id}</TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.semester}</TableCell>
                  <TableCell>{student.sgpa}</TableCell>
                  <TableCell>{student.cgpa}</TableCell>
                  <TableCell>{student.grade}</TableCell>

                  <TableCell>
                    <Chip
                      label={student.status}
                      color={
                        student.status === "Pass"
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