import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import subjectRoutes from "./Routes/subjectRoutes.js";
import authRoutes from "./Routes/authRoutes.js";
import quizRoutes from "./Routes/quizRoutes.js";
import studentRoutes from "./Routes/studentRoutes.js";
import contactRoutes from "./Routes/contactRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();

// 1. DYNAMIC CORS MIDDLEWARE (Allows both local testing and live production)
const allowedOrigins = [
  "http://localhost:5173", 
  "https://your-frontend-app.vercel.app" // ⚠️ REPLACE THIS with your actual live Vercel/Netlify URL once deployed
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, or server-to-server)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// DB connection
const PORT = process.env.PORT || 6000;
const URI = process.env.MONGODB_URL;

const connectDB = async () => {
  try {
    await mongoose.connect(URI);
    console.log("Database connected successfully");
  } catch (error) {
    console.log("MongoDB Error:", error);
    process.exit(1);
  }
};

connectDB();

// ROUTES
app.use("/subject", subjectRoutes);
app.use("/user", authRoutes);
app.use("/quiz", quizRoutes);
app.use("/student", studentRoutes);
app.use("/api", contactRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

// 2. BIND TO 0.0.0.0 FOR CLOUD HOSTING
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});