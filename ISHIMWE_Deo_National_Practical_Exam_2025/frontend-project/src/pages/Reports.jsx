import { useEffect, useState } from "react";
import api from "../api/client";

function Reports() {
  const [report, setReport] = useState([]);

  useEffect(() => {
    api.get("/reports/monthly-payroll").then((response) => setReport(response.data));
  }, []);

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">Monthly Employee Payroll Report</h2>

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">First Name</th>
              <th className="p-3">Last Name</th>
              <th className="p-3">Position</th>
              <th className="p-3">Department</th>
              <th className="p-3">Month</th>
              <th className="p-3">Net Salary</th>
            </tr>
          </thead>
          <tbody>
            {report.map((row, index) => (
              <tr className="border-t" key={index}>
                <td className="p-3">{row.FirstName}</td>
                <td className="p-3">{row.LastName}</td>
                <td className="p-3">{row.Position}</td>
                <td className="p-3">{row.Department}</td>
                <td className="p-3">{row.month}</td>
                <td className="p-3">{Number(row.NetSalary).toLocaleString()} RWF</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Reports;
