import express from "express";
import { createServer } from "node:http";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectToSocket from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

dotenv.config();

const app = express();
const server = createServer(app);

const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI;

connectToSocket(server);

app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));



app.use("/api/v1/users", userRoutes);

app.get("/home", (req, res) => {
  res.send("<h1>hello pijush</h1>");
});

const start = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(" MongoDB is connected");

    server.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(" Startup error:", error.message);
    process.exit(1);
  }
};

start();
