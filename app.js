const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const electionRoutes = require("./routes/electionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Online Voting App API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/elections", electionRoutes);

module.exports = app;
