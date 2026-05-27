console.log("AUDIT ENGINE LOADED");

export type ToolInput = {
  tool: string;
  plan: string;
  spend: number;
  seats: number;
  useCase: string;
};

export type ToolResult = {
  tool: string;
  currentSpend: number;
  recommendedPlan: string;
  recommendation: string;
  savings: number;
};

export type AuditSummary = {
  tools: ToolResult[];
  totalMonthlySavings: number;
  totalAnnualSavings: number;
};

function analyzeTool(t: ToolInput): ToolResult {
  const tool = t.tool.toLowerCase().trim();
  const plan = t.plan.toLowerCase().trim();
  const useCase = t.useCase.toLowerCase().trim();

  let result: ToolResult = {
    tool: t.tool,
    currentSpend: t.spend,
    recommendedPlan: t.plan || "Basic",
    recommendation: "Your setup looks optimal.",
    savings: 0,
  };

  // ---------------- CHATGPT ----------------
  if (tool.includes("chatgpt")) {
    if (plan.includes("team") && t.seats <= 3) {
      result = {
        tool: "ChatGPT",
        currentSpend: t.spend,
        recommendedPlan: "Plus",
        recommendation:
          "Team plan is unnecessary for small teams. Plus is cheaper.",
        savings: Math.max(t.spend * 0.4, 5),
      };
    } else {
      result.savings = Math.max(t.spend * 0.1, 2);
    }
  }

  // ---------------- CURSOR ----------------
  if (tool.includes("cursor")) {
    if (plan.includes("business") && t.seats <= 3) {
      result = {
        tool: "Cursor",
        currentSpend: t.spend,
        recommendedPlan: "Pro",
        recommendation:
          "Business plan is overkill for small teams.",
        savings: Math.max(t.spend * 0.35, 5),
      };
    } else {
      result.savings = Math.max(t.spend * 0.1, 2);
    }
  }

  // ---------------- CLAUDE ----------------
  if (tool.includes("claude")) {
    if (t.spend > 50 && useCase.includes("basic")) {
      result = {
        tool: "Claude",
        currentSpend: t.spend,
        recommendedPlan: "Pro",
        recommendation:
          "High-tier plan not needed for basic usage.",
        savings: Math.max(t.spend * 0.3, 5),
      };
    } else {
      result.savings = Math.max(t.spend * 0.1, 2);
    }
  }

  return result;
}

export function runMultiToolAudit(tools: ToolInput[]): AuditSummary {
  const results = tools.map(analyzeTool);

  const totalMonthlySavings = results.reduce(
    (sum, t) => sum + t.savings,
    0
  );

  return {
    tools: results,
    totalMonthlySavings,
    totalAnnualSavings: totalMonthlySavings * 12,
  };
}