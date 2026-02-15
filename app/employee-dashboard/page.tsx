"use client";

import { useRouter } from "next/navigation";

export default function EmployeeDashboard() {
  const router = useRouter();

  return (
    <div style={styles.wrapper}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={styles.sideTitle}>Employee page</h2>

        <ul style={styles.sideMenu}>
          <li onClick={() => router.push("/dashboard/employee")}>
          </li>
          <li onClick={() => router.push("/dashboard/employee/profile")}>
            🙍 My Profile
          </li>
          <li onClick={() => router.push("/dashboard/employee/attendance")}>
            🕒 Attendance
          </li>
          <li onClick={() => router.push("/dashboard/employee/leaves")}>
            📄 Leaves
          </li>
          <li onClick={() => router.push("/dashboard/employee/salary")}>
            💰 Salary
          </li>
        </ul>
      </aside>

      {/* Right Section */}
      <main style={styles.right}>
        <div style={styles.navbar}>
          <h3></h3>
          <span style={styles.navLink} onClick={() => router.push("/")}>
            Logout
          </span>
        </div>

        <div style={styles.content}>
          <h1>Employee Dashboard</h1>

          <div style={styles.cards}>
            <div style={styles.card}>
              <h3>Present Today</h3>
              <p>Yes</p>
            </div>

            <div style={styles.card}>
              <h3>Total Leaves</h3>
              <p>12</p>
            </div>

            <div style={styles.card}>
              <h3>Pending Leaves</h3>
              <p>2</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  wrapper: { display: "flex", minHeight: "100vh" },
  sidebar: {
    width: "240px",
    background: "linear-gradient(180deg,#020024,#090979,#000)",
    color: "#fff",
    padding: "25px",
  },
  sideTitle: { marginBottom: "30px" },
  sideMenu: {
    listStyle: "none",
    padding: 0,
    lineHeight: "2.8",
    cursor: "pointer",
  },
  right: { flex: 1, background: "#f4f7fa" },
  navbar: {
    height: "60px",
    background: "linear-gradient(90deg,#020024,#090979,#000)",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 25px",
  },
  navLink: { cursor: "pointer", color: "#8aa4ff" },
  content: { padding: "30px" },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
  },
};
