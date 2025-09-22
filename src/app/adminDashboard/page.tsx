"use client";

import { useState } from "react";
import { Users, Briefcase, Download } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users");
  const [selectedRows, setSelectedRows] = useState([]);

  const users = [
    {
      name: "Arlene McCoy",
      role: "Job Seeker",
      status: "Active",
      joined: "May 12, 2024",
    },
    {
      name: "Brooklyn Simmons",
      role: "Employer",
      status: "Active",
      joined: "Aug 7, 2024",
    },
    {
      name: "Maribel Koss",
      role: "Job Seeker",
      status: "Inactive",
      joined: "May 9, 2024",
    },
  ];

  const jobs = [
    {
      title: "Software Engineer",
      employer: "TechCorp",
      status: "Open",
      posted: "July 5, 2024",
    },
    {
      title: "UI/UX Designer",
      employer: "DesignPro",
      status: "Closed",
      posted: "June 12, 2024",
    },
    {
      title: "Marketing Manager",
      employer: "AdWorld",
      status: "Open",
      posted: "Aug 1, 2024",
    },
  ];

  const data = activeTab === "users" ? users : jobs;

  const toggleRow = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };
  const now = new Date();

  const formatted =
    now.getFullYear() +
    "_" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "_" +
    String(now.getDate()).padStart(2, "0") +
    "_" +
    String(now.getHours()).padStart(2, "0") +
    "_" +
    String(now.getMinutes()).padStart(2, "0");

  // Example: "2025_08_09 17:42"

  const exportToCSV = (rows) => {
    if (!rows.length) return;
    const headers = Object.keys(rows[0]);
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => headers.map((field) => `"${row[field]}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${activeTab}_data_${formatted}.csv`);
    link.click();
  };

  return (
    <main className="min-h-screen bg-gray-50 px-8 py-10">
      {/* Header */}
      <div className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-gray-500 text-sm">
            Overview of users and job postings
          </p>
        </div>
        {selectedRows.length > 0 && (
          <button
            onClick={() => exportToCSV(selectedRows.map((i) => data[i]))}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
          >
            <Download className="w-4 h-4" /> Export Selected
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm flex items-center justify-between">
          <div>
            <h3 className="text-sm text-gray-500">Total Users</h3>
            <p className="text-3xl font-semibold text-gray-900 mt-1">1,245</p>
          </div>
          <Users className="w-8 h-8 text-gray-400" />
        </div>
        <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm flex items-center justify-between">
          <div>
            <h3 className="text-sm text-gray-500">Total Jobs</h3>
            <p className="text-3xl font-semibold text-gray-900 mt-1">342</p>
          </div>
          <Briefcase className="w-8 h-8 text-gray-400" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-3 mb-6">
        {["users", "jobs"].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              activeTab === tab
                ? "bg-gray-900 text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
            }`}
            onClick={() => {
              setActiveTab(tab);
              setSelectedRows([]);
            }}
          >
            {tab === "users" ? "Users" : "Jobs"}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs border-b border-gray-200">
            <tr>
              <th className="px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedRows.length === data.length}
                  onChange={(e) =>
                    setSelectedRows(
                      e.target.checked ? data.map((_, i) => i) : []
                    )
                  }
                />
              </th>
              {activeTab === "users" ? (
                <>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Joined</th>
                  <th className="px-6 py-3">Actions</th>
                </>
              ) : (
                <>
                  <th className="px-6 py-3">Job Title</th>
                  <th className="px-6 py-3">Employer</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Posted</th>
                  <th className="px-6 py-3">Actions</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-4">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(i)}
                    onChange={() => toggleRow(i)}
                  />
                </td>
                {Object.keys(row).map((key) => (
                  <td key={key} className="px-6 py-4 text-gray-900">
                    {key === "status" ? (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          row.status === "Active" || row.status === "Open"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    ) : (
                      row[key]
                    )}
                  </td>
                ))}
                <td className="px-6 py-4">
                  <button
                    onClick={() => exportToCSV([row])}
                    className="flex items-center gap-1 text-gray-500 hover:text-gray-900"
                  >
                    <Download className="w-4 h-4" /> Export
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
