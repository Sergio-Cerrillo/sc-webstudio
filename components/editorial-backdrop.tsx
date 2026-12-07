// Decorative lettering is separate from semantic headings and never carries content.
export default function EditorialBackdrop({
  word,
  className = "",
}: {
  word: string;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`editorial-backdrop ${className}`}>
      {word}
    </span>
  );
}
