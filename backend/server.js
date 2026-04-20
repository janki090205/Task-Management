const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// DB connect
connectDB();

// Routes
const taskRoutes = require("./routes/tastRoutes");
app.use("/api/tasks", taskRoutes);

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});