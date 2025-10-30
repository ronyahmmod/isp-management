import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv, { configDotenv } from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection failed", err.message));

// Sample Route
app.get("/", (req, res) => {
  res.send("ISP Management API is running...");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
