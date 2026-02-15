"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 shadow-md flex justify-between items-center">
      <div className="text-2xl font-bold">HR System</div>

      <div className="hidden md:flex space-x-6">
        <Link href="/" className="hover:text-gray-200">Home</Link>
        <Link href="/login" className="hover:text-gray-200">Login</Link>
        <Link href="/register" className="hover:text-gray-200">Register</Link>
        <button onClick={handleLogout} className="hover:text-gray-200">Logout</button>
      </div>

      {/* Mobile menu button */}
      <button
        className="md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-blue-700 flex flex-col space-y-2 px-6 py-4 md:hidden">
          <Link href="/" className="hover:text-gray-200">Home</Link>
          <Link href="/login" className="hover:text-gray-200">Login</Link>
          <Link href="/register" className="hover:text-gray-200">Register</Link>
          <button onClick={handleLogout} className="hover:text-gray-200 text-left">Logout</button>
        </div>
      )}
    </nav>
  );
}
