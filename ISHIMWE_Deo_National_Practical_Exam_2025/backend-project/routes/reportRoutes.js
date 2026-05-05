const pool = require("../database/db");

async function monthlyPayrollReport(req, res) {
  const [report] = await pool.query(`
    SELECT
      Employee.FirstName,
      Employee.LastName,
      Employee.Position,
      Department.DepartmentName AS Department,
      Salary.NetSalary,
      Salary.month
    FROM Salary
    JOIN Employee ON Salary.employeeNumber = Employee.employeeNumber
    JOIN Department ON Salary.DepartmentCode = Department.DepartmentCode
    ORDER BY Salary.month DESC, Employee.FirstName
  `);

  res.json(report);
}

module.exports = {
  monthlyPayrollReport
};
