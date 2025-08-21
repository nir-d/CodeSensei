// src/App.js
import React, { useCallback, useEffect, useRef, useState } from "react";
import CodeEditor from "./components/CodeEditor";
import ModeTabs from "./components/ModeTabs";
import ChatBox from "./components/ChatBox";
import Loader from "./components/Loader";
import Header from "./components/Header";
import { explainCode } from "./api";
import "./App.css";

function App() {
  const [code, setCode] = useState("// Write your code here...");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [leftWidthPct, setLeftWidthPct] = useState(52);
  const isDraggingRef = useRef(false);
  const [theme, setTheme] = useState("dark");
  const [isSmall, setIsSmall] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : false);

  const startDrag = useCallback(() => {
    isDraggingRef.current = true;
  }, []);

  useEffect(() => {
    function onResize() {
      setIsSmall(window.innerWidth < 768);
    }
    function onMove(e) {
      if (!isDraggingRef.current) return;
      const viewportWidth = window.innerWidth;
      const x = e.clientX;
      const pct = Math.max(28, Math.min(72, (x / viewportWidth) * 100));
      setLeftWidthPct(pct);
    }
    function onUp() {
      isDraggingRef.current = false;
    }
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const handleExplain = async () => {
    setLoading(true);
    setExplanation("");
    const result = await explainCode(code, difficulty);
    setExplanation(result);
    setLoading(false);
  };

  const handleCopyExplanation = async () => {
    if (!explanation) return;
    try {
      await navigator.clipboard.writeText(explanation);
    } catch (_) {
      // ignore
    }
  };

  const handleClearExplanation = () => setExplanation("");

  return (
    <div className={theme === "light"
      ? "min-h-screen flex flex-col bg-[radial-gradient(1200px_600px_at_10%_10%,#e9efff_0%,#f7f9fc_40%,#ffffff_100%)] text-[#213547]"
      : "min-h-screen flex flex-col bg-[radial-gradient(1200px_600px_at_10%_10%,#1f2a44_0%,#0f1117_40%,#0b0d12_100%)] text-white"}>
      <Header theme={theme} setTheme={setTheme} />
      {(() => {
        // Theme-dependent classes
        var leftBorderClass = theme === "light" ? "border-black" : "border-white/10";
        var resizerBorder = theme === "light" ? "border-black" : "border-white/10";
        var resizerBg = theme === "light"
          ? "bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.02)_100%)]"
          : "bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0.02)_100%)]";
        var toolbarBorderBg = theme === "light" ? "border-black bg-black/5" : "border-white/10 bg-white/5";
        var chatTitleText = theme === "light" ? "text-gray-800 font-bold" : "text-gray-200 font-semibold";
        var ghostBtn = theme === "light"
          ? "bg-blue-500 text-white border border-blue-600 hover:bg-blue-600 disabled:bg-blue-400 disabled:text-white disabled:border-blue-500 disabled:cursor-not-allowed disabled:opacity-100"
          : "bg-transparent text-gray-300 border border-white/20 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed";
      return (
      <div
        className="grid flex-1 overflow-hidden"
        style={{ gridTemplateColumns: isSmall ? "1fr" : `${leftWidthPct}% 10px ${100 - leftWidthPct}%` }}
      >
        <div className={`flex flex-col min-h-0 border-r ${leftBorderClass}`}>
          <div className="flex items-center px-2 pt-2 pb-2 gap-2">
            <ModeTabs difficulty={difficulty} setDifficulty={setDifficulty} theme={theme} />
          </div>
          <div className="flex-1 min-h-0 flex">
            <CodeEditor code={code} setCode={setCode} themeMode={theme} />
          </div>
          <div className="flex justify-end px-3 pb-3">
            <button className="bg-gradient-to-b from-[#1f8cff] to-[#0b6ad6] text-white rounded-lg shadow-[0_6px_16px_rgba(31,140,255,0.22)] text-sm px-3 py-2 hover:brightness-105 active:translate-y-px" onClick={handleExplain}>
              Explain Code
            </button>
          </div>
        </div>

        {!isSmall && (
          <div className={`w-[10px] cursor-col-resize border-x ${resizerBorder} ${resizerBg}`} onMouseDown={startDrag} />
        )}

        <div className="flex flex-col min-h-0 overflow-hidden">
          <div className={`flex items-center justify-between px-3 py-2 border-b ${toolbarBorderBg} flex-wrap gap-2`}>
            <div className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap ${chatTitleText}`}>Explanation</div>
            <div className="flex gap-2 flex-wrap">
              <button className={`rounded-lg px-3 py-1.5 ${ghostBtn}`} onClick={handleCopyExplanation} disabled={!explanation} aria-disabled={!explanation} title={explanation ? "Copy explanation" : "Nothing to copy"}>Copy</button>
              <button className={`rounded-lg px-3 py-1.5 ${ghostBtn}`} onClick={handleClearExplanation} disabled={!explanation} aria-disabled={!explanation} title={explanation ? "Clear explanation" : "Nothing to clear"}>Clear</button>
            </div>
          </div>
          <div className="flex-1 min-h-0 flex">
            {loading ? <Loader /> : (
              <ChatBox explanation={explanation} theme={theme} />
            )}
          </div>
        </div>
      </div>
      );
      })()}
    </div>
  );
}

export default App;
