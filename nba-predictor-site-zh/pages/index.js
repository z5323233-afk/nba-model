import { useState } from "react";

export default function Home() {
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [result, setResult] = useState(null);

  const handlePredict = async () => {
    if (!teamA || !teamB) return;
    const res = await fetch('/api/predict', {
      method: 'POST',
      body: JSON.stringify({ teamA, teamB }),
      headers: { 'Content-Type': 'application/json' }
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-semibold mb-8">🏀 NBA 胜率预测</h1>

      <div className="flex flex-col gap-4 w-full max-w-md">
        <input
          placeholder="请输入主队名称"
          value={teamA}
          onChange={(e) => setTeamA(e.target.value)}
          className="border border-gray-300 p-3 rounded-xl text-lg"
        />
        <input
          placeholder="请输入客队名称"
          value={teamB}
          onChange={(e) => setTeamB(e.target.value)}
          className="border border-gray-300 p-3 rounded-xl text-lg"
        />
        <button
          onClick={handlePredict}
          className="bg-black text-white py-3 rounded-xl text-lg hover:opacity-80 transition"
        >
          预测结果
        </button>

        {result && (
          <div className="mt-6 text-left space-y-2">
            <p className="text-xl">
              ✅ <strong>{teamA}</strong> 胜率：{result.teamA_winrate}%
            </p>
            <p className="text-xl">
              ✅ <strong>{teamB}</strong> 胜率：{result.teamB_winrate}%
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
