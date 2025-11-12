"use client";

import { useState } from "react";

export default function HomePage() {
  const [agent, setAgent] = useState("ui-copywriter");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRunAgent() {
    setLoading(true);
    const res = await fetch("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agentName: agent, userInput: input }),
    });
    const data = await res.json();
    setOutput(data.output || data.error);
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col items-center p-10 bg-neutral-900 text-neutral-100">
      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-semibold mb-6 text-center text-white">
          🧠 My AI Agents
        </h1>

        <div className="bg-neutral-800 p-6 rounded-2xl shadow-lg space-y-4">
          <label className="block text-sm text-neutral-400 mb-1">
            Choose an Agent
          </label>
          <select
            className="w-full bg-neutral-700 border border-neutral-600 text-neutral-100 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={agent}
            onChange={(e) => setAgent(e.target.value)}
          >
            <option value="ui-copywriter">UI Copywriter</option>
            <option value="research-assistant">Research Assistant</option>
            <option value="chore-excuses-creator">Chore Excuses</option>
          </select>

          <label className="block text-sm text-neutral-400 mt-4 mb-1">
            Your request
          </label>
          <textarea
            className="w-full bg-neutral-700 border border-neutral-600 text-neutral-100 p-3 h-32 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
            placeholder="Type your request..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            onClick={handleRunAgent}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2 rounded-lg transition-colors"
          >
            {loading ? "Running..." : "Run Agent"}
          </button>
        </div>

        {output && (
          <div className="mt-8 bg-neutral-800 border border-neutral-700 p-5 rounded-2xl shadow-inner text-neutral-100 whitespace-pre-wrap">
            {output}
          </div>
        )}
      </div>
    </main>
  );
}
