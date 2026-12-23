/* Shared pieces: icons, theme, nav, project cover/video, contact + footer.
   All content comes from projects.js (window.SITE / SECTIONS / PROJECTS / ARCHIVE). */

const { useState, useEffect, useMemo, useRef } = React;

const L = window.SITE.links;
const projectHref = (id) => `project.html?p=${encodeURIComponent(id)}`;
const isExternal = (u) => /^https?:/i.test(u);

function Icon({ name, size = 16 }) {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round",
    strokeLinejoin: "round", "aria-hidden": "true",
  };
  switch (name) {
    case "arrow-up-right": return <svg {...p}><path d="M7 17L17 7M8 7h9v9" /></svg>;
    case "arrow-right": return <svg {...p}><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
    case "arrow-left": return <svg {...p}><path d="M19 12H5M11 5l-7 7 7 7" /></svg>;
    case "download": return <svg {...p}><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></svg>;
    case "lock": return <svg {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
    case "mail": return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>;
    case "museum": return <svg {...p}><path d="M3 9l9-5 9 5" /><path d="M4 9h16M5 20h14M3 21h18" /><path d="M6 9v11M10 9v11M14 9v11M18 9v11" /></svg>;
    case "doc": return <svg {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>;
    case "linkedin": return <svg {...p} fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
    case "bolt": return <svg {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>;
    case "chevron": return <svg {...p}><path d="M6 9l6 6 6-6" /></svg>;
    case "sun": return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
    case "moon": return <svg {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>;
    case "play":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
        </svg>
      );
    default: return null;
  }
}

// Link that opens in a new tab when it points off-site
function A({ href, className = "", children, ...rest }) {
  const ext = isExternal(href);
  return (
    <a href={href} className={className} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}

// ── Theme ──────────────────────────────────────────────────────────────
function useTheme() {
  const [dark, setDark] = useState(() => !document.documentElement.classList.contains("light"));
  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
}

function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? t("theme.light") : t("theme.dark")}
      className="h-9 w-9 grid place-items-center rounded-full ring-1 ring-fg/20 hover:ring-accent-text hover:text-accent-text transition"
    >
      <Icon name={dark ? "sun" : "moon"} size={16} />
    </button>
  );
}

