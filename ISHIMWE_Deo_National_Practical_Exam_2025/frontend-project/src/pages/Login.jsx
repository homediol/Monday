import { useState } from "react";
import api from "../api/client";

function Login({ setUser }) {
  const [form, setForm] = useState({ username: "admin", password: "5251" });
  const [message, setMessage] = useState("");

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function login(event) {
    event.preventDefault();
    setMessage("");

    api.post("/login", form)
      .then((response) => setUser(response.data.user))
      .catch((error) => setMessage(error.response?.data?.message || "Login failed"));
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={login} className="w-full max-w-sm rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold text-blue-700">EPMS Login</h1>
        {message && <p className="mb-3 rounded bg-red-100 p-2 text-red-700">{message}</p>}

        <label className="mb-1 block font-semibold">Username</label>
        <input name="username" value={form.username} onChange={updateForm} />

        <label className="mb-1 mt-4 block font-semibold">Password</label>
        <input name="password" type="password" value={form.password} onChange={updateForm} />

        <button className="mt-5 w-full bg-blue-700 px-4 py-2 text-white hover:bg-blue-800">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
