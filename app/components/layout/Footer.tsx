"use client";
import { useEffect, useState } from "react";
import Roll from "../Roll";

function useTorontoTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-CA", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Toronto",
      hour12: false,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Footer() {
  const time = useTorontoTime();
  return (
    <footer className="footer">
      <div className="container footer-row">
        <span>© {new Date().getFullYear()} April Li</span>
        <span>Waterloo, ON {time && `— ${time} ET`}</span>
        <span>Built with Next.js &amp; GSAP</span>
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
