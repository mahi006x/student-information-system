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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  Snackbar,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";

import { getStudents, createStudent, updateStudent, deleteStudent } from "../services/api";

const initialFormState = {
  studentId: "",
  name: "",
  department: "",
  year: "",
  cgpa: "",
  attendance: "",
  status: "Active",
};

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  // Form Dialog State
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState("add"); // "add" or "edit"
  const [formState, setFormState] = useState(initialFormState);
  const [formError, setFormError] = useState("");

  // Delete State
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  // Snackbar Alert State
  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load students from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleOpenAdd = () => {
    setDialogMode("add");
    setFormState(initialFormState);
    setFormError("");
    setOpenDialog(true);
  };

  const handleOpenEdit = (student) => {
    setDialogMode("edit");
    setFormState({
      _id: student._id,
      studentId: student.studentId,
      name: student.name,
      department: student.department,
      year: student.year,
      cgpa: student.cgpa.toString(),
      attendance: student.attendance.toString(),
      status: student.status,
    });
    setFormError("");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    // Inputs check
    const { studentId, name, department, year, cgpa, attendance, status } = formState;
    if (!studentId.trim() || !name.trim() || !department.trim() || !year || cgpa === "" || attendance === "") {
      setFormError("All fields are required.");
      return;
    }

    const cgpaNum = parseFloat(cgpa);
    const attendanceNum = parseInt(attendance, 10);

    if (isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
      setFormError("CGPA must be a valid number between 0 and 10.");
      return;
    }

    if (isNaN(attendanceNum) || attendanceNum < 0 || attendanceNum > 100) {
      setFormError("Attendance percentage must be a whole number between 0 and 100.");
      return;
    }

    const payload = {
      studentId: studentId.trim(),
      name: name.trim(),
      department: department.trim(),
      year,
      cgpa: cgpaNum,
      attendance: attendanceNum,
      status,
    };

    try {
      if (dialogMode === "add") {
        await createStudent(payload);
        showNotification("Student registered successfully!", "success");
      } else {
        await updateStudent(formState._id, payload);
        showNotification("Student records updated successfully!", "success");
      }
      setOpenDialog(false);
      fetchStudents();
    } catch (err) {
      setFormError(err.response?.data?.message || err.message || "Failed to process request.");
    }
  };

  const handleOpenDelete = (student) => {
    setStudentToDelete(student);
    setDeleteConfirmOpen(true);
  };

  const handleCloseDelete = () => {
    setDeleteConfirmOpen(false);
    setStudentToDelete(null);
  };

  const handleDeleteConfirm = async () => {
    if (!studentToDelete) return;
    try {
      await deleteStudent(studentToDelete._id);
      showNotification("Student deleted successfully!", "success");
      handleCloseDelete();
      fetchStudents();
    } catch (err) {
      showNotification(err.response?.data?.message || err.message || "Failed to delete student.", "error");
    }
  };

  const showNotification = (message, severity = "success") => {
    setNotification({
      open: true,
      message,
      severity,
    });
  };

  const handleCloseNotification = () => {
    setNotification((prev) => ({ ...prev, open: false }));
  };

  // Live Metrics calculations
  const totalStudents = students.length;
  const departmentsCount = new Set(students.map((s) => s.department)).size;
  const avgCgpa =
    totalStudents > 0
      ? (students.reduce((sum, s) => sum + s.cgpa, 0) / totalStudents).toFixed(2)
      : "0.00";
  // Criteria: Active student and CGPA >= 7.5
  const placementEligible = students.filter((s) => s.status === "Active" && s.cgpa >= 7.5).length;

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase()) ||
      student.studentId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Student Management
        </Typography>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchStudents}
          disabled={loading}
        >
          Reload
        </Button>
      </Box>

      {/* Dashboard Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Total Students</Typography>
              <Typography variant="h4" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : totalStudents}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Departments</Typography>
              <Typography variant="h4" color="primary.main" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : departmentsCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Average CGPA</Typography>
              <Typography variant="h4" color="success.main" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : avgCgpa}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3}>
            <CardContent>
              <Typography color="text.secondary">Placement Eligible</Typography>
              <Typography variant="h4" color="secondary.main" fontWeight="bold">
                {loading ? <CircularProgress size={24} /> : placementEligible}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search & Add */}
      <Box display="flex" justifyContent="space-between" mb={3} gap={2} flexWrap="wrap">
        <TextField
          label="Search by Name, Dept, or Student ID"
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
          onClick={handleOpenAdd}
        >
          Add Student
        </Button>
      </Box>

      {/* Main UI Body */}
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
          <CircularProgress />
          <Typography variant="body1" sx={{ ml: 2 }}>
            Loading students data...
          </Typography>
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 3 }} action={
          <Button color="inherit" size="small" onClick={fetchStudents}>
            Retry
          </Button>
        }>
          {error}
        </Alert>
      ) : (
        <Paper elevation={3}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: "#1976d2" }}>
                <TableRow>
                  <TableCell sx={{ color: "white" }}>Student</TableCell>
                  <TableCell sx={{ color: "white" }}>Department</TableCell>
                  <TableCell sx={{ color: "white" }}>Year</TableCell>
                  <TableCell sx={{ color: "white" }}>CGPA</TableCell>
                  <TableCell sx={{ color: "white" }}>Attendance</TableCell>
                  <TableCell sx={{ color: "white" }}>Status</TableCell>
                  <TableCell sx={{ color: "white" }} align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredStudents.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Typography color="text.secondary" sx={{ py: 3 }}>
                        No students found matching your criteria.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredStudents.map((student) => (
                    <TableRow hover key={student._id}>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <Avatar sx={{ mr: 2, bgcolor: "#1976d2" }}>
                            {student.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography fontWeight="bold">{student.name}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {student.studentId}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>

                      <TableCell>{student.department}</TableCell>
                      <TableCell>{student.year}</TableCell>
                      <TableCell>{student.cgpa}</TableCell>
                      <TableCell>{student.attendance}%</TableCell>
                      <TableCell>
                        <Chip
                          label={student.status}
                          color={student.status === "Active" ? "success" : "error"}
                        />
                      </TableCell>

                      <TableCell align="center">
                        <IconButton
                          color="primary"
                          onClick={() => handleOpenEdit(student)}
                          title="Edit Student"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleOpenDelete(student)}
                          title="Delete Student"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Add/Edit Student Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{dialogMode === "add" ? "Register New Student" : "Update Student Profile"}</DialogTitle>
        <form onSubmit={handleFormSubmit}>
          <DialogContent dividers>
            {formError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {formError}
              </Alert>
            )}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="studentId"
                  label="Student ID"
                  fullWidth
                  required
                  value={formState.studentId}
                  onChange={handleFormChange}
                  disabled={dialogMode === "edit"} // Don't allow changing original ID identifier once registered
                  placeholder="e.g. CSE001"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="name"
                  label="Full Name"
                  fullWidth
                  required
                  value={formState.name}
                  onChange={handleFormChange}
                  placeholder="e.g. Rahul Sharma"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="department"
                  label="Department"
                  fullWidth
                  required
                  value={formState.department}
                  onChange={handleFormChange}
                  placeholder="e.g. CSE"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel id="year-label">Year</InputLabel>
                  <Select
                    labelId="year-label"
                    name="year"
                    value={formState.year}
                    onChange={handleFormChange}
                    label="Year"
                  >
                    <MenuItem value="1st">1st Year</MenuItem>
                    <MenuItem value="2nd">2nd Year</MenuItem>
                    <MenuItem value="3rd">3rd Year</MenuItem>
                    <MenuItem value="4th">4th Year</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="cgpa"
                  label="CGPA"
                  type="number"
                  inputProps={{ step: "0.01", min: "0", max: "10" }}
                  fullWidth
                  required
                  value={formState.cgpa}
                  onChange={handleFormChange}
                  placeholder="e.g. 9.20"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="attendance"
                  label="Attendance (%)"
                  type="number"
                  inputProps={{ min: "0", max: "100" }}
                  fullWidth
                  required
                  value={formState.attendance}
                  onChange={handleFormChange}
                  placeholder="e.g. 95"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="status-label">Status</InputLabel>
                  <Select
                    labelId="status-label"
                    name="status"
                    value={formState.status}
                    onChange={handleFormChange}
                    label="Status"
                  >
                    <MenuItem value="Active">Active</MenuItem>
                    <MenuItem value="Inactive">Inactive</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog} color="inherit">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary">
              {dialogMode === "add" ? "Save Student" : "Update Student"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onClose={handleCloseDelete}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent dividers>
          <Typography>
            Are you sure you want to delete student{" "}
            <b>{studentToDelete?.name} ({studentToDelete?.studentId})</b>? This action is permanent and cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDelete} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Confirm Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Alert Notifications */}
      <Snackbar
        open={notification.open}
        autoHideDuration={6000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={handleCloseNotification} severity={notification.severity} sx={{ width: "100%" }}>
          {notification.message}
        </Alert>
      </Snackbar>
    </MainLayout>
  );
}