"use client";

import { useState } from "react";

export default function Retrive() {
  const [short, setShort] = useState("");
  const [longUrl, setLongUrl] = useState("");
  const [error, setError] = useState("");
  const [access, setAccess] = useState("");

  async function fetchUrl(event) {
    event.preventDefault();
    setError("");
    setLongUrl("");
    setAccess("");

    try {
      const response = await fetch(`/api/shorturl/${encodeURIComponent(short.trim())}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Alias not found.");
        return;
      }

      setLongUrl(data.url);
      setAccess(data.access);
    } catch {
      setError("Could not connect to the server. Please try again.");
    }
  }

  return (
    <form onSubmit={fetchUrl} className="w-full max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Look up an alias</h2>
        <p className="mt-1 text-sm text-slate-500">Enter an alias to view its destination. Private aliases require the owner's login.</p>
      </div>
      <label className="block space-y-1 text-sm font-medium text-slate-700">
        Short alias
        <input
          type="text"
          placeholder="Enter your alias"
          value={short}
          onChange={(event) => setShort(event.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-indigo-500"
          required
        />
      </label>
      <button type="submit" className="w-full rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800">
        Find destination
      </button>

      {longUrl && (
        <div className="rounded-lg bg-emerald-50 p-3 text-sm">
          <p className="font-medium text-emerald-800">{access === "private" ? "Private destination" : "Public destination"}</p>
          <a href={longUrl} target="_blank" rel="noreferrer" className="break-all text-emerald-700 underline">{longUrl}</a>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </form>
  );
}
