"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div style={styles.wrapper}>
      {/* ================= NAVBAR ================= */}
      <nav style={styles.navbar}>
        <h2>HR Management System</h2>
        <div>
          <span style={styles.navLink} onClick={() => router.push("/")}>
            Home
          </span>
          <span style={styles.navLink} onClick={() => router.push("/login")}>
            Login
          </span>
          <span style={styles.navLink} onClick={() => router.push("/register")}>
            Register
          </span>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section style={styles.hero}>
        <h1>Welcome to HR Management System</h1>
        <p>
          A modern platform to manage employees, attendance, leaves and payroll
          efficiently.
        </p>

        <div style={styles.heroButtons}>
          <button
            style={styles.primaryBtn}
            onClick={() => router.push("/login")}
          >
            Login
          </button>
          <button
            style={styles.secondaryBtn}
            onClick={() => router.push("/register")}
          >
            Register
          </button>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section style={styles.features}>
        <h2>Key Features</h2>

        <div style={styles.featureGrid}>
          <div style={{ ...styles.card, borderTop: "6px solid #667eea" }}>
            👥 Employee Management
          </div>
          <div style={{ ...styles.card, borderTop: "6px solid #00c9a7" }}>
            🕒 Attendance Tracking
          </div>
          <div style={{ ...styles.card, borderTop: "6px solid #f6c23e" }}>
            📄 Leave Management
          </div>
          <div style={{ ...styles.card, borderTop: "6px solid #e74a3b" }}>
            💰 Payroll System
          </div>
          <div style={{ ...styles.card, borderTop: "6px solid #36b9cc" }}>
            📊 Performance Reports
          </div>
          <div style={{ ...styles.card, borderTop: "6px solid #1cc88a" }}>
            🔐 Role Based Access
          </div>
        </div>
      </section>

      {/* ================= USER ROLES ================= */}
      <section style={styles.roles}>
        <h2>User Roles</h2>

        <div style={styles.roleGrid}>
          <div style={styles.roleCard}>
            <h3>👨‍💼 Admin</h3>
            <p>
              Manage employees, assign managers, control system and view reports.
            </p>
          </div>

          <div style={styles.roleCard}>
            <h3>👩‍🏫 Manager</h3>
            <p>Manage team members, approve leaves and track attendance.</p>
          </div>

          <div style={styles.roleCard}>
            <h3>👩‍💼 Employee</h3>
            <p>
              View profile, attendance records, leave status and salary details.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer style={styles.footer}>
        <p>© 2026 HR Management System</p>
        <p>PVPIT TE CS Group 04</p>
      </footer>
    </div>
  );
}

/* ======================= STYLES ======================= */

const styles = {
  wrapper: {
    fontFamily: "Segoe UI, sans-serif",
  },

  /* Navbar */
  navbar: {
    height: "70px",
    background: "linear-gradient(90deg,#020024,#090979,#000)",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
  },
  navLink: {
    marginLeft: "20px",
    cursor: "pointer",
    color: "#c7c7ff",
    textDecoration: "underline",
  },

  /* Hero */
  hero: {
    padding: "90px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
  },
  heroButtons: {
    marginTop: "30px",
  },
  primaryBtn: {
    padding: "14px 32px",
    background: "linear-gradient(90deg,#ff9966,#ff5e62)",
    color: "white",
    border: "none",
    borderRadius: "30px",
    marginRight: "15px",
    cursor: "pointer",
    fontSize: "16px",
  },
  secondaryBtn: {
    padding: "14px 32px",
    background: "white",
    color: "#764ba2",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: "16px",
  },

  /* Features */
  features: {
    padding: "70px 30px",
    textAlign: "center",
    background: "#f4f7fa",
  },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "25px",
    marginTop: "40px",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 8px 18px rgba(0,0,0,0.1)",
    fontWeight: "600",
  },

  /* Roles */
  roles: {
    padding: "70px 30px",
    textAlign: "center",
  },
  roleGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
    gap: "25px",
    marginTop: "40px",
  },
  roleCard: {
    background: "linear-gradient(135deg,#43cea2,#185a9d)",
    color: "white",
    padding: "35px",
    borderRadius: "15px",
  },

  /* Footer */
  footer: {
    background: "#000",
    color: "white",
    textAlign: "center",
    padding: "25px",
  },
};
