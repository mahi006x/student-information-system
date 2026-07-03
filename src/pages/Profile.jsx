import MainLayout from "../layouts/MainLayout";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
  Button,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";
import BadgeIcon from "@mui/icons-material/Badge";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import DownloadIcon from "@mui/icons-material/Download";

export default function Profile() {
  const student = {
    name: "Bindu Mahendra Narahari Nadipineni",
    rollNo: "23Q91A0501",
    department: "Computer Science & Engineering",
    year: "Final Year",
    section: "A",
    cgpa: "8.55",
    email: "bindumahendra9966@gmail.com",
    phone: "+91 9876543210",
    address: "Ongole, Andhra Pradesh",

    skills: [
      "Java",
      "Spring Boot",
      "React",
      "JavaScript",
      "MySQL",
      "MongoDB",
    ],

    certifications: [
      "NPTEL Java Programming",
      "IBM AI Fundamentals",
      "NxtWave Generative AI",
    ],

    projects: [
      "Student Information System",
      "Zen Diary",
      "Crowdsourced Privacy Analyzer",
    ],
  };

  return (
    <MainLayout>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Student Profile
      </Typography>

      <Grid container spacing={3}>

        {/* Left */}

        <Grid item xs={12} md={4}>

          <Card elevation={4}>
            <CardContent>

              <Box textAlign="center">

                <Avatar
                  sx={{
                    width: 120,
                    height: 120,
                    margin: "auto",
                    bgcolor: "primary.main",
                    fontSize: 45,
                  }}
                >
                  BM
                </Avatar>

                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mt={2}
                >
                  {student.name}
                </Typography>

                <Typography color="text.secondary">
                  {student.department}
                </Typography>

                <Chip
                  label={`CGPA : ${student.cgpa}`}
                  color="success"
                  sx={{ mt: 2 }}
                />

                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  sx={{ mt: 3 }}
                  fullWidth
                >
                  Download Resume
                </Button>

              </Box>

            </CardContent>
          </Card>

        </Grid>

        {/* Right */}

        <Grid item xs={12} md={8}>

          {/* Personal Details */}

          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>

            <Typography variant="h6" gutterBottom>
              Personal Information
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <List>

              <ListItem>
                <BadgeIcon sx={{ mr: 2 }} />
                <ListItemText
                  primary="Roll Number"
                  secondary={student.rollNo}
                />
              </ListItem>

              <ListItem>
                <SchoolIcon sx={{ mr: 2 }} />
                <ListItemText
                  primary="Year"
                  secondary={student.year}
                />
              </ListItem>

              <ListItem>
                <SchoolIcon sx={{ mr: 2 }} />
                <ListItemText
                  primary="Section"
                  secondary={student.section}
                />
              </ListItem>

              <ListItem>
                <EmailIcon sx={{ mr: 2 }} />
                <ListItemText
                  primary="Email"
                  secondary={student.email}
                />
              </ListItem>

              <ListItem>
                <PhoneIcon sx={{ mr: 2 }} />
                <ListItemText
                  primary="Phone"
                  secondary={student.phone}
                />
              </ListItem>

              <ListItem>
                <HomeIcon sx={{ mr: 2 }} />
                <ListItemText
                  primary="Address"
                  secondary={student.address}
                />
              </ListItem>

            </List>

          </Paper>

          {/* Skills */}

          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>

            <Typography variant="h6">
              Skills
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" gap={1} flexWrap="wrap">

              {student.skills.map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  color="primary"
                />
              ))}

            </Box>

          </Paper>

          {/* Projects */}

          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>

            <Typography variant="h6">
              Projects
            </Typography>

            <Divider sx={{ my: 2 }} />

            <List>

              {student.projects.map((project) => (
                <ListItem key={project}>
                  <ListItemText primary={project} />
                </ListItem>
              ))}

            </List>

          </Paper>

          {/* Certifications */}

          <Paper elevation={3} sx={{ p: 3 }}>

            <Typography variant="h6">
              Certifications
            </Typography>

            <Divider sx={{ my: 2 }} />

            <List>

              {student.certifications.map((certificate) => (
                <ListItem key={certificate}>

                  <WorkspacePremiumIcon
                    color="warning"
                    sx={{ mr: 2 }}
                  />

                  <ListItemText primary={certificate} />

                </ListItem>
              ))}

            </List>

          </Paper>

        </Grid>

      </Grid>
    </MainLayout>
  );
}