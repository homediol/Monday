import { useEffect, useState } from "react";
import api from "../api/client";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    DepartmentCode: "",
    DepartmentName: "",
    GrossSalary: "",
    TotalDeduction: ""
  });
  const [message, setMessage] = useState("");

  function loadDepartments() {
    api.get("/departments").then((response) => setDepartments(response.data));
  }

  useEffect(() => {
    loadDepartments();
  }, []);

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function saveDepartment(event) {
    event.preventDefault();
    api.post("/departments", form).then(() => {
      setMessage("Department saved");
      setForm({ DepartmentCode: "", DepartmentName: "", GrossSalary: "", TotalDeduction: "" });
      loadDepartments();
    });
  }

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">Department Registration</h2>

      <form onSubmit={saveDepartment} className="mb-6 grid gap-4 rounded-lg bg-white p-4 shadow md:grid-cols-2">
        {message && <p className="rounded bg-green-100 p-2 text-green-700 md:col-span-2">{message}</p>}
        <input name="DepartmentCode" placeholder="Code, example CW" value={form.DepartmentCode} onChange={updateForm} />
        <input name="DepartmentName" placeholder="Department name" value={form.DepartmentName} onChange={updateForm} />
        <input name="GrossSalary" type="number" placeholder="Gross salary" value={form.GrossSalary} onChange={updateForm} />
        <input name="TotalDeduction" type="number" placeholder="Total deduction" value={form.TotalDeduction} onChange={updateForm} />
        <button className="bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 md:col-span-2">Save Department</button>
      </form>

      <Table departments={departments} />
    </section>
  );
}

function Table({ departments }) {
  return (
    <div className="overflow-x-auto rounded-lg bg-white shadow">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Code</th>
            <th className="p-3">Name</th>
            <th className="p-3">Gross Salary</th>
            <th className="p-3">Deduction</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((department) => (
            <tr className="border-t" key={department.DepartmentCode}>
              <td className="p-3">{department.DepartmentCode}</td>
              <td className="p-3">{department.DepartmentName}</td>
              <td className="p-3">{Number(department.GrossSalary).toLocaleString()} RWF</td>
              <td className="p-3">{Number(department.TotalDeduction).toLocaleString()} RWF</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Departments;
