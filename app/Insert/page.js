"use client";

import { useState } from "react";

export default function Insert() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");
  const [access, setAccess] = useState("public");
  const [message, setMessage] = useState("");
  const [createdLink, setCreatedLink] = useState("");

  async function createAlias(event) {
    event.preventDefault();
    setMessage("");
    setCreatedLink("");

    try {
      const response = await fetch("/api/shorturl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, short, access }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Unable to create alias.");
        return;
      }

      const link = `${window.location.origin}/${data.short}`;
      setCreatedLink(link);
      setMessage(`${data.access === "private" ? "Private" : "Public"} alias created successfully.`);
      setUrl("");
      setShort("");
    } catch {
      setMessage("Could not connect to the server. Please try again.");
    }
  }

  return (
    <form onSubmit={createAlias} className="w-full max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Create an alias</h2>
        <p className="mt-1 text-sm text-slate-500">Turn a long URL into a short, shareable link.</p>
      </div>

      <label className="block space-y-1 text-sm font-medium text-slate-700">
        Destination URL
        <input
          type="url"
          placeholder="https://example.com/your-long-link"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-indigo-500"
          required
        />
      </label>

      <label className="block space-y-1 text-sm font-medium text-slate-700">
        Custom alias (optional)
        <input
          type="text"
          placeholder="my-custom-link"
          value={short}
          onChange={(event) => setShort(event.target.value)}
          minLength={3}
          maxLength={40}
          pattern="[A-Za-z0-9_-]+"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-indigo-500"
        />
        <span className="text-xs font-normal text-slate-500">3–40 letters, numbers, hyphens or underscores.</span>
      </label>

      <label className="block space-y-1 text-sm font-medium text-slate-700">
        Link visibility
        <select
          value={access}
          onChange={(event) => setAccess(event.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
        >
          <option value="public">Public — anyone with the link can access it</option>
          <option value="private">Private — only your account can access it</option>
        </select>
      </label>

      {access === "private" && (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          You must create an account or log in before creating a private alias.
        </p>
      )}

      <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-700">
        Create alias
      </button>

      {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
      {createdLink && (
        <div className="rounded-lg bg-emerald-50 p-3 text-sm">
          <p className="font-medium text-emerald-800">Your short link</p>
          <a href={createdLink} className="break-all text-emerald-700 underline" target="_blank" rel="noreferrer">{createdLink}</a>
        </div>
      )}
    </form>
  );
}
