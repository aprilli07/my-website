import Roll from "../Roll";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <span>© {new Date().getFullYear()} April Li</span>
        <span>Waterloo, ON</span>
        <a href="#top">
          <Roll>Back to top ↑</Roll>
        </a>
      </div>
      <div className="footer-mark" aria-hidden="true">
        <span>April</span>
        <span>Li.</span>
      </div>
    </footer>
  );
}
