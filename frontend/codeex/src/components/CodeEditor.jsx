// src/components/CodeEditor.js
import React from "react";
import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import detectLang from "lang-detector";


function CodeEditor({ code, setCode, themeMode = "dark" }) {

  const [language, setLanguage] = useState("javascript"); // default
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const responsiveFontSize = windowWidth <= 420
    ? 12
    : windowWidth <= 768
    ? 13
    : windowWidth <= 1024
    ? 14
    : windowWidth <= 1440
    ? 15
    : 16;
  const responsiveLineNumbersMinChars = windowWidth <= 420 ? 2 : 3;
  const showMinimap = windowWidth > 1024;

  useEffect(() => {
    if (code && code.trim().length > 0) {
      const detected = detectLang(code) || "javascript";
      // Map detected language to Monaco Editor language IDs
      const languageMap = {
        'javascript': 'javascript',
        'js': 'javascript',
        'typescript': 'typescript',
        'ts': 'typescript',
        'python': 'python',
        'py': 'python',
        'java': 'java',
        'cpp': 'cpp',
        'c++': 'cpp',
        'c': 'c',
        'csharp': 'csharp',
        'cs': 'csharp',
        'php': 'php',
        'ruby': 'ruby',
        'go': 'go',
        'rust': 'rust',
        'swift': 'swift',
        'kotlin': 'kotlin',
        'scala': 'scala',
        'html': 'html',
        'css': 'css',
        'json': 'json',
        'xml': 'xml',
        'sql': 'sql',
        'bash': 'shell',
        'shell': 'shell',
        'powershell': 'powershell',
        'yaml': 'yaml',
        'yml': 'yaml',
        'markdown': 'markdown',
        'md': 'markdown'
      };
      
      const mappedLanguage = languageMap[detected.toLowerCase()] || 'javascript';
      setLanguage(mappedLanguage);
    }
  }, [code]);

  const themeName = themeMode === "light" ? "custom-light" : "custom-dark";

  const containerBg = themeMode === "light" ? "bg-white" : "bg-[#0f1117]";
  return (
    <div className={`flex-1 h-full min-w-0 ${containerBg}`}>
      <Editor
        height="100%"
        theme={themeName}
        language={language}
        value={code}
        options={{
          fontSize: responsiveFontSize,
          fontLigatures: true,
          fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
          smoothScrolling: true,
          scrollBeyondLastLine: false,
          minimap: { enabled: showMinimap, renderCharacters: false },
          cursorBlinking: "smooth",
          roundedSelection: true,
          renderLineHighlight: "all",
          automaticLayout: true,
          wordWrap: "on",
          lineNumbers: "on",
          lineNumbersMinChars: responsiveLineNumbersMinChars,
          folding: true,
          foldingStrategy: "indentation",
          showFoldingControls: "always",
          selectOnLineNumbers: true,
          glyphMargin: true,
          useTabStops: false,
          tabSize: 2,
          insertSpaces: true,
          detectIndentation: false,
          trimAutoWhitespace: true,
          largeFileOptimizations: true,
          suggestOnTriggerCharacters: true,
          acceptSuggestionOnEnter: "on",
          tabCompletion: "on",
          wordBasedSuggestions: true,
          parameterHints: {
            enabled: true,
            cycle: true
          },
          hover: {
            enabled: true,
            delay: 300
          },
          contextmenu: true,
          mouseWheelZoom: true,
          quickSuggestions: {
            other: true,
            comments: false,
            strings: true
          },
          suggest: {
            insertMode: "replace",
            showKeywords: true,
            showSnippets: true,
            showClasses: true,
            showFunctions: true,
            showVariables: true,
            showConstants: true,
            showEnums: true,
            showEnumsMembers: true,
            showColors: true,
            showFiles: true,
            showReferences: true,
            showFolders: true,
            showTypeParameters: true,
            showWords: true,
            showUsers: true,
            showIssues: true
          }
        }}
        onChange={(value) => setCode(value ?? "")}
        onMount={(editor, monaco) => {
          try {
            // Dark theme
            monaco.editor.defineTheme("custom-dark", {
              base: "vs-dark",
              inherit: true,
              rules: [
                { token: "comment", foreground: "00FF88", fontStyle: "italic" },
                { token: "string", foreground: "FF6B35" },
                { token: "number", foreground: "00D4FF" },
                { token: "keyword", foreground: "FF61EF" },
                { token: "function", foreground: "FFD700" },
                { token: "variable", foreground: "FFFFFF" },
                { token: "operator", foreground: "FF4444" },
                { token: "delimiter", foreground: "E0E0E0" },
                { token: "identifier", foreground: "87CEEB" },
                { token: "type", foreground: "4EC9B0" }
              ],
              colors: {
                "editor.background": "#0f1117",
                "editor.foreground": "#FFFFFF",
                "editorLineNumber.foreground": "#465065",
                "editorLineNumber.activeForeground": "#9aa4b2",
                "editor.selectionBackground": "#264F78",
                "editor.inactiveSelectionBackground": "#23354d",
                "editorBracketMatch.border": "#3B82F6",
                "editorCursor.foreground": "#FFFFFF",
                "editor.findMatchBackground": "#515c6a",
                "editor.findMatchHighlightBackground": "#3a3d41",
                "editor.hoverHighlightBackground": "#2a2d30",
                "editor.lineHighlightBackground": "#1a1d21",
                "editor.lineHighlightBorder": "#2d2f34"
              }
            });

            // Light theme
            monaco.editor.defineTheme("custom-light", {
              base: "vs",
              inherit: true,
              rules: [
                { token: "comment", foreground: "008855", fontStyle: "italic" },
                { token: "string", foreground: "C44513" },
                { token: "number", foreground: "007EA8" },
                { token: "keyword", foreground: "9C27B0", fontStyle: "bold" },
                { token: "function", foreground: "B8860B" },
                { token: "variable", foreground: "000000" },
                { token: "operator", foreground: "C62828" },
                { token: "delimiter", foreground: "5A5A5A" },
                { token: "identifier", foreground: "1E6091" },
                { token: "type", foreground: "2AA198" }
              ],
              colors: {
                "editor.background": "#FFFFFF",
                "editor.foreground": "#1F2937",
                "editorLineNumber.foreground": "#9CA3AF",
                "editorLineNumber.activeForeground": "#374151",
                "editor.selectionBackground": "#CDE8FF",
                "editor.inactiveSelectionBackground": "#E5F2FF",
                "editorBracketMatch.border": "#2563EB",
                "editorCursor.foreground": "#111827",
                "editor.findMatchBackground": "#FFE58F",
                "editor.findMatchHighlightBackground": "#FFF3BF",
                "editor.hoverHighlightBackground": "#F3F4F6",
                "editor.lineHighlightBackground": "#F9FAFB",
                "editor.lineHighlightBorder": "#E5E7EB"
              }
            });

            monaco.editor.setTheme(themeName);
            editor.focus();
          } catch (error) {
            console.error("Error setting up Monaco Editor theme:", error);
          }
        }}
      />
    </div>
  );
}

export default CodeEditor;
