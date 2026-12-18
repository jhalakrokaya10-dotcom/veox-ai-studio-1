import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [quality, setQuality] = useState("1080p");
  const [voice, setVoice] = useState("Voice 1");
  const [overlayText, setOverlayText] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch(`${API_URL}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, quality, voice, overlayText }),
      });
      const data = await res.json();
      setStatus(data.message || "Done");
    } catch {
      setStatus("Could not reach the server.");
    }
    setLoading(false);
  }

  const box =
    "w-full rounded-lg bg-white/10 p-3 text-white outline-none";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 p-6">
      <div className="mx-auto max-w-xl space-y-4">
        <h1 className="text-3xl font-bold">VEOX AI STUDIO</h1>
        <p className="text-white/70">Turn Your Imagination Into Reality.</p>

        <textarea
          className={box}
          rows={4}
          placeholder="Describe your video..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <select
          className={box}
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
        >
          <option className="text-black">1080p</option>
          <option className="text-black">2K</option>
          <option className="text-black">4K</option>
        </select>

        <select
          className={box}
          value={voice}
          onChange={(e) => setVoice(e.target.value)}
        >
          <option className="text-black">Voice 1</option>
          <option className="text-black">Voice 2</option>
          <option className="text-black">Voice 3</option>
          <option className="text-black">Voice 4</option>
          <option className="text-black">Voice 5</option>
        </select>

        <input
          className={box}
          placeholder="Text to show on video (optional)"
          value={overlayText}
          onChange={(e) => setOverlayText(e.target.value)}
        />

        <button
          onClick={generate}
          disabled={loading || !prompt}
          className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 p-3 font-semibold disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Video"}
        </button>

        {status && <p className="text-white/80">{status}</p>}
      </div>
    </div>
  );
}
