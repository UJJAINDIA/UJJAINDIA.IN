/* Illustrations for hero slides 2 to 5. Pure markup + CSS (see "Hero slide art v2" in globals.css). */
import { Bot, Check, FileText, Sparkles, TrendingUp, Star, ShoppingBag, MousePointer2, ShieldCheck, Globe2, Boxes, Users, Wallet, Receipt, Package, BarChart3, Zap } from "lucide-react";

const ic = { size: 14, strokeWidth: 2.2, "aria-hidden": true } as const;

/* ---------- 02 AI and automation ---------- */
export function ArtAI() {
  return (
    <div className="sart sart--ai" aria-hidden="true">
      <div className="sa-glow" />
      <div className="sa-orbits">
        <span className="sa-orbit sa-orbit--1"><i /></span>
        <span className="sa-orbit sa-orbit--2"><i /><i /></span>
        <span className="sa-orbit sa-orbit--3"><i /></span>
      </div>
      <svg className="sa-traces" viewBox="0 0 100 91" preserveAspectRatio="none">
        <path d="M50 45 H34 V24 H22" /><path d="M50 45 H34 V66 H24" /><path d="M50 45 H68 V30 H78" /><path d="M50 45 H66 V70 H80" />
        <path className="sa-flow" d="M50 45 H34 V24 H22" /><path className="sa-flow" d="M50 45 H34 V66 H24" style={{ animationDelay: ".6s" }} />
        <path className="sa-flow" d="M50 45 H68 V30 H78" style={{ animationDelay: "1.1s" }} /><path className="sa-flow" d="M50 45 H66 V70 H80" style={{ animationDelay: "1.7s" }} />
      </svg>
      <div className="sa-chip">
        <span className="sa-chip__pins" />
        <span className="sa-chip__core"><Sparkles size={30} strokeWidth={1.8} aria-hidden="true" /><b>AI</b></span>
      </div>

      <div className="sa-card sa-ai-chat">
        <p className="sa-ai-chat__q">Which invoices are overdue?</p>
        <p className="sa-ai-chat__typing"><i /><i /><i /></p>
        <p className="sa-ai-chat__a"><Bot {...ic} /> 14 invoices, ₹6.2L. Reminders drafted.</p>
      </div>
      <div className="sa-card sa-ai-doc">
        <p className="sa-card__head"><FileText {...ic} /> Invoice #2041</p>
        <span className="sa-line" /><span className="sa-line sa-line--s" /><span className="sa-line" />
        <span className="sa-ai-doc__scan" />
        <p className="sa-tags"><em>₹48,200</em><em>Due 14 Dec</em></p>
      </div>
      <div className="sa-card sa-ai-flow">
        <p className="sa-card__head"><Zap {...ic} /> Workflow</p>
        <ol>
          <li><span><Check size={11} strokeWidth={3} aria-hidden="true" /></span>Read email</li>
          <li><span><Check size={11} strokeWidth={3} aria-hidden="true" /></span>Create ticket</li>
          <li><span><Check size={11} strokeWidth={3} aria-hidden="true" /></span>Notify team</li>
        </ol>
      </div>
      <div className="sa-card sa-ai-fc">
        <svg viewBox="0 0 60 24"><path d="M1 20 L10 16 L18 18 L27 11 L36 13 L45 6 L59 3" /></svg>
        <p><TrendingUp {...ic} /> <b>+18%</b> forecast</p>
      </div>
    </div>
  );
}

