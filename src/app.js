require("dotenv").config();
const express = require("express");
const sequelize = require("./config/db");
require("./models/Video"); // ensure model is registered
const videoRoutes = require("./routes/videoRoutes");
const { startFetchJob } = require("./jobs/fetchJob");

const app = express();
app.use(express.json());

// Routes
app.use("/api", videoRoutes);

// Healthcheck
app.get("/", (req, res) => res.send("YouTube Backend API is running"));

const PORT = process.env.PORT || 5000;

sequelize
  .sync()
  .then(() => {
    console.log("Database connected");
    startFetchJob();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error("DB connection failed:", err.message);
  });
