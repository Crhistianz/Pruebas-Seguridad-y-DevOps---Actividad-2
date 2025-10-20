const express = require("express");
const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/products.routes");

const app = express();
app.use(express.json());

// ft
const path = require("path");
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

module.exports = app;
