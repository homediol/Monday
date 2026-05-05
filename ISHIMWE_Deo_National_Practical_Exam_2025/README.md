# SmartPark EPMS

This is a simple Employee Payroll Management System.

It uses:

- React JS for the frontend
- Node JS and Express JS for the backend
- MySQL/MariaDB for the database
- Tailwind CSS for styling

## Login

Username:

```text
admin
```

Password:

```text
5251
```

## How To Run

### 1. Create the database

Open terminal in this folder and run:

```bash
mysql -u root -p < backend-project/database/schema.sql
```

When MySQL asks for password, use:

```text
5251
```

### 2. Start backend

```bash
cd backend-project
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Start frontend

Open another terminal:

```bash
cd frontend-project
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Simple Explanation

Department stores department names, gross salary, and deductions.

Employee stores worker information and the department where the worker belongs.

Salary stores the employee salary for a month.

Net salary is calculated like this:

```text
Net Salary = Gross Salary - Total Deduction
```

The report joins Employee, Department, and Salary to show:

```text
FirstName, LastName, Position, Department, Net Salary
```

## ERD Guide For Paper

Draw these entities:

- Department: DepartmentCode, DepartmentName, GrossSalary, TotalDeduction
- Employee: employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode
- Salary: SalaryId, employeeNumber, DepartmentCode, GrossSalary, TotalDeduction, NetSalary, month
- User: id, username, password

Relationships:

- One Department has many Employees
- One Employee has many Salary records
- One Department has many Salary records
