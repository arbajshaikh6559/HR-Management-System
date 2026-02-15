"use client";   // ⭐⭐ YE LINE SABSE IMPORTANT ⭐⭐

import Navbar from "@/components/admin/Navbar";
import Sidebar from "@/components/admin/Sidebar";
import Footer from "@/components/admin/Footer";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={styles.content}>
          {children}
        </div>
      </div>

      <Footer />
    </div>
  );
}

const styles: any = {
  content: {
    flex: 1,
    padding: "20px",
    background: "#f1f5f9",
    minHeight: "calc(100vh - 100px)",
  },
};
