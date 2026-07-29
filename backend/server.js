import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import contactRouter from "./routes/contact.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || "*",
  credentials: true,
}));
app.use(express.json());

// API Routes
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Karan Prasad Portfolio Backend API is running smoothly",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/contact", contactRouter);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Backend server listening at http://localhost:${PORT}`);
});
