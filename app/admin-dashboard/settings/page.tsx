"use client";

export default function SettingsPage() {
  return (
    <div style={{ padding: "30px", maxWidth: "500px" }}>
      <h1>Settings</h1>
      <p>System Configuration</p>

      <div style={{ marginTop: "20px" }}>
        <label>Company Name</label>
        <input style={input} placeholder="HR Management System" />

        <label style={{ marginTop: "10px" }}>Admin Email</label>
        <input style={input} placeholder="admin@gmail.com" />

        <button style={button}>Save Settings</button>
      </div>
    </div>
  );
}

const input = {
  width: "100%",
  height: "35px",
  marginTop: "5px",
  marginBottom: "15px",
  padding: "5px",
};

const button = {
  padding: "10px 20px",
  background: "black",
  color: "white",
  border: "none",
  cursor: "pointer",
};
