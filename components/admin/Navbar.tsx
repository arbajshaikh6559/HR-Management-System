"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>Admin page</h2>
      <div>
        <Link href="/">Home</Link>{" | "}

        <Link href="/manager/team">logout</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    padding: "15px",
    background: "#0f172a",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
  },
};
