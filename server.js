import express from "express";
import dotenv from "dotenv";
import { connectDatabases } from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

// 🔌 Connect DB
connectDatabases();

// 🛣️ Routes
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);

// 🧭 Default route
app.get("/", (req, res) => {
  res.send("🚀 Mini Chat is running!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
