"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if (!email || !password || !role) {
      alert("Please enter email, password and select role");
      return;
    }

    if (role === "admin") {
      router.push("/admin-dashboard");
    } else if (role === "employee") {
      router.push("/employee-dashboard");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h2 style={styles.logo}>HR Management System</h2>
        <p style={styles.subtitle}>Login to your account</p>

        <label style={styles.label}>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label style={styles.label}>Login As</label>
        <select
          style={styles.select}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">-- Select Role --</option>
          <option value="admin">Admin</option>
          <option value="employee">Employee</option>
        </select>

        <button style={styles.loginBtn} onClick={handleLogin}>
          LOGIN
        </button>

        <p style={styles.registerText}>
          Don’t have an account?{" "}
          <span
            style={styles.registerLink}
            onClick={() => router.push("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Segoe UI, sans-serif",
  },

  box: {
    width: "360px",
    background: "#fff",
    padding: "35px",
    borderRadius: "12px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.25)",
  },

  logo: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: "22px",
    marginBottom: "5px",
    color: "#333",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#666",
  },

  label: {
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "6px",
    display: "block",
  },

  input: {
    width: "100%",
    height: "42px",
    padding: "10px",
    marginBottom: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
  },

  select: {
    width: "100%",
    height: "42px",
    padding: "10px",
    marginBottom: "22px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  loginBtn: {
    width: "100%",
    height: "45px",
    background: "linear-gradient(90deg,#667eea,#764ba2)",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },

  registerText: {
    textAlign: "center",
    marginTop: "18px",
    fontSize: "14px",
  },

  registerLink: {
    color: "#667eea",
    cursor: "pointer",
    fontWeight: "600",
  },
};
