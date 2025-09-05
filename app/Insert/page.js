"use client";
import { useState } from "react";

export default function Insert() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");
  const [message, setMessage] = useState("");

  async function createShortUrl(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/shorturl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, short }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(`✅ Short URL created: ${data.user.short}`);
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setMessage("❌ Failed to create short URL");
      console.error(err);
    }
  }

  return (
    <>
    <form
        onSubmit={createShortUrl}
        className="p-6 rounded-xl shadow-md w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">URL Shortener</h1>

        <input
          type="text"
          name="url"
          placeholder="Enter long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="text"
          name="short"
          placeholder="Custom alias "
          value={short}
          onChange={(e) => setShort(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Create Short URL
        </button>
      </form>

      {message && (
        <p className="mt-4 text-gray-700 font-medium">{message}</p>
      )}
    </>
  );
}
