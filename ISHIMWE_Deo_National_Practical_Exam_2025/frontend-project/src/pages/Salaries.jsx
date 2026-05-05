import { useEffect, useState } from "react";
import api from "../api/client";

const emptyForm = {
  SalaryId: "",
  employeeNumber: "",
  DepartmentCode: "",
  GrossSalary: "",
  TotalDeduction: "",
  month: ""
};

function Salaries() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [form, setForm] = useState(emptyForm);

  function loadData() {
    api.get("/employees").then((response) => setEmployees(response.data));
    api.get("/departments").then((response) => setDepartments(response.data));
    api.get("/salaries").then((response) => setSalaries(response.data));
  }

  useEffect(() => {
    loadData();
  }, []);

  function updateForm(event) {
    const newForm = { ...form, [event.target.name]: event.target.value };

    if (event.target.name === "DepartmentCode") {
      const department = departments.find((item) => item.DepartmentCode === event.target.value);
      if (department) {
        newForm.GrossSalary = department.GrossSalary;
        newForm.TotalDeduction = department.TotalDeduction;
      }
    }

    setForm(newForm);
  }

  function saveSalary(event) {
    event.preventDefault();
    const request = form.SalaryId
      ? api.put(`/salaries/${form.SalaryId}`, form)
      : api.post("/salaries", form);

    request.then(() => {
      setForm(emptyForm);
      loadData();
    });
  }

  function editSalary(salary) {
    setForm({
      SalaryId: salary.SalaryId,
      employeeNumber: salary.employeeNumber,
      DepartmentCode: salary.DepartmentCode,
      GrossSalary: salary.GrossSalary,
      TotalDeduction: salary.TotalDeduction,
      month: salary.month
    });
  }

  function deleteSalary(id) {
    api.delete(`/salaries/${id}`).then(loadData);
  }

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">Salary Form</h2>

      <form onSubmit={saveSalary} className="mb-6 grid gap-4 rounded-lg bg-white p-4 shadow md:grid-cols-2">
        <select name="employeeNumber" value={form.employeeNumber} onChange={updateForm}>
          <option value="">Choose employee</option>
          {employees.map((employee) => (
            <option key={employee.employeeNumber} value={employee.employeeNumber}>
              {employee.FirstName} {employee.LastName}
            </option>
          ))}
        </select>
        <select name="DepartmentCode" value={form.DepartmentCode} onChange={updateForm}>
          <option value="">Choose department</option>
          {departments.map((department) => (
            <option key={department.DepartmentCode} value={department.DepartmentCode}>
              {department.DepartmentName}
            </option>
          ))}
        </select>
        <input name="GrossSalary" type="number" placeholder="Gross salary" value={form.GrossSalary} onChange={updateForm} />
        <input name="TotalDeduction" type="number" placeholder="Total deduction" value={form.TotalDeduction} onChange={updateForm} />
        <input name="month" placeholder="Month, example May 2026" value={form.month} onChange={updateForm} />
        <button className="bg-blue-700 px-4 py-2 text-white hover:bg-blue-800">
          {form.SalaryId ? "Update Salary" : "Save Salary"}
        </button>
      </form>

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Employee</th>
              <th className="p-3">Department</th>
              <th className="p-3">Month</th>
              <th className="p-3">Net Salary</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {salaries.map((salary) => (
              <tr className="border-t" key={salary.SalaryId}>
                <td className="p-3">{salary.FirstName} {salary.LastName}</td>
                <td className="p-3">{salary.DepartmentName}</td>
                <td className="p-3">{salary.month}</td>
                <td className="p-3">{Number(salary.NetSalary).toLocaleString()} RWF</td>
                <td className="flex gap-2 p-3">
                  <button className="bg-amber-500 px-3 py-1 text-white hover:bg-amber-600" onClick={() => editSalary(salary)} type="button">Edit</button>
                  <button className="bg-red-600 px-3 py-1 text-white hover:bg-red-700" onClick={() => deleteSalary(salary.SalaryId)} type="button">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Salaries;
