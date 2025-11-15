"use client";


import { useAuthStore } from "@/store/authStore";
import { redirect } from "next/navigation";
import Link from "next/link";

export default function Dashboard() {
  const { user, logout, accessToken } = useAuthStore();

  if (!accessToken) redirect("/login");

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Dashboard</h1>
          <button onClick={logout} className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-xl shadow">
        <h2 className="text-3xl font-bold mb-6">Welcome, {user?.first_name || user?.email}!</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-xl">
            <h3 className="text-xl font-bold">2FA Active</h3>
            <p className="mt-2">Your account is protected</p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 rounded-xl">
            <h3 className="text-xl font-bold">Session Secure</h3>
            <p className="mt-2">JWT + Auto Refresh</p>
          </div>
        </div>
      </div>
    </div>
  );
}