import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = Record<string, unknown>;
const str = (v: unknown, max = 5000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Basic in-memory rate limit per instance (5 requests / 10 minutes per IP)
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "The request was not valid. Refresh the page and try again." }, { status: 400 });
  }

  // Honeypot: pretend success for bots
  if (str(body.website)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many enquiries from this connection. Wait a few minutes and try again." }, { status: 429 });
  }

  const data = {
    name: str(body.name, 120),
    email: str(body.email, 200),
    phone: str(body.phone, 40),
    company: str(body.company, 200),
    service: str(body.service, 120),
    budget: str(body.budget, 60),
    details: str(body.details, 5000),
    intent: str(body.intent, 20),
  };

  const fields: Record<string, string> = {};
  if (data.name.length < 2) fields.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) fields.email = "Enter a valid email address.";
  if (data.phone && !/^[+()\d\s-]{7,20}$/.test(data.phone)) fields.phone = "Enter a valid phone number.";
  if (!data.service) fields.service = "Choose the service you need.";
  if (data.details.length < 20) fields.details = "Tell us a little more about the project.";
  if (Object.keys(fields).length) {
    return NextResponse.json({ error: "Some fields need attention.", fields }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    console.error("[contact] Email delivery is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return NextResponse.json(
      { error: "Online enquiries are temporarily unavailable. Please contact us directly." },
      { status: 503 },
    );
  }

  const rows = [
    ["Name", data.name], ["Email", data.email], ["Phone", data.phone], ["Company", data.company],
    ["Service", data.service], ["Budget", data.budget], ["Type", data.intent || "enquiry"],
  ].filter(([, v]) => v);
  const html = `<h2>New website enquiry</h2><table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p><b>Project details</b></p><p>${esc(data.details).replace(/\n/g, "<br>")}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${data.details}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject: `${data.intent === "quote" ? "Quote request" : "Enquiry"}: ${data.service} from ${data.name}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return NextResponse.json({ error: "The enquiry couldn't be sent right now. Try again in a few minutes." }, { status: 502 });
    }
  } catch (e) {
    console.error("[contact] Network error", e);
    return NextResponse.json({ error: "The enquiry couldn't be sent right now. Try again in a few minutes." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
