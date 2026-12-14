// app.js

const express = require("express");

const app = express();

app.use(express.json());

const workflowRoutes = require("./routes/workflowRoutes");

app.use("/api/workflow", workflowRoutes);

module.exports = app;