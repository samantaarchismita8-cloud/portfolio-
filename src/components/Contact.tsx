"use client";
import { useState, type FormEvent } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { invitation, person } from "@/data/portfolio";
import { emailLink } from "@/lib/utils";
import { Label, Socials } from "./Shared";
export function Contact() {
  const [message, setMessage] = useState(""),
    [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState<{ text: string; link: string } | null>(
    null,
  );
  async function copy(text: string, address = false) {
    try {
      await navigator.clipboard.writeText(text);
      if (address) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } else setMessage("Draft copied. Paste it into your email app to send.");
    } catch {
      setMessage(
        address
          ? "Select the address to copy it."
          : "Select the draft below and copy it manually.",
      );
    }
  }
  function compose(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [name, email, subject, body] = [
      "name",
      "email",
      "subject",
      "message",
    ].map((key) => String(data.get(key) || "").trim());
    if (!name || !email || !subject || !body) {
      setMessage("Please fill in all four fields.");
      return;
    }
    const content = body + "\n\n" + name + "\n" + email;
    const link = emailLink(person.email, subject, content);
    setDraft({
      text: "To: " + person.email + "\nSubject: " + subject + "\n\n" + content,
      link,
    });
    setMessage(
      link.length > 1950
        ? "This draft is long. Copy it into your email app to send."
        : "Your draft is ready. Open your email app or copy it into webmail to send.",
    );
  }
  return (
    <section id="contact" className="section night">
      <div className="wrap project">
        <div data-reveal>
          <Label>Contact</Label>
          <h2>
            Have an Opportunity
            <br />
            <em>in Mind?</em>
          </h2>
          <p className="copy">{invitation}</p>
          <div className="address">
            <a href={"mailto:" + person.email}>{person.email}</a>
            <button
              aria-label="Copy email"
              onClick={() => copy(person.email, true)}
            >
              {copied ? <Check /> : <Copy />}
            </button>
          </div>
          <Socials />
        </div>
        <form
          onSubmit={compose}
          onChange={() => {
            setDraft(null);
            setMessage("");
          }}
          action={"mailto:" + person.email}
          method="post"
          encType="text/plain"
        >
          <div className="pair">
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={80} />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={160}
              />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" required maxLength={120} />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} required maxLength={1200} />
          </label>
          {draft ? (
            <div className="flex flex-wrap gap-3">
              {draft.link.length <= 1950 && (
                <a className="btn blue" href={draft.link}>
                  <Mail />
                  Open email app
                </a>
              )}
              <button
                type="button"
                className="btn line"
                onClick={() => copy(draft.text)}
              >
                <Copy />
                Copy draft
              </button>
            </div>
          ) : (
            <button className="btn blue" type="submit">
              <Mail />
              Create Email Draft
            </button>
          )}
          <p role="status">
            {message ||
              "Review the draft here, then send it from your own email app."}
          </p>
          {draft && (
            <details>
              <summary className="cursor-pointer">Review draft</summary>
              <p className="whitespace-pre-wrap wrap-anywhere mt-3">
                {draft.text}
              </p>
            </details>
          )}
        </form>
      </div>
    </section>
  );
}
