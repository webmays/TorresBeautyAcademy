import { SplitWords, countWords } from "./SplitWords";

export function EditorialTitle({ text, as: Tag = "h2", className, id }) {
  let wordIndex = 0;
  const parts = text.split("*").map((part, idx) => {
    const startIndex = wordIndex;
    wordIndex += countWords(part);
    const words = <SplitWords text={part} startIndex={startIndex} start={120} />;
    return idx % 2 === 1 ? <em key={idx}>{words}</em> : <span key={idx}>{words}</span>;
  });

  return (
    <Tag className={["editorial-title", className].filter(Boolean).join(" ")} id={id}>
      {parts}
    </Tag>
  );
}
