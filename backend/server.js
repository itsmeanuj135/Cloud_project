require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    problem: 2,
    service: "CloudWise",
    commit: process.env.GIT_COMMIT || "local"
  });
});

app.use("/api/estimate", require("./routes/estimateRoutes"));
app.use("/api/scenarios", require("./routes/scenarioRoutes"));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
connectDB()
  .catch(err => console.error("MongoDB connection failed:", err.message))
  .finally(() => app.listen(PORT, () => console.log(`CloudWise API running on ${PORT}`)));
