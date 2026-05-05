CREATE DATABASE IF NOT EXISTS EPMS;
USE EPMS;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS Department (
  DepartmentCode VARCHAR(10) PRIMARY KEY,
  DepartmentName VARCHAR(100) NOT NULL,
  GrossSalary DECIMAL(10, 2) NOT NULL,
  TotalDeduction DECIMAL(10, 2) NOT NULL
);

CREATE TABLE IF NOT EXISTS Employee (
  employeeNumber INT AUTO_INCREMENT PRIMARY KEY,
  FirstName VARCHAR(50) NOT NULL,
  LastName VARCHAR(50) NOT NULL,
  Position VARCHAR(80) NOT NULL,
  Address VARCHAR(100) NOT NULL,
  Telephone VARCHAR(30) NOT NULL,
  Gender VARCHAR(20) NOT NULL,
  hiredDate DATE NOT NULL,
  DepartmentCode VARCHAR(10) NOT NULL,
  FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode)
);

CREATE TABLE IF NOT EXISTS Salary (
  SalaryId INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber INT NOT NULL,
  DepartmentCode VARCHAR(10) NOT NULL,
  GrossSalary DECIMAL(10, 2) NOT NULL,
  TotalDeduction DECIMAL(10, 2) NOT NULL,
  NetSalary DECIMAL(10, 2) NOT NULL,
  month VARCHAR(30) NOT NULL,
  FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber),
  FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode)
);

INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES
("CW", "Carwash", 300000, 20000),
("ST", "Stock", 200000, 5000),
("MC", "Mechanic", 450000, 40000),
("ADMS", "Administration Staff", 600000, 70000)
ON DUPLICATE KEY UPDATE
DepartmentName = VALUES(DepartmentName),
GrossSalary = VALUES(GrossSalary),
TotalDeduction = VALUES(TotalDeduction);
