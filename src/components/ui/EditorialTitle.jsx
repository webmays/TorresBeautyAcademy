export function EditorialTitle({ text, as: Tag = "h2", className, id }) {
  return (
    <Tag className={className} id={id}>
      {text.split("*").map((part, idx) =>
        idx % 2 === 1 ? <em key={idx}>{part}</em> : part
      )}
    </Tag>
  );
}
