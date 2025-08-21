// src/App.js
import React, { useState } from "react";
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

  const handleExplain = async () => {
    setLoading(true);
    setExplanation("");
    const result = await explainCode(code, difficulty);
    setExplanation(result);
    setLoading(false);
  };

  return (
    <div className="app-container">
      <Header />
      <div className="split-screen">
        <div className="left-panel">
          <ModeTabs difficulty={difficulty} setDifficulty={setDifficulty} />
          <CodeEditor code={code} setCode={setCode} />
          <button className="explain-btn" onClick={handleExplain}>
            Explain Code
          </button>
        </div>
        <div className="right-panel">
          {loading ? <Loader /> : <ChatBox explanation={explanation} />}
        </div>
      </div>
    </div>
  );
}

export default App;
