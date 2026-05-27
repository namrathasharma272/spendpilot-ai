"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { runMultiToolAudit } from "../lib/audit-engine";
import { supabase } from "../lib/supabase";

export default function AuditPage() {
  const router = useRouter();

  const [tools, setTools] = useState([
    {
      tool: "",
      plan: "",
      spend: 0,
      seats: 1,
      useCase: "",
    },
  ]);

  const addTool = () => {
    setTools([
      ...tools,
      {
        tool: "",
        plan: "",
        spend: 0,
        seats: 1,
        useCase: "",
      },
    ]);
  };

  const updateTool = (
    index: number,
    field: string,
    value: string | number
  ) => {
    const updatedTools = [...tools];

    updatedTools[index] = {
      ...updatedTools[index],
      [field]: value,
    };

    setTools(updatedTools);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Run audit engine
    const result = runMultiToolAudit(tools);

    console.log("AUDIT RESULT:", result);

    // 2. Save to Supabase
    const { data, error } = await supabase
      .from("audits")
      .insert([
        {
          tools: tools,
          total_savings: result.totalMonthlySavings,
          result: result.tools,
        },
      ])
      .select()
      .single();

    if (error) {
      console.log("FULL SUPABASE ERROR:", error);
    } else {
      console.log("Saved to Supabase:", data);
    }

    // 3. Save locally (for results page)
    localStorage.setItem("audit-result", JSON.stringify(result));

    // 4. Redirect
    router.push("/results");
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl space-y-6 bg-zinc-900 p-8 rounded-2xl"
      >
        <div>
          <h1 className="text-4xl font-bold">AI Spend Audit</h1>
          <p className="text-gray-400 mt-2">
            Analyze your AI tools and discover savings.
          </p>
        </div>

        {tools.map((tool, index) => (
          <div
            key={index}
            className="space-y-3 border border-gray-700 p-5 rounded-xl"
          >
            <h2 className="text-xl font-semibold">
              Tool {index + 1}
            </h2>

            <input
              value={tool.tool}
              onChange={(e) =>
                updateTool(index, "tool", e.target.value)
              }
              placeholder="AI Tool (ChatGPT, Cursor, Claude...)"
              className="w-full p-3 rounded bg-black border border-gray-700"
            />

            <input
              value={tool.plan}
              onChange={(e) =>
                updateTool(index, "plan", e.target.value)
              }
              placeholder="Plan (Pro, Team, Enterprise...)"
              className="w-full p-3 rounded bg-black border border-gray-700"
            />

            <input
              value={tool.spend}
              type="number"
              onChange={(e) =>
                updateTool(index, "spend", Number(e.target.value))
              }
              placeholder="Monthly Spend ($)"
              className="w-full p-3 rounded bg-black border border-gray-700"
            />

            <input
              value={tool.seats}
              type="number"
              onChange={(e) =>
                updateTool(index, "seats", Number(e.target.value))
              }
              placeholder="Number of Seats"
              className="w-full p-3 rounded bg-black border border-gray-700"
            />

            <input
              value={tool.useCase}
              onChange={(e) =>
                updateTool(index, "useCase", e.target.value)
              }
              placeholder="Use Case (coding, writing, research...)"
              className="w-full p-3 rounded bg-black border border-gray-700"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addTool}
          className="w-full bg-gray-200 text-black py-3 rounded-xl font-semibold"
        >
          + Add Another Tool
        </button>

        <button
          type="submit"
          className="w-full bg-white text-black py-4 rounded-xl font-bold"
        >
          Run Audit
        </button>
      </form>
    </main>
  );
}