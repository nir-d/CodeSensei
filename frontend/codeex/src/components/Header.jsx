import React from "react";

function Header({ theme, setTheme }) {
  const base = "relative text-center border-b backdrop-saturate-[1.4] backdrop-blur px-3 py-3";
  const bg = theme === "light"
    ? "bg-black/5 border-black"
    : "bg-white/10 border-white/10";
  const subtitle = theme === "light" ? "text-gray-800" : "text-gray-400";
  const selectBase = theme === "light"
    ? "bg-black/10 border border-black text-inherit"
    : "bg-white/10 border border-white/20 text-inherit";

  return (
    <header className={`${base} ${bg}`}>
      <h1 className="m-0 text-[1.1rem] tracking-[0.1px] font-semibold" style={{ fontFamily: "var(--font-mono)" }}>CodeSensei</h1>
      <p className={`mt-1 mb-0 text-[0.9rem] ${subtitle}`}>Paste code, choose a difficulty, and get a clear explanation.</p>
      <div className="absolute right-3 top-3 flex items-center gap-2">
        <label htmlFor="theme-select" className="text-gray-400">Theme:</label>
        <select
          id="theme-select"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className={`px-2 py-1 rounded-lg cursor-pointer ${selectBase}`}
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
      </div>
    </header>
  );
}

export default Header;


