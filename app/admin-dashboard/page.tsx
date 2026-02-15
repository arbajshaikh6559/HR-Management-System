export default function AdminDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Admin Dashboard
      </h1>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Employees</h3>
          <p>120</p>
        </div>

        <div style={styles.card}>
          <h3>Present Today</h3>
          <p>98</p>
        </div>

        <div style={styles.card}>
          <h3>Pending Leaves</h3>
          <p>7</p>
        </div>
      </div>
    </div>
  );
}

const styles: any = {
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};
