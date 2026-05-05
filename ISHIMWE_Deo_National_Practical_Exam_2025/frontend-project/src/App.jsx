import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "./api/client";
import Login from "./pages/Login";
import Departments from "./pages/Departments";
import Employees from "./pages/Employees";
import Salaries from "./pages/Salaries";
import Reports from "./pages/Reports";

function App() {
  const [user, setUser] = useState(null);
  const [checkingLogin, setCheckingLogin] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/me")
      .then((response) => setUser(response.data.user))
      .finally(() => setCheckingLogin(false));
  }, []);

  function logout() {
    api.post("/logout").then(() => {
      setUser(null);
      navigate("/");
    });
  }

  if (checkingLogin) {
    return <div className="p-6">Loading...</div>;
  }

  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <div>
      <nav className="bg-blue-700 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-bold">SmartPark EPMS</h1>
          <div className="flex flex-wrap gap-2">
            <Link className="rounded px-3 py-2 hover:bg-blue-800" to="/employees">Employee</Link>
            <Link className="rounded px-3 py-2 hover:bg-blue-800" to="/departments">Department</Link>
            <Link className="rounded px-3 py-2 hover:bg-blue-800" to="/salaries">Salary</Link>
            <Link className="rounded px-3 py-2 hover:bg-blue-800" to="/reports">Reports</Link>
            <button className="bg-red-600 px-3 py-2 hover:bg-red-700" onClick={logout}>Logout</button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/employees" />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/salaries" element={<Salaries />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
