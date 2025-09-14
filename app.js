// app.js
import { config } from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./data/database.js";
import userRouter from "./routes/users.js";
import taskRouter from "./routes/task.js"
import { errorMiddleware } from "./middlewares/error.js";
import cors from "cors";
// Load env vars
config({ path: "./data/config.env" });

// Connect to MongoDB
connectDB();

const app = express();

// Middlewares
app.use(express.json());                          // Parse JSON body
app.use(express.urlencoded({ extended: true }));  // Parse form data
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
  sameSite: "none",
  secure: true,
}));

// Routes
app.use("/api/v1/users", userRouter);
app.use("/api/v1/task", taskRouter);

// Error handling middleware
app.use(errorMiddleware);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
const PORT = process.env.PORT 
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV}mode`);
});
