import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import studentRoutes from "./routes/students.js";
import bookRoutes from "./routes/books.js";
import libraryRoutes from "./routes/library.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/library", libraryRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Library API is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});