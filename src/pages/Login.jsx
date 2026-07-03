import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";

export default function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
    role: "Student",
  });

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!login.email || !login.password) {
      alert("Please enter Email and Password");
      return;
    }

    switch (login.role) {
      case "Admin":
        navigate("/dashboard");
        break;

      case "Faculty":
        navigate("/faculty");
        break;

      case "Student":
        navigate("/students");
        break;

      case "Placement Officer":
        navigate("/placements");
        break;

      case "HOD":
        navigate("/dashboard");
        break;

      default:
        navigate("/dashboard");
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Card elevation={10} sx={{ width: "100%", borderRadius: 4 }}>
        <CardContent sx={{ p: 5 }}>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            mb={3}
          >
            <Avatar
              sx={{
                bgcolor: "primary.main",
                width: 70,
                height: 70,
                mb: 2,
              }}
            >
              <SchoolIcon sx={{ fontSize: 40 }} />
            </Avatar>

            <Typography variant="h4" fontWeight="bold">
              Student Information System
            </Typography>

            <Typography color="text.secondary">
              Login to Continue
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              margin="normal"
              value={login.email}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              name="password"
              margin="normal"
              value={login.password}
              onChange={handleChange}
            />

            <FormControl fullWidth margin="normal">
              <InputLabel>Role</InputLabel>

              <Select
                label="Role"
                name="role"
                value={login.role}
                onChange={handleChange}
              >
                <MenuItem value="Admin">Admin</MenuItem>

                <MenuItem value="Student">Student</MenuItem>

                <MenuItem value="Faculty">Faculty</MenuItem>

                <MenuItem value="HOD">HOD</MenuItem>

                <MenuItem value="Placement Officer">
                  Placement Officer
                </MenuItem>

                <MenuItem value="Librarian">
                  Librarian
                </MenuItem>
              </Select>
            </FormControl>

            <Button
              fullWidth
              variant="contained"
              size="large"
              type="submit"
              sx={{
                mt: 3,
                py: 1.5,
                borderRadius: 2,
                fontWeight: "bold",
              }}
            >
              Login
            </Button>
          </Box>

          <Typography
            align="center"
            mt={3}
            color="text.secondary"
          >
            © 2026 Student Information System
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}