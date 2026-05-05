import { useEffect, useState } from "react";
import api from "../api/client";

function Employees() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    FirstName: "",
    LastName: "",
    Position: "",
    Address: "",
    Telephone: "",
    Gender: "",
    hiredDate: "",
    DepartmentCode: ""
  });

  function loadData() {
    api.get("/departments").then((response) => setDepartments(response.data));
    api.get("/employees").then((response) => setEmployees(response.data));
  }

  useEffect(() => {
    loadData();
  }, []);

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function saveEmployee(event) {
    event.preventDefault();
    api.post("/employees", form).then(() => {
      setForm({
        FirstName: "",
        LastName: "",
        Position: "",
        Address: "",
        Telephone: "",
        Gender: "",
        hiredDate: "",
        DepartmentCode: ""
      });
      loadData();
    });
  }

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">Employee Registration</h2>

      <form onSubmit={saveEmployee} className="mb-6 grid gap-4 rounded-lg bg-white p-4 shadow md:grid-cols-2">
        <input name="FirstName" placeholder="First name" value={form.FirstName} onChange={updateForm} />
        <input name="LastName" placeholder="Last name" value={form.LastName} onChange={updateForm} />
        <input name="Position" placeholder="Position" value={form.Position} onChange={updateForm} />
        <input name="Address" placeholder="Address" value={form.Address} onChange={updateForm} />
        <input name="Telephone" placeholder="Telephone" value={form.Telephone} onChange={updateForm} />
        <select name="Gender" value={form.Gender} onChange={updateForm}>
          <option value="">Choose gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
        <input name="hiredDate" type="date" value={form.hiredDate} onChange={updateForm} />
        <select name="DepartmentCode" value={form.DepartmentCode} onChange={updateForm}>
          <option value="">Choose department</option>
          {departments.map((department) => (
            <option key={department.DepartmentCode} value={department.DepartmentCode}>
              {department.DepartmentName}
            </option>
          ))}
        </select>
        <button className="bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 md:col-span-2">Save Employee</button>
      </form>

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">No</th>
              <th className="p-3">Names</th>
              <th className="p-3">Position</th>
              <th className="p-3">Department</th>
              <th className="p-3">Telephone</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr className="border-t" key={employee.employeeNumber}>
                <td className="p-3">{employee.employeeNumber}</td>
                <td className="p-3">{employee.FirstName} {employee.LastName}</td>
                <td className="p-3">{employee.Position}</td>
                <td className="p-3">{employee.DepartmentName}</td>
                <td className="p-3">{employee.Telephone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Employees;
