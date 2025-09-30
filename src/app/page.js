"use client";
import { useState } from "react";

export default function Home() {
  const [platform, setPlatform] = useState("instagram");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("friendly");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function onGenerate(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform, topic, tone }),
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  }

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">AI Social Writer</h1>
      <form onSubmit={onGenerate} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Platform</label>
          <select className="border rounded p-2 w-full" value={platform} onChange={e=>setPlatform(e.target.value)}>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
            <option value="linkedin">LinkedIn</option>
            <option value="twitter">X</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Topic</label>
          <input className="border rounded p-2 w-full" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="e.g. healthy breakfast ideas" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Tone</label>
          <select className="border rounded p-2 w-full" value={tone} onChange={e=>setTone(e.target.value)}>
            <option value="friendly">Friendly</option>
            <option value="professional">Professional</option>
            <option value="funny">Funny</option>
            <option value="inspirational">Inspirational</option>
          </select>
        </div>

        <button disabled={loading} className="bg-black text-white rounded px-4 py-2">
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 border rounded">
          <h2 className="font-semibold mb-2">Generated Post</h2>
          <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </main>
  );
}
