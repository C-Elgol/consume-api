// src/app/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import Input from "@/components/Input";
import type { RegisterData } from "@/types";

export default function Register() {
  const [form, setForm] = useState<RegisterData>({
    first_name: "", last_name: "", email: "", phone_number: "", address: "",
    password: "", password_confirm: "", has_accepted_terms: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setLoading(true);

    if (form.password !== form.password_confirm) {
      setFieldErrors({ password_confirm: "Passwords do not match" });
      setLoading(false);
      return;
    }

    if (!form.has_accepted_terms) {
      setError("You must accept the terms and conditions");
      setLoading(false);
      return;
    }

    try {
      await api.post("/api/auth/register/", form);
      router.push(`/verify-2fa?email=${encodeURIComponent(form.email)}`);
    } catch (err: any) {
      const data = err.response?.data;
      if (data) {
        const errors: Record<string, string> = {};
        Object.keys(data).forEach(key => {
          errors[key] = Array.isArray(data[key]) ? data[key][0] : data[key];
        });
        setFieldErrors(errors);
        setError("Please fix the errors below");
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Create Your Account</h1>
          <p className="text-gray-600 mt-2">Join thousands of secure users</p>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-200 text-red-700 p-4 rounded-xl mb-6 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <Input 
              label="First Name" 
              value={form.first_name} 
              onChange={(e) => setForm({ ...form, first_name: e.target.value })}
              error={fieldErrors.first_name}
            />
            <Input 
              label="Last Name" 
              value={form.last_name} 
              onChange={(e) => setForm({ ...form, last_name: e.target.value })}
              error={fieldErrors.last_name}
            />
          </div>

          <Input 
            label="Email Address" 
            type="email" 
            value={form.email} 
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={fieldErrors.email}
          />
          <Input 
            label="Phone Number" 
            value={form.phone_number} 
            onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
            error={fieldErrors.phone_number}
          />
          <Input 
            label="Home Address" 
            value={form.address} 
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            error={fieldErrors.address}
          />
          
          <div className="grid md:grid-cols-2 gap-5">
            <Input 
              label="Password" 
              type="password" 
              value={form.password} 
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={fieldErrors.password}
            />
            <Input 
              label="Confirm Password" 
              type="password" 
              value={form.password_confirm} 
              onChange={(e) => setForm({ ...form, password_confirm: e.target.value })}
              error={fieldErrors.password_confirm}
            />
          </div>

          <label className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition">
            <input 
              type="checkbox" 
              checked={form.has_accepted_terms} 
              onChange={(e) => setForm({ ...form, has_accepted_terms: e.target.checked })}
              className="w-6 h-6 text-indigo-600 rounded focus:ring-indigo-500"
            />
            <span className="text-gray-800 font-medium">
              I accept the <a href="#" className="text-indigo-600 underline font-bold">Terms of Service</a> and <a href="#" className="text-indigo-600 underline font-bold">Privacy Policy</a>
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Creating Account...
              </span>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <p className="text-center mt-8 text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-indigo-600 font-bold hover:underline text-lg">
            Sign in here
          </a>
        </p>
      </div>
    </div>
  );
}