const express = require("express");
const cors = require("cors");
const session = require("express-session");

const { port, sessionSecret } = require("./config");
const checkUser = require("./middlewares/checkUser");
const { createDefaultUser, login, me, logout } = require("./routes/authRoutes");
const { getDepartments, addDepartment } = require("./routes/departmentRoutes");
const { getEmployees, addEmployee } = require("./routes/employeeRoutes");
const { getSalaries, addSalary, updateSalary, deleteSalary } = require("./routes/salaryRoutes");
const { monthlyPayrollReport } = require("./routes/reportRoutes");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false
}));

app.get("/", (req, res) => {
  res.json({ message: "EPMS backend is running" });
});

app.post("/login", login);
app.get("/me", me);
app.post("/logout", logout);

app.get("/departments", checkUser, getDepartments);
app.post("/departments", checkUser, addDepartment);

app.get("/employees", checkUser, getEmployees);
app.post("/employees", checkUser, addEmployee);

app.get("/salaries", checkUser, getSalaries);
app.post("/salaries", checkUser, addSalary);
app.put("/salaries/:id", checkUser, updateSalary);
app.delete("/salaries/:id", checkUser, deleteSalary);

app.get("/reports/monthly-payroll", checkUser, monthlyPayrollReport);

createDefaultUser()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log("Database error:", error.message);
  });
