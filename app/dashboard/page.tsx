"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const navigation = [
  { name: "Dashboard", icon: "▦", active: true },
  { name: "Clients", icon: "♙", active: false },
  { name: "Projects", icon: "▣", active: false },
  { name: "Invoices", icon: "▤", active: false },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      router.replace("/login");
      return;
    }

    try {
      setUser(JSON.parse(storedUser));
    } catch {
      localStorage.removeItem("user");
      router.replace("/login");
    }
  }, [router]);

  function logout() {
    localStorage.removeItem("user");
    router.push("/login");
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f5f7] text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  const summaryCards = [
    { title: "Total Clients", value: "—", description: "Client overview" },
    { title: "Active Projects", value: "—", description: "Project overview" },
    { title: "Pending Invoices", value: "—", description: "Invoice overview" },
  ];

  return (
    <main className="flex min-h-screen bg-[#f4f5f7] text-[#26352e]">
      {/* Sidebar */}
      <aside className="sticky top-0 flex h-screen w-16 shrink-0 flex-col border-r border-gray-200 bg-white px-2 py-6 sm:w-47.5 sm:px-4 lg:w-58.5">
        <h1 className="mb-8 text-center text-lg font-semibold tracking-tight text-[#07563f] sm:text-left sm:text-2xl">
          Ledger
        </h1>

        <nav className="flex flex-col gap-2">
          {navigation.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                if (!item.active) {
                  alert(`${item.name} page is coming soon.`);
                }
              }}
              title={item.name}
              className={`flex w-full items-center justify-center gap-3 rounded-lg px-2 py-1 text-sm transition-colors sm:justify-start sm:px-3 ${
                item.active
                  ? "bg-[#e6efeb] font-medium text-[#07563f]"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="hidden sm:inline">{item.name}</span>
            </button>
          ))}
        </nav>

        {/* User and Logout */}
        <div className="mt-auto border-t border-gray-100 pt-5">
          <p className="hidden truncate text-sm font-medium text-gray-800 sm:block">
            {user.name}
          </p>

          <p className="mb-4 hidden truncate text-xs text-gray-500 sm:block">
            {user.email}
          </p>

          <button
            onClick={logout}
            title="Logout"
            className="w-full rounded-lg border border-gray-200 px-2 py-2.5 text-center text-sm text-red-600 transition-colors hover:bg-red-50 sm:px-4 sm:text-left"
          >
            <span className="sm:hidden">↪</span>
            <span className="hidden sm:inline">↪ Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <section className="min-w-0 flex-1 px-3 py-6 sm:px-5 sm:py-8 lg:px-8 xl:px-10">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-[#17251f] sm:text-2xl">
            Welcome back, {user.name}!
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Here's an overview of your business.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {summaryCards.map((card) => (
            <div
              key={card.title}
              className="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <p className="text-sm text-gray-500">{card.title}</p>

              <h3 className="mt-4 text-3xl font-semibold text-[#17251f]">
                {card.value}
              </h3>

              <p className="mt-2 text-xs text-gray-400">{card.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
