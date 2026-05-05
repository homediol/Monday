const pool = require("../database/db");

async function getSalaries(req, res) {
  const [salaries] = await pool.query(`
    SELECT Salary.*, Employee.FirstName, Employee.LastName, Employee.Position, Department.DepartmentName
    FROM Salary
    JOIN Employee ON Salary.employeeNumber = Employee.employeeNumber
    JOIN Department ON Salary.DepartmentCode = Department.DepartmentCode
    ORDER BY SalaryId DESC
  `);

  res.json(salaries);
}

async function addSalary(req, res) {
  const { employeeNumber, DepartmentCode, GrossSalary, TotalDeduction, month } = req.body;

  if (!employeeNumber || !DepartmentCode || !GrossSalary || !TotalDeduction || !month) {
    return res.status(400).json({ message: "Please fill all salary fields" });
  }

  const NetSalary = Number(GrossSalary) - Number(TotalDeduction);

  await pool.query(
    `INSERT INTO Salary
    (employeeNumber, DepartmentCode, GrossSalary, TotalDeduction, NetSalary, month)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [employeeNumber, DepartmentCode, GrossSalary, TotalDeduction, NetSalary, month]
  );

  res.status(201).json({ message: "Salary saved" });
}

async function updateSalary(req, res) {
  const { employeeNumber, DepartmentCode, GrossSalary, TotalDeduction, month } = req.body;
  const NetSalary = Number(GrossSalary) - Number(TotalDeduction);

  await pool.query(
    `UPDATE Salary
    SET employeeNumber = ?, DepartmentCode = ?, GrossSalary = ?, TotalDeduction = ?, NetSalary = ?, month = ?
    WHERE SalaryId = ?`,
    [employeeNumber, DepartmentCode, GrossSalary, TotalDeduction, NetSalary, month, req.params.id]
  );

  res.json({ message: "Salary updated" });
}

async function deleteSalary(req, res) {
  await pool.query("DELETE FROM Salary WHERE SalaryId = ?", [req.params.id]);
  res.json({ message: "Salary deleted" });
}

module.exports = {
  getSalaries,
  addSalary,
  updateSalary,
  deleteSalary
};
