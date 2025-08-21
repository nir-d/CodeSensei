// Simple typing animation helper
// usage: typeText(fullText, setText, { speedMs }) => returns cancel function
export function typeText(fullText, setText, options = {}) {
  const { speedMs = 10 } = options;
  let index = 0;
  let cancelled = false;

  setText("");

  function tick() {
    if (cancelled) return;
    if (index <= fullText.length) {
      setText(fullText.slice(0, index));
      index += 1;
      setTimeout(tick, speedMs);
    }
  }

  tick();

  return () => {
    cancelled = true;
    setText(fullText);
  };
}


