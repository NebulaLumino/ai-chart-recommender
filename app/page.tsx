"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a data visualization expert. Given the following data description, recommend the best dashboard widgets and chart types.\n\nData info: ${input}\n\nProvide a structured recommendation including:\n1. Best chart types for this data (with rationale)\n2. Recommended dashboard widgets and their layout\n3. Key metrics to highlight\n4. Color scheme suggestions\n5. Interactive features to include\n6. Example visualization code (Python/Plotly or React/Recharts)\n\nBe specific and actionable with code examples.`,
        }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.result || data.content || "");
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-violet-400 mb-3">
          📊 AI Dashboard Widget & Chart Recommender
        </h1>
        <p className="text-gray-400 text-lg">
          Describe your data and get AI-powered recommendations for the best charts and dashboard layout.
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Data Description
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Describe your data...\n\nExample: Monthly sales data across 5 product categories, 2 years of history. Metrics: revenue, units sold, discount rate. Segments: B2B vs B2C.`}
          className="w-full h-48 p-4 bg-gray-800/60 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none font-mono text-sm"
        />
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading || !input.trim()}
        className="px-8 py-3 bg-violet-600 hover:bg-violet-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-colors duration-200"
      >
        {loading ? "Generating..." : "Get Recommendations"}
      </button>

      {error && (
        <div className="mt-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-200 mb-4">Recommendations</h2>
          <div className="p-6 bg-gray-800/50 border border-gray-700 rounded-xl">
            <pre className="whitespace-pre-wrap text-sm text-gray-300 font-mono leading-relaxed">
              {result}
            </pre>
          </div>
        </div>
      )}
    </main>
  );
}
