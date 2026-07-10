import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/studentModel.js";

// Load environment variables
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/student_dashboard";

const initialStudents = [
  {
    studentId: "CSE001",
    name: "Rahul Sharma",
    department: "CSE",
    year: "4th",
    cgpa: 9.2,
    attendance: 95,
    status: "Active",
  },
  {
    studentId: "CSE002",
    name: "Priya Reddy",
    department: "CSE",
    year: "4th",
    cgpa: 8.8,
    attendance: 91,
    status: "Active",
  },
  {
    studentId: "CSE003",
    name: "Arjun Kumar",
    department: "ECE",
    year: "3rd",
    cgpa: 8.1,
    attendance: 82,
    status: "Active",
  },
  {
    studentId: "CSE004",
    name: "Sneha Patel",
    department: "EEE",
    year: "2nd",
    cgpa: 7.4,
    attendance: 76,
    status: "Inactive",
  },
  {
    studentId: "CSE005",
    name: "Vikram Singh",
    department: "ME",
    year: "1st",
    cgpa: 8.6,
    attendance: 89,
    status: "Active",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Delete existing records
    await Student.deleteMany({});
    console.log("Cleared existing student records.");

    // Insert mock students
    await Student.insertMany(initialStudents);
    console.log("Inserted mock student records successfully!");

    mongoose.connection.close();
    console.log("Seeding completed. MongoDB connection closed.");
    process.exit(0);
  } catch (error) {
    console.error("Database seeding failed:", error.message);
    process.exit(1);
  }
}

seedDatabase();
