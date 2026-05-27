"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ResultsPage() {
  const [result, setResult] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem("audit-result");

    if (!data) {
      router.push("/audit");
      return;
    }

    try {
      setResult(JSON.parse(data));
    } catch (err) {
      console.log("JSON parse error:", err);
      router.push("/audit");
    }
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-black">
        Loading...
      </div>
    );
  }

  // SAFE DATA
  const tools = result.tools || [];

  const chartData = tools.map((t: any) => ({
    name: t.tool || "Unknown",
    value: t.savings || 0,
  }));

  const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444"];

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold">
          Your AI Spend Audit
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Optimize your AI tool costs and find savings
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-10">
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <p className="text-gray-400">Monthly Savings</p>
          <h2 className="text-3xl font-bold text-green-400">
            ${result.totalMonthlySavings || 0}
          </h2>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <p className="text-gray-400">Yearly Savings</p>
          <h2 className="text-3xl font-bold text-green-400">
            ${result.totalAnnualSavings || 0}
          </h2>
        </div>
      </div>

      {/* CHART */}
      <div className="bg-zinc-900 p-6 rounded-2xl max-w-3xl mx-auto mb-10">
        <h2 className="text-xl font-bold mb-4">
          Savings Breakdown
        </h2>

        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
              >
                {chartData.map((_: any, index: number) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* TOOL BREAKDOWN */}
      <div className="grid gap-6 max-w-3xl mx-auto">
        {tools.map((tool: any, index: number) => (
          <div
            key={index}
            className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-green-500 transition"
          >
            <h2 className="text-2xl font-bold">
              {tool.tool || "Unknown Tool"}
            </h2>

            <p className="text-gray-400 mt-2">
              Plan: {tool.recommendedPlan || tool.plan || "N/A"}
            </p>

            <p className="text-gray-400">
              Current Spend: ${tool.currentSpend ?? tool.spend ?? 0}/month
            </p>

            <p className="text-green-400 font-semibold mt-3">
              Estimated Savings: ${tool.savings || 0}/month
            </p>

            <p className="text-gray-300 mt-4 text-sm">
              {tool.recommendation ||
                "Optimization available for this tool."}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="flex justify-center mt-12">
        <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition">
          Book Consultation
        </button>
      </div>

    </main>
  );
}