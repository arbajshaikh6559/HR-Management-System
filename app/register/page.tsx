"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match ❌");
      return;
    }

    alert("Account Created Successfully ✅");
    router.push("/");
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h2 style={styles.logo}>HR Management System</h2>
        <h3 style={styles.title}>CREATE ACCOUNT</h3>

        <label>Full Name</label>
        <input
          type="text"
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label>Confirm Password</label>
        <input
          type="password"
          style={styles.input}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button style={styles.createBtn} onClick={handleRegister}>
          CREATE ACCOUNT
        </button>

        <p style={styles.loginText} onClick={() => router.push("/")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f2f2f2",
  },

  box: {
    width: "340px",
    background: "#fff",
    padding: "25px",
    borderRadius: "6px",
  },

  logo: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "20px",
    marginBottom: "10px",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    height: "35px",
    marginBottom: "15px",
    padding: "5px",
  },

  createBtn: {
    width: "100%",
    height: "40px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginTop: "10px",
  },

  loginText: {
    textAlign: "center",
    marginTop: "15px",
    cursor: "pointer",
    color: "blue",
  },
};
