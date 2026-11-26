"use client";

import { useEffect, useState } from "react";

export default function AuthPanel() {
  const [mode, setMode] = useState("login");
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => setUser(data.user))
      .catch(() => {});
  }, []);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(mode === "register" ? "/api/auth/register" : "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "register" ? { name, email, password } : { email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.error || "Unable to complete this request.");
        return;
      }
      setUser(data.user);
      setPassword("");
      setMessage(data.message);
    } catch {
      setMessage("Could not connect to the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMessage("You have been logged out.");
  }

  if (user) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <p className="font-medium text-slate-900">Signed in as {user.name}</p>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>
        <button onClick={logout} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Log out</button>
        {message && <p role="status" className="w-full text-sm text-slate-600">{message}</p>}
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex gap-2">
        <button type="button" onClick={() => { setMode("login"); setMessage(""); }} className={`rounded-lg px-3 py-2 text-sm font-medium ${mode === "login" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Log in</button>
        <button type="button" onClick={() => { setMode("register"); setMessage(""); }} className={`rounded-lg px-3 py-2 text-sm font-medium ${mode === "register" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>Create account</button>
      </div>
      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
        {mode === "register" && (
          <label className="space-y-1 text-sm font-medium text-slate-700 sm:col-span-2">
            Name
            <input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={80} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          </label>
        )}
        <label className="space-y-1 text-sm font-medium text-slate-700">
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <label className="space-y-1 text-sm font-medium text-slate-700">
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          {mode === "register" && <span className="block text-xs font-normal text-slate-500">Use at least 8 characters.</span>}
        </label>
        <button disabled={busy} type="submit" className="rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60 sm:col-span-2">
          {busy ? "Please wait..." : mode === "register" ? "Create account" : "Log in"}
        </button>
      </form>
      {message && <p role="status" className="mt-3 text-sm text-slate-700">{message}</p>}
      <p className="mt-3 text-xs text-slate-500">An account is needed to create and access private aliases.</p>
    </section>
  );
}
