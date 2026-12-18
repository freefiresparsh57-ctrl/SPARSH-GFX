import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: GameDevHome,
});

function GameDevHome() {
  const [description, setDescription] = useState("");
  const [gameType, setGameType] = useState("other");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!description.trim()) return;
    
    setIsGenerating(true);
    setResult(null);
    
    try {
      const response = await fetch("/api/games/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, game_type: gameType }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setResult(data.message);
      } else {
        setResult("Error generating game. Please try again.");
      }
    } catch (error) {
      setResult("Error: Could not connect to the server.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-full max-w-4xl flex-col justify-center gap-6 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">🎮 AI Game Developer</h1>
        <p className="text-lg text-gray-600">
          Describe your 2D game idea and watch it come to life!
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Describe your game:
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., A platformer where a cat collects fish, or a snake game with growing length..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Game type:
          </label>
          <select
            value={gameType}
            onChange={(e) => setGameType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="platformer">Platformer</option>
            <option value="arcade">Arcade</option>
            <option value="puzzle">Puzzle</option>
            <option value="adventure">Adventure</option>
            <option value="other">Other / Surprise me</option>
          </select>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !description.trim()}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
        >
          {isGenerating ? "🎨 Generating your game..." : "🚀 Generate Game"}
        </button>
      </div>

      {result && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800">{result}</p>
        </div>
      )}

      <div className="text-center text-sm text-gray-500">
        <p>Powered by Mistral AI · Built with ❤️ for game creators</p>
      </div>
    </main>
  );
}
