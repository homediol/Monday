const pool = require("../database/db");

async function getDepartments(req, res) {
  const [departments] = await pool.query("SELECT * FROM Department ORDER BY DepartmentName");
  res.json(departments);
}

async function addDepartment(req, res) {
  const { DepartmentCode, DepartmentName, GrossSalary, TotalDeduction } = req.body;

  if (!DepartmentCode || !DepartmentName || !GrossSalary || !TotalDeduction) {
    return res.status(400).json({ message: "Please fill all department fields" });
  }

  await pool.query(
    "INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES (?, ?, ?, ?)",
    [DepartmentCode, DepartmentName, GrossSalary, TotalDeduction]
  );

  res.status(201).json({ message: "Department saved" });
}

module.exports = {
  getDepartments,
  addDepartment
};
