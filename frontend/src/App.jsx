import { useState } from "react";

/* ===============================
   Badge Component
   =============================== */
function Badge({ label, color }) {
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${color}`}>
      {label}
    </span>
  );
}

/* ===============================
   Copy Button
   =============================== */
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      onClick={handleCopy}
      className={`text-xs px-3 py-1 rounded border transition ${
        copied
          ? "border-green-400 text-green-400"
          : "border-gray-600 text-gray-400 hover:text-white"
      }`}
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

/* ===============================
   Terminal Code Block
   =============================== */
function TerminalBlock({ title, code }) {
  return (
    <div className="relative bg-black border border-gray-800 rounded-lg overflow-hidden">
      <div className="flex justify-between items-center px-4 py-2 bg-gray-900 border-b border-gray-800">
        <span className="text-xs text-gray-400 font-mono">{title}</span>
        <CopyButton text={code} />
      </div>
      <pre className="p-4 text-sm text-green-400 font-mono overflow-x-auto whitespace-pre">
        {code}
      </pre>
    </div>
  );
}

/* ===============================
   Empty State
   =============================== */
function EmptyState({ message }) {
  return (
    <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg text-gray-400 text-sm">
      {message}
    </div>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState(null);
  const [activeTab, setActiveTab] = useState("summary");

  async function handleSubmit(e) {
    if (e.key !== "Enter") return;

    try {
      const res = await fetch("/api/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: query })
      });

      const data = await res.json();
      setResponse(data);
      setActiveTab("summary");
    } catch {
      setResponse({ error: "Backend not reachable" });
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">

      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4">
        <h1 className="text-2xl font-bold text-green-400">NetWise</h1>
        <p className="text-sm text-gray-400">
          Networking Encyclopedia & Smart Assistant
        </p>
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-6 py-10">

        {/* Search */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Ask anything about Networking
          </h2>
          <p className="text-gray-400 mb-8">
            Cisco • FortiGate • CCNA • CCNP • CCIE
          </p>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSubmit}
            placeholder="e.g. configure static nat in fortigate gui"
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        {/* Response */}
        {response && !response.error && (
          <div className="mt-10">

            {/* Meta Badges */}
            {response.meta && (
              <div className="flex flex-wrap gap-3 mb-6">
                <Badge label={`DOMAIN: ${response.meta.domain}`} color="border-green-400 text-green-400" />
                <Badge label={`TOPIC: ${response.meta.topic}`} color="border-blue-400 text-blue-400" />
                <Badge label={`MODE: ${response.meta.mode}`} color="border-purple-400 text-purple-400" />
                {response.meta.vendor && (
                  <Badge label={`VENDOR: ${response.meta.vendor}`} color="border-yellow-400 text-yellow-400" />
                )}
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-6 border-b border-gray-800 mb-6">
              {["summary", "fortigate_gui", "fortigate_cli", "cisco"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-sm font-medium ${
                    activeTab === tab
                      ? "text-green-400 border-b-2 border-green-400"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {tab.replace("_", " ").toUpperCase()}
                </button>
              ))}
            </div>

            {/* Summary */}
            {activeTab === "summary" && (
              response.summary
                ? (
                  <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg">
                    <h3 className="text-lg font-semibold text-green-400 mb-2">
                      Summary
                    </h3>
                    <p className="text-gray-300">{response.summary}</p>
                  </div>
                )
                : <EmptyState message="No summary available for this request." />
            )}

            {/* FortiGate GUI */}
            {activeTab === "fortigate_gui" && (
              response.config?.fortigate_gui?.length > 0
                ? (
                  <div className="p-4 bg-gray-900 border border-gray-800 rounded-lg">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-semibold text-blue-400">
                        FortiGate GUI – Step by Step
                      </h3>
                      <CopyButton text={response.config.fortigate_gui.join("\n")} />
                    </div>
                    <ol className="list-decimal list-inside space-y-2 text-gray-300">
                      {response.config.fortigate_gui.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )
                : <EmptyState message="No FortiGate GUI steps for this topic." />
            )}

            {/* FortiGate CLI */}
            {activeTab === "fortigate_cli" && (
              response.config?.fortigate_cli?.length > 0
                ? (
                  <TerminalBlock
                    title="FortiGate CLI"
                    code={response.config.fortigate_cli.join("\n")}
                  />
                )
                : <EmptyState message="No FortiGate CLI configuration for this topic." />
            )}

            {/* Cisco */}
            {activeTab === "cisco" && (
              response.config?.cisco?.length > 0
                ? (
                  <TerminalBlock
                    title="Cisco IOS"
                    code={response.config.cisco.join("\n")}
                  />
                )
                : <EmptyState message="No Cisco configuration available yet." />
            )}

          </div>
        )}

        {/* Error */}
        {response?.error && (
          <div className="mt-8 p-4 bg-red-900/30 border border-red-800 rounded-lg">
            {response.error}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        NetWise © 2026
      </footer>

    </div>
  );
}

export default App;
