import React from "react";

const MODES = ["Beginner", "Intermediate", "Advanced"];

function ModeTabs({ difficulty, setDifficulty, theme = "dark" }) {
  const container = theme === "light"
    ? "flex gap-2 p-2 justify-center bg-black/5 border-b border-black"
    : "flex gap-2 p-2 justify-center bg-white/10 border-b border-white/10";
  const base = theme === "light"
    ? "px-3 py-2 rounded-full border border-blue-500 text-white bg-blue-400 hover:bg-blue-500"
    : "px-3 py-2 rounded-full border border-white/20 text-gray-300 hover:bg-white/10";
  const active = theme === "light"
    ? "bg-[var(--accent-color)] border-[var(--accent-color)] text-white shadow-[0_4px_14px_rgba(31,140,255,0.25)]"
    : "bg-[var(--accent-color)] border-[var(--accent-color)] text-white shadow-[0_4px_14px_rgba(31,140,255,0.25)]";

  return (
    <div className={container}>
      {MODES.map((mode) => (
        <button
          key={mode}
          className={`${base} ${difficulty === mode ? active : ""}`}
          onClick={() => setDifficulty(mode)}
        >
          {mode}
        </button>
      ))}
    </div>
  );
}

export default ModeTabs;


