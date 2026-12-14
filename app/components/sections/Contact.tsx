"use client";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  LoaderCircle,
  Mail,
} from "lucide-react";

const EMAIL = "07april.li@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [copied, setCopied] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Send failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let’s build something together.</h2>
            <p className="lead">
              Hiring, collaborating, or just have an interesting problem? My
              inbox is open, and I usually reply within a day or two.
            </p>
            <div className="email-row">
              <a className="email-link" href={`mailto:${EMAIL}`}>
                <Mail size={18} />
                <span>{EMAIL}</span>
              </a>
              <button
                className="icon-button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
            <span className="copy-status" role="status">
              {copied ? "Email copied to clipboard." : ""}
            </span>
            <div className="contact-links">
              <a
                href="https://github.com/aprilli07"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={15} />
              </a>
              <a
                href="https://www.linkedin.com/in/07aprilli"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={15} />
              </a>
              <a
                href="/April_Li_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <form onSubmit={submit} className="contact-form">
            <div className="form-pair">
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="ada@example.com"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
            </div>
            <label>
              Message
              <textarea
                name="message"
                placeholder="Tell me a little about it…"
                required
                rows={5}
                maxLength={5000}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button
              className="button button-light"
              type="submit"
              data-magnetic
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  Sending <LoaderCircle className="spin" size={17} />
                </>
              ) : (
                <>
                  Send message <ArrowRight size={17} className="nudge" />
                </>
              )}
            </button>
            <div aria-live="polite" className="form-status">
              {status === "sent" && (
                <span className="success-message">
                  Message sent. Thanks for reaching out!
                </span>
              )}
              {status === "error" && (
                <span className="error-message">
                  Couldn’t send your message. Please try again or{" "}
                  <a href={`mailto:${EMAIL}`}>email me directly</a>.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
