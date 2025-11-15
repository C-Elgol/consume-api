"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

export default function Verify2FA() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const setTokens = useAuthStore((s) => s.setTokens);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post(`/api/auth/verify-2fa/${email}/`, { code });
      setTokens(data);
      router.push("/dashboard");
    } catch {
      alert("Invalid code");
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    await api.post("/api/auth/resend-2fa/", { email });
    alert("New code sent!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 to-cyan-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6">Verify 2FA</h1>
        <p className="text-gray-600 mb-8">Code sent to <strong>{email}</strong></p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="000000"
            className="w-full text-center text-3xl tracking-widest p-4 border-2 rounded-lg focus:border-teal-500"
            maxLength={6}
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-3 rounded-lg font-bold"
          >
            Verify
          </button>
        </form>

        <button onClick={resend} className="mt-6 text-teal-600 font-medium hover:underline">
          Resend Code
        </button>
      </div>
    </div>
  );
}