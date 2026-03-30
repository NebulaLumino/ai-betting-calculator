"use client";
import { useState } from "react";

export default function BettingCalculatorPage() {
  const [sport, setSport] = useState("");
  const [betType, setBetType] = useState("");
  const [oddsInfo, setOddsInfo] = useState("");
  const [bankroll, setBankroll] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!sport.trim()) { setError("Please describe the sport and matchup."); return; }
    setError(""); setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert sports betting analyst. Generate a comprehensive betting analysis and value bet calculator for:

Sport / Event: ${sport}
Bet Type: ${betType || "Moneyline, spread, and over/under"}
Odds Available: ${oddsInfo || "e.g. Team A -150, Team B +220, O/U 215.5"}
Bankroll / Stake: ${bankroll || "Not specified — provide general unit sizing advice"}

Include:
1. Matchup analysis with key statistics and trends
2. Implied probability calculation from each set of odds
3. True probability estimate (your calculated edge)
4. Value bet identification — which odds represent value vs. the true probability
5. Kelly Criterion unit sizing recommendation (fractional Kelly for safety)
6. Risk/reward ratio for each bet type
7. Bankroll management table (flat betting vs. Kelly units)
8. Hedging scenarios and arbitrage opportunities if applicable
9. Key injuries, lineup changes, weather factors to monitor
10. Bettor psychology red flags (recency bias, home team bias)
11. Parlay and teaser value analysis if applicable
12. A summary "Bet Card" with recommended wagers and stake sizes

Format as markdown with bold value picks, tables for odds comparison and unit sizing, and highlighted key numbers.`,
        }),
      });
      const data = await res.json();
      if (data.output) setOutput(data.output);
      else setError(data.error || "Generation failed.");
    } catch { setError("Network error."); } finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">🎯 Sports Betting Odds & Value Bet Calculator</h1>
        <p className="text-gray-400 text-lg mb-10">Analyze betting odds, calculate true probability, and identify value bets with AI.</p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Sport / Matchup Description</label>
              <textarea className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows={3} placeholder="e.g. NBA: Lakers vs. Celtics, March 29, or NFL Week 12 Sunday games..." value={sport} onChange={e => setSport(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Bet Type</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Moneyline, point spread, over/under, parlay, prop bet..." value={betType} onChange={e => setBetType(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Odds Available</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Team A -180, Team B +155, O/U 218.5..." value={oddsInfo} onChange={e => setOddsInfo(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Bankroll / Unit Size (optional)</label>
              <input type="text" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. $5,000 bankroll, $50 per unit..." value={bankroll} onChange={e => setBankroll(e.target.value)} />
            </div>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
            <button onClick={generate} disabled={loading} className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 transition-all disabled:opacity-50 shadow-lg shadow-blue-500/20">
              {loading ? "Analyzing Odds..." : "Calculate Value Bets"}
            </button>
          </div>
          <div>
            {loading && <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-8 text-center"><div className="text-blue-400 text-4xl mb-4 animate-spin">⚙️</div><p className="text-gray-400">Calculating value...</p></div>}
            {!loading && !output && <div className="bg-gray-800/20 border border-gray-800 rounded-xl p-8 text-center"><div className="text-gray-600 text-5xl mb-4">🎲</div><p className="text-gray-500 text-sm">Your betting analysis will appear here</p></div>}
            {output && <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 overflow-auto max-h-[600px]"><div className="prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: output }} /></div>}
          </div>
        </div>
      </div>
    </main>
  );
}
