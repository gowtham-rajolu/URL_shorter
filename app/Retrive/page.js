"use client";
import { useState } from "react";

export default function Retrive() {
  const [short, setShort] = useState("");
  const [longUrl, setLongUrl] = useState("");
  const [error, setError] = useState("");

  async function fetchUrl(e) {
    e.preventDefault();
    try {
      const res = await fetch(`/api/shorturl/${short}`);
      const data = await res.json();

      if (res.ok) {
        setLongUrl(data.url); // assuming API returns { url: "https://..." }
        setError("");
      } else {
        setError(data.error || "URL not found");
        setLongUrl("");
      }
    } catch (err) {
      setError("❌ Failed to fetch URL");
      setLongUrl("");
      console.error(err);
    }
  }

  return (
    <>
      <form
        onSubmit={fetchUrl}
        className="p-6 rounded-xl shadow-md w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Get Long URL</h1>

        <input
          type="text"
          name="short"
          placeholder="Enter short alias"
          value={short}
          onChange={(e) => setShort(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Get Long URL
        </button>
      </form>

      {longUrl && (
        <p className="mt-4 text-blue-600 font-medium">
          ✅ Long URL:{" "}
          <a href={longUrl} target="_blank" className="underline">
            {longUrl}
          </a>
        </p>
      )}

      {error && <p className="mt-4 text-red-600 font-medium">{error}</p>}
    </>
  );
}
