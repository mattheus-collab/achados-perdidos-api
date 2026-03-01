const express = require("express");
const cors = require("cors");

const itemsRoutes = require("./routes/items.routes");
const statsRoutes = require("./routes/stats.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true }));

app.use("/items", itemsRoutes);
app.use("/stats", statsRoutes);

app.use((req, res) => res.status(404).json({ error: "NOT_FOUND" }));

module.exports = app;
