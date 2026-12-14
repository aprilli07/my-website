// A dot and a trailing ring that follow the pointer (animated in Motion.tsx).
// Elements with data-cursor="Label" grow the ring and show the label.
export default function Cursor() {
  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor-ring">
        <span className="cursor-label" />
      </div>
      <div className="cursor-dot" />
    </div>
  );
}
