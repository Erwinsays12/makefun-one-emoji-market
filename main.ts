// One Emoji for the Market Today — make.fun entry.
//
// The market on Friday 5 December 2026 melted: Bitcoin flash-crashed about
// 30% in 45 hours (from ~$59,600 on 3 Dec to ~$41,500 on 5 Dec), a record
// ~$3.7B of leveraged crypto positions was liquidated in a day, the Crypto
// Fear & Greed Index collapsed to ~6, and the S&P 500 gave back its whole
// week in one session on a -6K jobs print while Nvidia slid on a late filing.
// The program below encodes the candidate tournament run before submission
// (12 emoji, judged head-to-head on the competition rubric: funniest read,
// sharpest read, legible at a glance, picked for today) and writes the
// champion — the melting face — to /output/entry.txt.
//
// Deterministic: no clock, no network, no randomness. The output is exactly
// one emoji, no words, no trailing newline.

type Candidate = {
  emoji: string;
  name: string;
  // Rubric scores (0-5) in the judge's priority order: funniest read,
  // sharpest read, legible at a glance, picked for today.
  funny: number;
  sharp: number;
  legible: number;
  today: number;
};

// The full 12-candidate pool. Scores are the tournament judge's:
//   bloodbath 🩸 was the day's headline word; skull 💀 is crypto's crash
//   meme; melting face 🫠 is the joke itself — a face dissolving while the
//   tape does the same; firecracker 🧨 is the quantum-AI scare that lit the
//   fuse; money-with-wings 💸 is the $3.7B of liquidations; the rest are
//   generic down-day glyphs that could belong to any red day.
const CANDIDATES: Candidate[] = [
  { emoji: "📉", name: "chart decreasing", funny: 1, sharp: 2, legible: 5, today: 1 },
  { emoji: "🩸", name: "drop of blood", funny: 3, sharp: 5, legible: 5, today: 4 },
  { emoji: "💀", name: "skull", funny: 4, sharp: 3, legible: 5, today: 2 },
  { emoji: "😱", name: "face screaming in fear", funny: 3, sharp: 2, legible: 5, today: 2 },
  { emoji: "🪦", name: "headstone", funny: 3, sharp: 3, legible: 4, today: 2 },
  { emoji: "🫠", name: "melting face", funny: 5, sharp: 5, legible: 5, today: 5 },
  { emoji: "💸", name: "money with wings", funny: 3, sharp: 4, legible: 5, today: 3 },
  { emoji: "🔥", name: "fire", funny: 2, sharp: 2, legible: 5, today: 1 },
  { emoji: "🎢", name: "roller coaster", funny: 3, sharp: 3, legible: 4, today: 3 },
  { emoji: "🧨", name: "firecracker", funny: 3, sharp: 4, legible: 3, today: 5 },
  { emoji: "🤡", name: "clown face", funny: 4, sharp: 2, legible: 4, today: 2 },
  { emoji: "🐻", name: "bear face", funny: 2, sharp: 2, legible: 4, today: 1 },
];

// Head-to-head: compare two candidates on the rubric in priority order;
// the first criterion where they differ decides, exactly as the judge does.
function beats(a: Candidate, b: Candidate): boolean {
  if (a.funny !== b.funny) return a.funny > b.funny;
  if (a.sharp !== b.sharp) return a.sharp > b.sharp;
  if (a.legible !== b.legible) return a.legible > b.legible;
  if (a.today !== b.today) return a.today > b.today;
  return false;
}

function tournament(pool: Candidate[]): Candidate {
  let champion = pool[0];
  for (const challenger of pool.slice(1)) {
    if (beats(challenger, champion)) champion = challenger;
  }
  return champion;
}

function main(): void {
  const champion = tournament(CANDIDATES);
  // Self-check: the output must be exactly one emoji — no words, no other
  // characters — or the entry fails the judge's first criterion outright.
  if (!/^\p{Extended_Pictographic}$/u.test(champion.emoji)) {
    throw new Error(`champion is not a single emoji: ${champion.emoji}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const fs = require("node:fs");
  const path = require("node:path");
  fs.mkdirSync(outDir, { recursive: true });
  // Exactly one emoji, no words, no trailing newline.
  fs.writeFileSync(path.join(outDir, "entry.txt"), champion.emoji, "utf8");
}

main();
