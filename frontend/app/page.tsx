
"use client";

import { useEffect, useState } from "react";

type BackendResponse = {
  status: string;
  application: string;
  message: string;
};

export default function Home() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [response, setResponse] = useState<BackendResponse | null>(null);
  const [error, setError] = useState("");

  async function checkBackend() {
    setBackendStatus("Checking...");
    setError("");
    setResponse(null);

    try {
      const result = await fetch("http://127.0.0.1:8000/health");

      if (!result.ok) {
        throw new Error(`Backend returned HTTP ${result.status}`);
      }

      const data: BackendResponse = await result.json();

      setResponse(data);
      setBackendStatus("Connected");
    } catch (err) {
      setBackendStatus("Disconnected");
      setError(
        err instanceof Error ? err.message : "Could not connect to backend"
      );
    }
  }

  useEffect(() => {
    checkBackend();
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8 bg-slate-950 text-white">
      <h1 className="text-4xl font-bold">CreditIQ</h1>

      <p className="text-slate-300">
        Explainable AI Platform for Intelligent Credit Risk Assessment
      </p>

      <div className="rounded-xl border border-slate-700 p-6 w-full max-w-md space-y-4">
        <h2 className="text-xl font-semibold">Backend Connection</h2>

        <p>
          Status:{" "}
          <span
            className={
              backendStatus === "Connected"
                ? "text-green-400"
                : backendStatus === "Disconnected"
                ? "text-red-400"
                : "text-yellow-400"
            }
          >
            {backendStatus}
          </span>
        </p>

        {response && (
          <div className="rounded-lg bg-slate-800 p-4 space-y-2">
            <p>Application: {response.application}</p>
            <p>Status: {response.status}</p>
            <p>{response.message}</p>
          </div>
        )}

        {error && (
          <p className="text-red-400 break-words">{error}</p>
        )}

        <button
          onClick={checkBackend}
          className="rounded-lg bg-blue-600 hover:bg-blue-700 px-5 py-3 font-medium"
        >
          Check Backend
        </button>
      </div>
    </main>
  );
}
