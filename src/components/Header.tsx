"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, CircleUserRound } from "lucide-react";
import getCurrentUser from "@/utils/common/supbase";

export default function Header() {
  const [user, setUser] = useState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  // Load theme from localStorage
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    getcurrentUser();
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  const getcurrentUser = async () => {
    const user = await getCurrentUser();
    if (user.includes("null")) {
      await setUser(user);
    }
    console.log("user Current", user.includes("null"));
  };

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header className="bg-gradient-to-r  from-blue-900 to-blue-800  shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-white">
          AbroadCareers
        </Link>

        {/* Desktop Navigation */}

        {!user && (
          <nav className="hidden md:flex space-x-6 text-gray-300 font-medium">
            <Link href="/">Home</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/postjob">Post Jobs</Link>
          </nav>
        )}
        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Login/Register */}
          {user ? (
            <>
              <Link
                href="/savedjobs"
                className="hidden md:inline border border-gray-500 text-gray-200 hover:text-white hover:border-white px-4 py-1.5 rounded-md text-sm transition"
              >
                Saved Jobs
              </Link>

              <Link
                href="/postjob"
                className="hidden md:inline bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-md text-sm font-medium transition"
              >
                Post a Job
              </Link>
            </>
          ) : (
            <Link
              href="/auth"
              className="hidden md:inline border border-gray-500 text-gray-200 hover:text-white hover:border-white px-4 py-1.5 rounded-md text-sm transition"
            >
              Login / Register
            </Link>
          )}

          {/* Theme Toggle */}
          {/* <button
            onClick={toggleTheme}
            className="p-2 rounded-md bg-gray-800 text-gray-200 hover:bg-gray-700"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button> */}
          {user && (
            <Link
              href="/profile"
              className="p-2 rounded-md bg-gray-800 text-gray-200 hover:bg-gray-700"
            >
              <CircleUserRound size={18} />
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-200"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-black text-gray-300 px-4 py-3 space-y-4">
          {!user ? (
            <>
              <Link
                className="block border border-gray-500 px-3 py-1.5 rounded-md text-md"
                href="/"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                className="block border border-gray-500 px-3 py-1.5 rounded-md text-md"
                href="/contact"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                className="block border border-gray-500 px-3 py-1.5 rounded-md text-md"
                href="/privacy"
                onClick={() => setMenuOpen(false)}
              >
                Privacy Policy
              </Link>
              <Link
                href="/auth"
                className="block border border-gray-500 px-3 py-1.5 rounded-md text-md"
                onClick={() => setMenuOpen(false)}
              >
                Login / Register
              </Link>
            </>
          ) : (
            <Link
              href="/savedjobs"
              className="block border border-gray-500 px-3 py-1.5 rounded-md text-md"
              onClick={() => setMenuOpen(false)}
            >
              Saved Jobs
            </Link>
          )}
          <Link
            href="/postjob"
            className="block bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-md font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Post a Job
          </Link>
        </div>
      )}
    </header>
  );
}
