"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const login = () => {
    if (
      password ===
      process.env.NEXT_PUBLIC_ADMIN_PASSWORD
    ) {
      localStorage.setItem(
        "admin-auth",
        "true"
      );

      router.push("/admin");
    } else {
      alert("Wrong Password");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="glass p-8 rounded-3xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-cyan-400 mb-6">
          Admin Login
        </h1>

        <input
          type="password"
          placeholder="Admin Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="
            w-full
            p-3
            rounded-xl
            bg-white/10
            border
            border-white/10
          "
        />

        <button
          onClick={login}
          className="
            mt-6
            w-full
            bg-cyan-500
            py-3
            rounded-xl
            text-black
            font-bold
          "
        >
          Login
        </button>
      </div>
    </main>
  );
}

