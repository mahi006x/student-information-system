import express from "express";
import Student from "../models/studentModel.js";

const router = express.Router();

// GET all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch students", error: error.message });
  }
});

// GET a single student by id
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch student", error: error.message });
  }
});

// POST a new student
router.post("/", async (req, res) => {
  const { studentId, name, department, year, cgpa, attendance, status } = req.body;

  if (!studentId || !name || !department || !year || cgpa === undefined || attendance === undefined) {
    return res.status(400).json({ message: "Please provide all required fields" });
  }

  try {
    // Check if studentId already exists
    const existingStudent = await Student.findOne({ studentId });
    if (existingStudent) {
      return res.status(400).json({ message: `Student ID ${studentId} already exists` });
    }

    const newStudent = new Student({
      studentId,
      name,
      department,
      year,
      cgpa,
      attendance,
      status: status || "Active",
    });

    const savedStudent = await newStudent.save();
    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({ message: "Failed to create student", error: error.message });
  }
});

// PUT (update) a student by id
router.put("/:id", async (req, res) => {
  const { studentId, name, department, year, cgpa, attendance, status } = req.body;

  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // If studentId is being changed, make sure it is unique
    if (studentId && studentId !== student.studentId) {
      const existingStudent = await Student.findOne({ studentId });
      if (existingStudent) {
        return res.status(400).json({ message: `Student ID ${studentId} is already in use` });
      }
      student.studentId = studentId;
    }

    if (name) student.name = name;
    if (department) student.department = department;
    if (year) student.year = year;
    if (cgpa !== undefined) student.cgpa = cgpa;
    if (attendance !== undefined) student.attendance = attendance;
    if (status) student.status = status;

    const updatedStudent = await student.save();
    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: "Failed to update student", error: error.message });
  }
});

// DELETE a student by id
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted successfully", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete student", error: error.message });
  }
});

export default router;