/* ---------- 03 Web and mobile ---------- */
export function ArtApps() {
  return (
    <div className="sart sart--apps" aria-hidden="true">
      <div className="sa-glow" />
      <div className="sa-laptop">
        <div className="sa-laptop__screen">
          <div className="sa-site">
            <div className="sa-site__nav"><i className="is-logo" /><span /><span /><span /><i className="is-btn" /></div>
            <div className="sa-site__hero">
              <div><span className="sa-line sa-line--dark" /><span className="sa-line sa-line--dark sa-line--s" /><span className="sa-site__cta">Get started</span></div>
              <span className="sa-site__blob" />
            </div>
            <div className="sa-site__cards"><span /><span /><span /></div>
          </div>
        </div>
        <div className="sa-laptop__base" />
      </div>
      <div className="sa-phone">
        <span className="sa-phone__notch" />
        <p className="sa-phone__hi">Hello, Priya</p>
        <div className="sa-phone__card"><small>Balance</small><b>₹1,24,500</b><svg viewBox="0 0 60 16"><path d="M0 13 L10 10 L20 12 L30 6 L40 8 L50 3 L60 4" /></svg></div>
        <div className="sa-phone__row"><i /><span /><em /></div>
        <div className="sa-phone__row"><i /><span /><em /></div>
        <div className="sa-phone__row"><i /><span /><em /></div>
        <div className="sa-phone__tabs"><i className="is-on" /><i /><i /><i /></div>
      </div>
      <div className="sa-cursor"><MousePointer2 size={22} strokeWidth={2} aria-hidden="true" /><span className="sa-cursor__ripple" /></div>
      <div className="sa-card sa-toast"><span className="sa-ok"><ShoppingBag size={13} aria-hidden="true" /></span><p><b>Order placed</b><small>2 items · ₹2,499</small></p></div>
      <div className="sa-card sa-rating"><Star size={13} fill="currentColor" aria-hidden="true" /><b>4.9</b><small>App rating</small></div>
      <div className="sa-card sa-score"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" /><circle cx="18" cy="18" r="15.9" className="is-val" /></svg><p><b>98</b><small>Speed score</small></p></div>
      <div className="sa-card sa-swatch"><i /><i /><i /></div>
    </div>
  );
}

/* ---------- 04 Cloud and DevOps ---------- */
function Tower({ x, y, h, d }: { x: number; y: number; h: number; d: number }) {
  // Isometric box: top at (x,y), width 26, depth 15, height h units, 3 server units
  const w = 26, k = 15;
  const top = `M${x} ${y} l${w} ${k / 2 + 0} l-${w} ${k / 2 + 0} l-${w} -${k / 2} z`;
  const left = `M${x - w} ${y + k / 2} l${w} ${k / 2} v${h} l-${w} -${k / 2} z`;
  const right = `M${x} ${y + k} l${w} -${k / 2} v${h} l-${w} ${k / 2} z`;
  const units = Array.from({ length: Math.floor(h / 16) }, (_, i) => i);
  return (
    <g className="sa-tower" style={{ ["--d" as string]: `${d}s` }}>
      <path d={left} className="f-left" /><path d={right} className="f-right" /><path d={top} className="f-top" />
      {units.map((u) => (
        <g key={u}>
          <path d={`M${x - w + 3} ${y + k / 2 + 6 + u * 16} l${w - 6} ${(w - 6) * (k / 2) / w}`} className="slot" />
          <circle cx={x - w + 5} cy={y + k / 2 + 10 + u * 16} r="1.4" className="led" style={{ animationDelay: `${(u * 0.37 + d) % 1.6}s` }} />
          <circle cx={x - w + 9} cy={y + k / 2 + 12 + u * 16} r="1.4" className="led led--g" style={{ animationDelay: `${(u * 0.53 + d + 0.4) % 1.6}s` }} />
        </g>
      ))}
    </g>
  );
}

