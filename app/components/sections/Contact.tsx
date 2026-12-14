"use client";
import { useState } from "react";
import { ArrowRight, Check, Copy, LoaderCircle } from "lucide-react";
import Roll from "../Roll";
import { EMAIL, socials } from "@/content";

const MARQUEE = Array.from({ length: 4 });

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
    <section id="contact" className="contact">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {MARQUEE.map((_, i) => (
            <span className="marquee-item" key={i}>
              Let’s work <em>together</em>
              <span className="marquee-star">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container contact-grid">
        <div className="contact-info">
          <p className="label">
            <span>(04)</span> Contact
          </p>
          <h2 className="contact-title">
            Have a role, project or idea? <em>Let’s talk.</em>
          </h2>
          <div className="email-row">
            <a className="email-link" href={`mailto:${EMAIL}`} data-cursor="Write">
              {EMAIL}
            </a>
            <button
              className="copy-button"
              onClick={copyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <span className="sr-only" role="status">
              {copied ? "Email copied to clipboard." : ""}
            </span>
          </div>
          <ul className="contact-socials">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Roll>{social.name}</Roll>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="contact-form">
          <label className="field">
            <span>Name</span>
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
          <label className="field">
            <span>Email</span>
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
          <label className="field">
            <span>Message</span>
            <textarea
              name="message"
              placeholder="Tell me a little about it…"
              required
              rows={4}
              maxLength={5000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <div className="form-actions">
            <button
              className="send-button"
              type="submit"
              data-magnetic
              disabled={status === "sending"}
            >
              <span className="send-fill" aria-hidden="true" />
              <span className="send-label">
                {status === "sending" ? (
                  <>
                    Sending <LoaderCircle className="spin" size={17} />
                  </>
                ) : (
                  <>
                    Send message <ArrowRight size={17} />
                  </>
                )}
              </span>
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
          </div>
        </form>
      </div>
    </section>
  );
}
