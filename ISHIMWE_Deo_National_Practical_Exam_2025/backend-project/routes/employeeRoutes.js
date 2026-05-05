const pool = require("../database/db");

async function getEmployees(req, res) {
  const [employees] = await pool.query(`
    SELECT Employee.*, Department.DepartmentName
    FROM Employee
    JOIN Department ON Employee.DepartmentCode = Department.DepartmentCode
    ORDER BY employeeNumber DESC
  `);

  res.json(employees);
}

async function addEmployee(req, res) {
  const {
    FirstName,
    LastName,
    Position,
    Address,
    Telephone,
    Gender,
    hiredDate,
    DepartmentCode
  } = req.body;

  if (!FirstName || !LastName || !Position || !Address || !Telephone || !Gender || !hiredDate || !DepartmentCode) {
    return res.status(400).json({ message: "Please fill all employee fields" });
  }

  await pool.query(
    `INSERT INTO Employee
    (FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode]
  );

  res.status(201).json({ message: "Employee saved" });
}

module.exports = {
  getEmployees,
  addEmployee
};
