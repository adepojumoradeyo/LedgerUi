"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface AuthFormProps {
  mode: "login" | "register";
}

const API_URL = "https://ledger-backend-whnv.onrender.com";

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "register" : "login";

      const response = await fetch(`${API_URL}/api/auth/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          isRegister ? { name, email, password } : { email, password },
        ),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isRegister) {
        router.push("/login");
        return;
      }

      localStorage.setItem("user", JSON.stringify(data));
      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center  px-5 py-10">
      <div className="w-full max-w-75">
        <h1 className="mb-2 font-serif text-3xl text-black">Ledger</h1>

        <p className="mb-5 text-sm text-[#7b8580]">
          {isRegister ? "Create your account" : "Sign in to your account"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-7">
          {isRegister && (
            <div>
              <label className=" block text-sm text-[#59645e]">Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
                className="w-full border-b border-[#c7cdd1] bg-transparent py-1 text-base text-[#17251f] outline-none focus:border-[#07563f]"
              />
            </div>
          )}

          <div>
            <label className=" block text-sm text-[#59645e]">Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className="w-full border-b border-[#c7cdd1] bg-transparent py-1 text-base text-[#17251f] outline-none focus:border-[#07563f]"
            />
          </div>

          <div>
            <label className=" block text-sm text-[#59645e]">Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isRegister ? "new-password" : "current-password"}
              required
              className="w-full border-b border-[#c7cdd1] bg-transparent py-1 text-base text-[#17251f] outline-none  focus:border-[#07563f]"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-md bg-[#07563f] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#064832] disabled:opacity-60"
          >
            {loading ? "Please wait..." : isRegister ? "Sign Up" : "Sign in"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#7b8580]">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <Link
            href={isRegister ? "/login" : "/register"}
            className="font-medium text-[#17251f] underline "
          >
            {isRegister ? "Sign in" : "Sign up"}
          </Link>
        </p>
      </div>
    </main>
  );
}
