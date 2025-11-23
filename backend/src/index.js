require("dotenv").config();
const express = require("express");
const cors = require("cors");

require("./createTables");

const authRoutes = require("./routes/auth");
const employeeRoutes = require("./routes/employees");
const teamRoutes = require("./routes/teams");


const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/employees", employeeRoutes);
app.use("/teams", teamRoutes);


app.listen(5000, () => console.log("Server running"));
