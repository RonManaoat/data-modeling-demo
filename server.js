const express = require("express");

const mongoose = require("mongoose");

const dotenv = require("dotenv");

const routes = require("./routes/routes");

dotenv.config();

const app = express();

app.use(express.json());

// =====================================
// MongoDB Connection
// =====================================

mongoose
  .connect(process.env.MONGO_URI)

  .then(() => {
    console.log("MongoDB Connected");
  })

  .catch((error) => {
    console.log(error);
  });

// =====================================
// Routes
// =====================================

app.use("/api", routes);

// =====================================
// Server
// =====================================

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
