"use client";

import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  const handleLogout = () => {
    alert("Logged out successfully");
    router.push("/login");
  };

  return (
    <div>
      {/* Navbar */}
      <div style={styles.navbar}>
        <h2>HR Management System</h2>

        <div style={styles.menu}>
          <span onClick={() => router.push("/dashboard")}>Dashboard</span>
          <span onClick={() => router.push("/login")}>Login</span>
          <span onClick={() => router.push("/register")}>Register</span>
          <span style={styles.logout} onClick={handleLogout}>
            Logout
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={styles.content}>
        <h1>Welcome 👋</h1>
        <p>This is the Welcome Page of HR Management System</p>

        <button
          style={styles.button}
          onClick={() => router.push("/dashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    height: "60px",
    background: "black",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },
  menu: {
    display: "flex",
    gap: "20px",
    cursor: "pointer",
  },
  logout: {
    color: "red",
    fontWeight: "bold",
  },
  content: {
    minHeight: "calc(100vh - 60px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#f2f2f2",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};
