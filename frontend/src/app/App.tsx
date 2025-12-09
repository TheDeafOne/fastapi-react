import { useEffect, useState } from "react";

import { Button } from "../components/ui/button";
import apiClient from "../lib/api-client";
import { TodoList } from "../features/todo/TodoList";

export function App() {
  const [status, setStatus] = useState<string>("pending...");

  useEffect(() => {
    apiClient
      .get("/v1/health")
      .then((res) => setStatus(res.data.status))
      .catch(() => setStatus("api unavailable"));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-900 text-slate-100">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
        <header className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.2em] text-indigo-300">
            Starter
          </p>
          <h1 className="text-4xl font-semibold">
            FastAPI + React + shadcn template
          </h1>
          <p className="text-slate-300">
            Opinionated structure for building full-stack products. Swap in your
            own models, services, and feature modules.
          </p>
        </header>

        <section className="grid gap-6 rounded-xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">API health</p>
              <p className="text-lg font-semibold">{status}</p>
            </div>
            <Button
              onClick={() =>
                window.open("https://fastapi.tiangolo.com", "_blank")
              }
            >
              Docs
            </Button>
          </div>
          <div className="grid gap-3 text-sm text-slate-200">
            <p>Folders you care about first:</p>
            <ul className="grid gap-1 rounded-lg bg-black/30 p-3 text-slate-100">
              <li>backend/app/core – settings, auth, logging</li>
              <li>backend/app/api – versioned routers + deps</li>
              <li>frontend/src/lib/api-client.ts – axios instance</li>
              <li>frontend/src/features – domain-driven slices</li>
            </ul>
          </div>
        </section>

        <TodoList />
      </div>
    </div>
  );
}
