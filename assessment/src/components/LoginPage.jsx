import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ emailOrPhone: "", password: "" });
  const [error, setError] = useState("");
  const [noAssessment, setNoAssessment] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log("Attempting login with:", form.emailOrPhone);

      // Login API
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        emailOrPhone: form.emailOrPhone,
        password: form.password,
      });

      const { token, user } = res.data;

      // Allow only users
      if (!["User", "user"].includes(user.role)) {
        setError("Only users can log in to the assessment portal.");
        setLoading(false);
        return;
      }

      // Save Auth Data
      localStorage.setItem("authToken", token);
       localStorage.setItem("token", token); // extra fallback key
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("username", user.username);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      // 🔥 CRITICAL: Notify App.js about login
      if (typeof onLogin === "function") {
        onLogin(user.username, user.role, token);
      }

      // Check assigned test
      const assigned = await axios.get(
        `http://localhost:5000/api/assessments/assigned/${user.id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (assigned.data && assigned.data.length > 0) {
        localStorage.setItem(
          "assignedAssessment",
          JSON.stringify(assigned.data[0])
        );
        navigate("/instructions");
      } else {
        setNoAssessment(true);
      }
    } catch (err) {
      console.error("Login error:", err);

      if (err.response) {
        setError(
          err.response.data?.message ||
            err.response.data?.error ||
            "Login failed"
        );
      } else if (err.request) {
        setError("Unable to connect to server.");
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("assignedAssessment");
    localStorage.removeItem("username");

    delete axios.defaults.headers.common["Authorization"];

    setNoAssessment(false);
    setError("");
    setForm({ emailOrPhone: "", password: "" });
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-96">
        {!noAssessment ? (
          <form onSubmit={handleSubmit}>
            <h2 className="text-xl font-bold mb-4">Assessment Login</h2>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            <input
              type="text"
              name="emailOrPhone"
              placeholder="Email or Mobile"
              value={form.emailOrPhone}
              onChange={handleChange}
              className="w-full border p-2 mb-2 rounded"
              required
              disabled={loading}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border p-2 mb-4 rounded"
              required
              disabled={loading}
            />

            <button
              type="submit"
              className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        ) : (
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-700 mb-4">
              No Assessment Assigned
            </h2>
            <p className="text-gray-600 mb-4">
              You don't have any assessments assigned yet.
            </p>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginPage;
