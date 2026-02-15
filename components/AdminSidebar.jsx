"use client";
import Link from "next/link";

export default function AdminSidebar() {
  return (
    <div style={styles.sidebar}>
      <h3>Admin Panel</h3>

      <Link href="/admin/dashboard">Dashboard</Link>
      <Link href="/admin/employees">All Employees</Link>
      <Link href="/login">Logout</Link>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    padding: "20px",
    background: "#1e293b",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
};
