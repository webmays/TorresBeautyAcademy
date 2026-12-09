export function staggerDelay(index, start = 0, step = 110) {
  return Math.round(start + step * Math.sqrt(index));
}

export function SplitWords({ text, startIndex = 0, start, step }) {
  const words = text.split(/(\s+)/);
  let wordIndex = startIndex;

  return words.map((chunk, idx) => {
    if (!chunk.trim()) return chunk;
    const delay = staggerDelay(wordIndex++, start, step);
    return (
      <span className="split-mask" key={idx}>
        <span className="split-item" style={{ "--split-delay": `${delay}ms` }}>
          {chunk}
        </span>
      </span>
    );
  });
}

export function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}
