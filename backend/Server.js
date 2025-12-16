const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config(); // <- This must be at the top, before using process.env

const connectDB = require("./config/db");
const employeeRoutes = require("./routes/employeeRoutes");

connectDB(); // Connect to MongoDB

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/employees", employeeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