// ── Language ───────────────────────────────────────────────────────────
// Round flags drawn in SVG (emoji flags don't render on Windows).
function Flag({ code }) {
  const svg = { className: "h-full w-full", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" };
  let art;
  if (code === "it") {
    art = <svg viewBox="0 0 3 2" {...svg}><rect width="1" height="2" fill="#009246" /><rect x="1" width="1" height="2" fill="#F1F2F1" /><rect x="2" width="1" height="2" fill="#CE2B37" /></svg>;
  } else if (code === "es") {
    art = <svg viewBox="0 0 3 2" {...svg}><rect width="3" height="2" fill="#AA151B" /><rect y="0.5" width="3" height="1" fill="#F1BF00" /></svg>;
  } else {
    art = (
      <svg viewBox="0 0 60 30" {...svg}>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    );
  }
  return <span className="block h-[18px] w-[18px] shrink-0 rounded-full overflow-hidden ring-1 ring-fg/20">{art}</span>;
}

function LangToggle() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const cur = window.LANG;
  const names = window.LANG_NAMES;
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t("lang.label")}: ${names[cur]}`}
        onClick={() => setOpen((o) => !o)}
        className="h-9 w-9 grid place-items-center rounded-full ring-1 ring-fg/20 hover:ring-accent-text hover:text-accent-text transition"
      >
        <Flag code={cur} />
      </button>
      {open ? (
        <ul className="absolute right-0 top-full mt-2 min-w-[10rem] rounded-2xl bg-surface ring-1 ring-fg/15 p-1.5 shadow-xl">
          {Object.keys(names).map((c) => (
            <li key={c}>
              <button
                type="button"
                lang={c}
                aria-current={c === cur ? "true" : undefined}
                onClick={() => { setOpen(false); if (c !== cur) window.setLang(c); }}
                className={`w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-left hover:bg-fg/[.08] transition ${c === cur ? "text-accent-text" : ""}`}
              >
                <Flag code={c} /> {names[c]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

// ── 3D / List view (home page) ─────────────────────────────────────────
// Default: 3D on capable desktops, List on phones, low-power devices, data saver
// and prefers-reduced-motion (canRun3D, scene.jsx). The visitor's choice is remembered.
const VIEW_KEY = "view";
const PROJECT_ANCHORS = () => [...new Set(["lemons", "research", "other", "jams", ...(window.ISLANDS || []).flatMap((i) => [i.id, ...i.groups])])];

function getView() {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    if (v === "3d" || v === "list") return v;
  } catch (e) {}
  return typeof canRun3D === "function" && canRun3D() ? "3d" : "list";
}

function useView() {
  const [v, setV] = useState(getView);
  useEffect(() => {
    const on = (e) => setV(e.detail);
    window.addEventListener("viewchange", on);
    return () => window.removeEventListener("viewchange", on);
  }, []);
  return v;
}

// The project section currently on screen (same ids in both views), or null when
// the visitor is above or below the projects.
function currentProjectAnchor() {
  const vh = window.innerHeight;
  let best = null, bestTop = -Infinity;
  PROJECT_ANCHORS().forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top <= vh * 0.5 && top > bestTop) { best = id; bestTop = top; }
  });
  const end = document.querySelector("[data-projects-end]");
  if (end && end.getBoundingClientRect().top < vh * 0.3) return null;
  return best;
}

// Switch view; keep the visitor on the same project section.
function switchView(v, { persist = true, anchor } = {}) {
  const keep = anchor !== undefined ? anchor : currentProjectAnchor();
  if (persist) { try { localStorage.setItem(VIEW_KEY, v); } catch (e) {} }
  window.dispatchEvent(new CustomEvent("viewchange", { detail: v }));
  if (keep) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = document.getElementById(keep);
      if (!el) return;
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - pad, behavior: "instant" });
    }));
  }
}

function ViewToggle() {
  const v = useView();
  return (
    <div role="group" aria-label={t("view.label")} className="flex items-center h-9 rounded-full ring-1 ring-fg/20 p-[3px] text-xs font-medium">
      {[["3d", t("view.3d")], ["list", t("view.list")]].map(([k, label]) => (
        <button
          key={k}
          type="button"
          aria-pressed={v === k}
          onClick={() => { if (v !== k) switchView(k); }}
          className={`h-full rounded-full px-2.5 sm:px-3 transition ${v === k ? "bg-accent text-[#14120F]" : "text-fg/75 hover:text-accent-text"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ── Small bits ─────────────────────────────────────────────────────────
function Chip({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-fg/[.08] px-2.5 py-1 text-xs text-fg/80">
      {children}
    </span>
  );
}

function SectionHead({ title, children, className = "mb-10 lg:mb-14" }) {
  return (
    <div className={className}>
      <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-[1.05]">{title}</h2>
      {children}
    </div>
  );
}

// ── Nav ────────────────────────────────────────────────────────────────
function Nav({ dark, onToggle, detail }) {
  const base = detail ? "index.html" : "";
  const items = [[t("nav.work"), "#lemons"], [t("nav.about"), "#about"], [t("nav.skills"), "#skills"], [t("nav.contact"), "#contact"]];
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#14120F]"
      >
        {t("skip")}
      </a>
      <nav aria-label="Main" className="fixed top-0 inset-x-0 z-40 bg-bg/75 backdrop-blur-md border-b border-fg/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3 sm:gap-6">
          <a href={base + "#top"} className="flex items-center gap-2.5 font-serif text-lg whitespace-nowrap">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true"></span>
            {window.SITE.name}
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-fg/75">
            {items.map(([l, h]) => (
              <a key={h} href={base + h} className="hover:text-fg transition-colors">{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {L.cv ? (
              <A href={L.cv} className="hidden sm:inline-flex items-center gap-2 rounded-full bg-accent text-[#14120F] px-4 h-9 text-sm font-medium hover:brightness-105 transition">
                <Icon name="download" size={14} /> {t("cv")}
              </A>
            ) : null}
            <div className="flex items-center gap-2">
              {detail ? null : <ViewToggle />}
              <LangToggle />
              <ThemeToggle dark={dark} onToggle={onToggle} />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

// ── Cover / video ──────────────────────────────────────────────────────
const TONES = {
  gold:  { a: "#4a3608", b: "#15120d", glow: "245,187,0" },
  slate: { a: "#1d2c3a", b: "#0f1216", glow: "143,180,214" },
  clay:  { a: "#3d2218", b: "#14100e", glow: "224,138,108" },
  moss:  { a: "#1f2e22", b: "#0f1310", glow: "160,200,150" },
  plum:  { a: "#2c2238", b: "#120f16", glow: "186,160,224" },
  sand:  { a: "#3a3326", b: "#14120e", glow: "232,214,170" },
};

function Shape({ kind, glow }) {
  if (kind === "cube") {
    return (
      <div
        className="absolute right-[14%] top-[20%] w-[26%] aspect-square rounded-[18%] rotate-[18deg]"
        style={{
          background: `linear-gradient(145deg, rgba(${glow},.75), rgba(${glow},.12) 70%)`,
          boxShadow: `0 30px 80px rgba(${glow},.25), inset 0 1px 0 rgba(255,255,255,.35)`,
        }}
      />
    );
  }
  if (kind === "ring") {
    return (
      <div
        className="absolute right-[12%] top-[16%] w-[34%] aspect-square rounded-full"
        style={{
          border: `clamp(6px,1.4vw,18px) solid rgba(${glow},.7)`,
          boxShadow: `0 0 80px rgba(${glow},.3), inset 0 0 40px rgba(${glow},.2)`,
        }}
      />
    );
  }
  return (
    <div
      className="absolute right-[12%] top-[16%] w-[34%] aspect-square rounded-full"
      style={{
        background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.55), rgba(${glow},.6) 28%, rgba(${glow},.14) 62%, transparent 72%)`,
        boxShadow: `0 40px 90px rgba(${glow},.22)`,
      }}
    />
  );
}

/* Project cover. Uses p.poster when set, otherwise a clean generated cover.
   A play button shows only when p.video exists. No durations, no fake labels.
   Must sit inside an element with class "group" for the hover effect. */
function Media({ p, aspect = "aspect-video", badge = null, big = true, className = "" }) {
  const tone = TONES[p.tone || "gold"];
  const alt = p.posterAlt || t("cover", { t: p.shortTitle || p.title });
  const generated = !p.poster;
  return (
    <div
      {...(generated ? { role: "img", "aria-label": alt } : {})}
      className={`relative overflow-hidden ${aspect} ${className}`}
      style={{ background: `linear-gradient(140deg, ${tone.a}, ${tone.b})` }}
    >
      {p.poster ? (
        <img
          src={p.poster}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="absolute inset-0 transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
          style={{
            background: `radial-gradient(50% 60% at 72% 38%, rgba(${tone.glow},.42), transparent 70%), radial-gradient(40% 50% at 18% 88%, rgba(${tone.glow},.16), transparent 70%)`,
          }}
        >
          <div
            className="absolute inset-0 opacity-[.16]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)",
              backgroundSize: "40px 40px",
              WebkitMaskImage: "linear-gradient(to top, black, transparent 70%)",
              maskImage: "linear-gradient(to top, black, transparent 70%)",
            }}
          />
          <Shape kind={p.shape} glow={tone.glow} />
        </div>
      )}

      {p.video ? (
        <span className="absolute inset-0 grid place-items-center">
          <span
            className={`${big ? "h-16 w-16" : "h-11 w-11"} rounded-full bg-accent text-[#14120F] grid place-items-center shadow-[0_8px_30px_rgba(0,0,0,.45)] transition-transform motion-safe:group-hover:scale-110`}
          >
            <Icon name="play" size={big ? 24 : 18} />
          </span>
        </span>
      ) : null}

      {badge ? (
        <span className="absolute left-3 top-3 right-3 inline-flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] leading-snug text-[#F6F2EA] backdrop-blur">
          {badge}
        </span>
      ) : null}
    </div>
  );
}

// ── Contact + footer ───────────────────────────────────────────────────
function Contact() {
  // Contact: just two buttons (email, LinkedIn). No form.
  const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-accent text-[#14120F] px-6 h-12 text-base font-medium hover:brightness-105 transition";
  return (
    <>
      <section id="contact" className="mx-auto max-w-[1280px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="rounded-3xl bg-surface ring-1 ring-fg/10 p-8 md:p-14 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight">
              {t("contact.title")}
            </h2>
            <p className="mt-5 text-lg text-fg/75 max-w-lg">
              {t("contact.sub")}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            {L.email ? (
              <a href={`mailto:${L.email}`} className={btn}>
                <Icon name="mail" size={18} /> {t("contact.email")}
              </a>
            ) : null}
            {L.linkedin ? (
              <A href={L.linkedin} className={btn}>
                <Icon name="linkedin" size={18} /> LinkedIn
              </A>
            ) : null}
          </div>
        </div>
      </section>
      <footer className="mx-auto max-w-[1280px] px-6 lg:px-10 pb-10 flex flex-wrap items-center justify-between gap-3 text-sm text-fg/70">
        <span>© 2026 {window.SITE.name}</span>
        <span>{t("footer.tagline")}</span>
      </footer>
    </>
  );
}