export function ArtCloud() {
  return (
    <div className="sart sart--cloud" aria-hidden="true">
      <div className="sa-glow" />
      <svg className="sa-iso" viewBox="0 0 240 220">
        <defs>
          <linearGradient id="saPlat" x1="0" x2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#eef0f4" /></linearGradient>
          <linearGradient id="saCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--red-bright)" }} /><stop offset="1" style={{ stopColor: "var(--red-deep)" }} /></linearGradient>
        </defs>
        <path d="M120 112 L210 157 L120 202 L30 157 Z" fill="url(#saPlat)" className="sa-plat" />
        <path d="M30 157 L120 202 v6 L30 163 Z" className="sa-plat-l" /><path d="M120 202 L210 157 v6 L120 208 Z" className="sa-plat-r" />
        <g className="sa-grid">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${48 + i * 18} ${148 - i * 9 + 18} l${72} ${36}`} />)}</g>
        <path className="sa-link" d="M92 150 L120 164 L150 150" /><path className="sa-link sa-link--flow" d="M92 150 L120 164 L150 150" />
        <Tower x={92} y={98} h={48} d={0} />
        <Tower x={150} y={104} h={40} d={0.5} />
        <Tower x={121} y={122} h={56} d={1} />
        <g className="sa-cloudg">
          <path d="M92 64h62a19 19 0 0 0 0-38 27 27 0 0 0-51 5 17 17 0 0 0-11 33z" fill="url(#saCloud)" />
          <path d="M112 50 l8-8 l8 8 M120 42 v14" className="sa-arrow" />
        </g>
        <path className="sa-beam" d="M120 70 V110" />
      </svg>
      <div className="sa-card sa-pipe">
        <p className="sa-card__head">Release pipeline</p>
        <ol><li className="is-done">Build</li><li className="is-done">Test</li><li className="is-run">Deploy</li></ol>
        <span className="sa-pipe__bar"><i /></span>
      </div>
      <div className="sa-card sa-uptime">
        <p><b>99.98%</b><small>uptime</small></p>
        <span className="sa-uptime__bars">{Array.from({ length: 14 }, (_, i) => <i key={i} className={i === 9 ? "is-dip" : undefined} />)}</span>
      </div>
      <div className="sa-card sa-shield"><ShieldCheck size={18} aria-hidden="true" /><p><b>Secured</b><small>SSL · WAF · Backups</small></p></div>
      <div className="sa-card sa-region"><Globe2 {...ic} /> Mumbai · ap-south-1</div>
    </div>
  );
}

/* ---------- 05 ERP, CRM and SaaS ---------- */
export function ArtErp() {
  const mods = [
    { k: "sales", label: "Sales", icon: <BarChart3 {...ic} /> },
    { k: "stock", label: "Inventory", icon: <Package {...ic} /> },
    { k: "fin", label: "Finance", icon: <Wallet {...ic} /> },
    { k: "hr", label: "People", icon: <Users {...ic} /> },
    { k: "crm", label: "CRM", icon: <Boxes {...ic} /> },
  ];
  return (
    <div className="sart sart--erp" aria-hidden="true">
      <div className="sa-glow" />
      <svg className="sa-links" viewBox="0 0 100 91" preserveAspectRatio="none">
        {["M50 45 L12 14", "M50 45 L88 12", "M50 45 L94 52", "M50 45 L8 60", "M50 45 L30 88"].map((d, i) => (
          <g key={d}><path d={d} /><path d={d} className="sa-flow" style={{ animationDelay: `${i * 0.45}s` }} /></g>
        ))}
      </svg>
      <div className="sa-dash">
        <div className="sa-dash__side"><i className="is-on" /><i /><i /><i /><i /></div>
        <div className="sa-dash__main">
          <div className="sa-dash__kpis">
            <span><small>Revenue</small><b>₹48.6L</b><em>+12%</em></span>
            <span><small>Orders</small><b>1,284</b><em>+8%</em></span>
            <span><small>Low stock</small><b className="is-red">7</b></span>
          </div>
          <svg className="sa-dash__chart" viewBox="0 0 200 70" preserveAspectRatio="none">
            <defs><linearGradient id="saArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--red)" }} stopOpacity=".28" /><stop offset="1" style={{ stopColor: "var(--red)" }} stopOpacity="0" /></linearGradient></defs>
            <path className="sa-area" d="M0 58 C20 52 30 40 50 44 S80 30 100 34 S130 16 150 22 S185 8 200 10 V70 H0 Z" fill="url(#saArea)" />
            <path className="sa-lineplot" d="M0 58 C20 52 30 40 50 44 S80 30 100 34 S130 16 150 22 S185 8 200 10" />
            <circle cx="150" cy="22" r="3.5" className="sa-dot" />
          </svg>
          <div className="sa-dash__bars">{[38, 62, 48, 80, 56, 92, 70, 84].map((h, i) => <i key={i} style={{ ["--h" as string]: `${h}%`, ["--d" as string]: `${i * 60}ms` }} />)}</div>
        </div>
      </div>
      {mods.map((m) => <div key={m.k} className={`sa-card sa-mod sa-mod--${m.k}`}><span>{m.icon}</span>{m.label}</div>)}
      <div className="sa-receipt">
        <p className="sa-card__head"><Receipt {...ic} /> POS #1042</p>
        <p><span>Total</span><b>₹3,450</b></p>
        <p className="sa-paid"><Check size={11} strokeWidth={3} aria-hidden="true" /> Paid by UPI</p>
      </div>
    </div>
  );
}
