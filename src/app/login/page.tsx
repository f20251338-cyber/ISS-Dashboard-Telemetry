"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    document.cookie = "token=dummyjwt; path=/";
    router.push("/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-green-100">
      <div className="bg-yellow-200 p-8 rounded shadow w-96">
        <h1 className="text-3xl font-bold mb-6 text-center text-black">
          Login😊
        </h1>
        <p className="text-center font-bold text-black mb-4 text-decoration: underline">
          ISS TELEMETRY DASHBOARD
        </p>
        <p className="text-center text-black mb-6 text-decoration: underline">
          Please sign in to continue
        </p>
        <input
          type="email"
          placeholder="Enter Email"
          className="border p-2 w-full mb-4 bg-red-100 text-black placeholder-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="border p-2 w-full mb-4 bg-red-100 text-black placeholder-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 hover:bg-red-600 text-white w-full p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}