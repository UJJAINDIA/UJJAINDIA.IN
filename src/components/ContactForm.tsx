"use client";

import { useEffect, useState } from "react";
import { services } from "@/data/services";
import { site, tel } from "@/data/site";

type Errors = Partial<Record<string, string>>;
const budgets = ["Under ₹5 lakh", "₹5–15 lakh", "₹15–50 lakh", "Above ₹50 lakh", "Not sure yet"];

function validate(d: FormData): Errors {
  const e: Errors = {};
  const name = String(d.get("name") ?? "").trim();
  const email = String(d.get("email") ?? "").trim();
  const phone = String(d.get("phone") ?? "").trim();
  const details = String(d.get("details") ?? "").trim();
  if (name.length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Enter a valid email address, like name@company.com.";
  if (phone && !/^[+()\d\s-]{7,20}$/.test(phone)) e.phone = "Enter a phone number using digits, spaces or +.";
  if (!d.get("service")) e.service = "Choose the service you need.";
  if (details.length < 20) e.details = "Tell us a little more about the project (at least 20 characters).";
  return e;
}

const intents = [
  { v: "project", label: "Start a project" },
  { v: "quote", label: "Get a quote" },
  { v: "consultation", label: "Book a consultation" },
  { v: "demo", label: "See a demo" },
];

export function ContactForm({ idPrefix = "f", initialIntent, onSent }: { idPrefix?: string; initialIntent?: string; onSent?: () => void }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [intent, setIntent] = useState("");

  useEffect(() => {
    if (initialIntent !== undefined) { setIntent(initialIntent); return; }
    const p = new URLSearchParams(window.location.search);
    setIntent(p.get("intent") ?? "project");
  }, [initialIntent]);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_PHP_API === "1" ? "/api/contact.php" : "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data.entries()), intent }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: Errors };
      if (!res.ok) {
        if (json.fields) setErrors(json.fields);
        throw new Error(json.error ?? "The enquiry couldn't be sent.");
      }
      setStatus("sent");
      form.reset();
      onSent?.();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "The enquiry couldn't be sent.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done glass" role="status">
        <h3>Enquiry sent</h3>
        <p>Thanks. Our team will reply within one business day.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  const field = (name: string) => ({
    name,
    id: `${idPrefix}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${idPrefix}-e-${name}` : undefined,
  });
  const err = (name: string) => errors[name] && <p className="field__error" id={`${idPrefix}-e-${name}`}>{errors[name]}</p>;
  const lab = (name: string) => `${idPrefix}-${name}`;

  return (
    <form className="form glass" noValidate onSubmit={onSubmit}>
      <fieldset className="intents">
        <legend>I&apos;d like to</legend>
        <div className="intents__row">
          {intents.map((o) => (
            <label key={o.v} className={`intent${intent === o.v ? " is-on" : ""}`}>
              <input type="radio" name={`${idPrefix}-intent`} value={o.v} checked={intent === o.v} onChange={() => setIntent(o.v)} />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form__grid">
        <div className="field">
          <label htmlFor={lab("name")}>Full name</label>
          <input {...field("name")} autoComplete="name" required />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor={lab("email")}>Business email</label>
          <input {...field("email")} type="email" autoComplete="email" required />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor={lab("phone")}>Phone number <span className="opt">optional</span></label>
          <input {...field("phone")} type="tel" autoComplete="tel" />
          {err("phone")}
        </div>
        <div className="field">
          <label htmlFor={lab("company")}>Company name <span className="opt">optional</span></label>
          <input {...field("company")} autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor={lab("service")}>Service required</label>
          <select {...field("service")} required defaultValue="">
            <option value="" disabled>Choose a service</option>
            {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="Not sure">Not sure yet</option>
          </select>
          {err("service")}
        </div>
        <div className="field">
          <label htmlFor={lab("budget")}>Project budget <span className="opt">optional</span></label>
          <select {...field("budget")} defaultValue="">
            <option value="">Prefer not to say</option>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor={lab("details")}>Project details</label>
          <textarea {...field("details")} rows={5} required placeholder="What are you trying to achieve, and by when?" />
          {err("details")}
        </div>
        {/* Honeypot for bots */}
        <div className="hp" aria-hidden="true">
          <label htmlFor={lab("website")}>Leave this empty</label>
          <input id={lab("website")} name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      {status === "error" && (
        <p className="form__alert" role="alert">
          {message}
          {site.email && <> You can also email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={tel(site.phones[0])}>{site.phones[0]}</a>.</>}
        </p>
      )}
      <div className="form__foot">
        <p className="form__privacy">We use your details only to reply to this enquiry. See our <a href="/privacy-policy">privacy policy</a>.</p>
        <button type="submit" className="btn btn--red" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : intent === "quote" ? "Request a quote" : intent === "consultation" ? "Book a consultation" : intent === "demo" ? "Request a demo" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
