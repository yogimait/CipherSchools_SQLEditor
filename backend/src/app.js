const express = require("express");
const cors = require("cors");

const queryRoutes = require("./routes/query.routes");
const hintRoutes = require("./routes/hint.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", queryRoutes);
app.use("/api", hintRoutes);

module.exports = app;