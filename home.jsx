/* Home page. Every card, section and link is rendered from projects.js. */

const SECTION_BY_ID = Object.fromEntries(window.SECTIONS.map((s) => [s.id, s]));
const projectsOf = (id) => window.PROJECTS.filter((p) => p.section === id);

// ── Hero: title, subtitle, badge on top (centered); island full width below ──
function Hero() {
  const ghost = "inline-flex items-center gap-2 rounded-full ring-1 ring-fg/25 px-5 h-11 text-sm font-medium hover:ring-accent-text hover:text-accent-text transition";
  // Email and LinkedIn live only in the contact section (not repeated here).
  const hasLinks = L.cv || L.itch;
  return (
    <header id="top" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10 text-center">
        <h1 className="font-serif font-medium tracking-tight leading-[1.02] text-[clamp(2.8rem,7vw,6rem)]">
          {t("hero.title1")}
          <span className="sr-only"> · </span>
          <span className="block text-accent-text">{t("hero.title2")}</span>
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg md:text-xl leading-relaxed text-fg/75">
          {t("hero.sub1")}<br className="hidden sm:block" />{" "}
          {t("hero.sub2")}
        </p>

        <p className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-accent/15 ring-1 ring-accent-text/40 px-4 py-2 text-sm">
          <span className="text-accent-text"><Icon name="doc" size={16} /></span>
          {t("hero.badge")}
        </p>

        {hasLinks ? (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {L.cv ? (
              <A href={L.cv} className="inline-flex items-center gap-2 rounded-full bg-accent text-[#14120F] px-5 h-11 text-sm font-medium hover:brightness-105 transition">
                <Icon name="download" size={16} /> {t("cv")}
              </A>
            ) : null}
            {L.itch ? <A href={L.itch} className={ghost}>itch.io <Icon name="arrow-up-right" size={14} /></A> : null}
          </div>
        ) : null}
      </div>

      {/* Full-width scene. Poster + (optional) 3D share this box, so nothing shifts when 3D loads. */}
      <div id="hero-stage" className="relative mt-8 w-full h-[56svh] min-h-[360px] lg:h-[78svh]">
        <HeroScene />
      </div>
    </header>
  );
}

// ── Cards ──────────────────────────────────────────────────────────────
function ToolChips({ tools, max = 4 }) {
  if (!tools || !tools.length) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-1.5">
      {tools.slice(0, max).map((t) => <Chip key={t}>{t}</Chip>)}
    </div>
  );
}

function ProjectMeta({ label = t("role"), role, tools }) {
  return (
    <dl className="mt-5 grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-2.5 text-sm leading-relaxed">
      {role ? (<><dt className="text-fg/70">{label}</dt><dd>{role}</dd></>) : null}
      {tools && tools.length ? (
        <>
          <dt className="text-fg/70">{t("tools")}</dt>
          <dd className="flex flex-wrap gap-1.5">{tools.map((t) => <Chip key={t}>{t}</Chip>)}</dd>
        </>
      ) : null}
    </dl>
  );
}

function ProjectCard({ p }) {
  const href = projectHref(p.id);
  const badge = p.badge ? <><Icon name={p.badgeIcon || "doc"} size={12} /> {p.badge}</> : null;
  return (
    <article className="group" data-project={p.id} data-section={p.section}>
      <a href={href} tabIndex={-1} aria-hidden="true" className="block rounded-2xl overflow-hidden ring-1 ring-fg/10">
        <Media p={p} badge={badge} />
      </a>
      <div className="mt-6">
        <p className="text-sm text-fg/70 mb-2">{p.yearLabel || p.year}</p>
        <h3 className="font-serif text-3xl md:text-[2rem] leading-tight tracking-tight">
          <a href={href} className="hover:text-accent-text transition-colors">{p.shortTitle || p.title}</a>
        </h3>
        <p className="mt-3 text-fg/75 leading-relaxed">{p.summary}</p>
        <ProjectMeta role={p.roleCard || p.role} tools={p.tools} />
        <a href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-text hover:gap-3 transition-all">
          {t("viewProject")} <Icon name="arrow-right" size={16} />
        </a>
      </div>
    </article>
  );
}

function JamCard({ p }) {
  const href = projectHref(p.id);
  const main = p.links && p.links[0];
  return (
    <article className="group" data-project={p.id} data-section={p.section}>
      <a href={href} tabIndex={-1} aria-hidden="true" className="block rounded-xl overflow-hidden ring-1 ring-fg/10">
        <Media p={p} big={false} />
      </a>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-xl leading-snug">
          <a href={href} className="hover:text-accent-text transition-colors">{p.shortTitle || p.title}</a>
        </h3>
        <span className="text-sm text-fg/70">{p.year}</span>
      </div>
      {p.event ? <p className="mt-1.5 text-sm text-fg/70">{p.event}</p> : null}
      <p className="mt-2 text-sm text-fg/80">{p.role}</p>
      {p.team ? <p className="mt-1 text-sm text-fg/70">{t("teamOf", { n: p.team })}</p> : null}
      {main ? (
        <A href={main.url} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline underline-offset-4">
          {main.label} <Icon name="arrow-up-right" size={14} />
        </A>
      ) : null}
    </article>
  );
}

function OtherCard({ p }) {
  const href = projectHref(p.id);
  return (
    <article className="group flex gap-5 rounded-2xl bg-surface ring-1 ring-fg/10 p-4 sm:p-5" data-project={p.id} data-section={p.section}>
      <a href={href} tabIndex={-1} aria-hidden="true" className="w-28 sm:w-40 shrink-0 self-start rounded-lg overflow-hidden">
        <Media p={p} aspect="aspect-[4/3]" big={false} />
      </a>
      <div className="min-w-0 py-1">
        <p className="text-sm text-fg/70 mb-1">{p.yearLabel || p.year}{p.context ? ` · ${p.context}` : ""}</p>
        <h3 className="font-serif text-xl leading-snug">
          <a href={href} className="hover:text-accent-text transition-colors">{p.title}</a>
        </h3>
        <p className="mt-2 text-sm text-fg/75 leading-relaxed">{p.summary}</p>
        <ToolChips tools={p.tools} />
        <a href={href} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-text hover:gap-3 transition-all">
          {t("viewProject")} <Icon name="arrow-right" size={14} />
        </a>
      </div>
    </article>
  );
}

// ── Featured projects ──────────────────────────────────────────────────
// Large preview on the left. On the right, top to bottom: title, subtitle,
// project buttons, role, tools, "View project".
function Stack({ list, current, className = "", children }) {
  return (
    <div className={`grid ${className}`}>
      {list.map((x) => {
        const on = x.id === current;
        return (
          <div key={x.id} className={`col-start-1 row-start-1 ${on ? "" : "invisible"}`} aria-hidden={!on} {...(on ? {} : { inert: "" })}>
            {children(x)}
          </div>
        );
      })}
    </div>
  );
}

function LemonsShowcase() {
  const s = SECTION_BY_ID.lemons;
  const list = projectsOf("lemons");
  const [id, setId] = useState(list[0].id);
  const p = list.find((x) => x.id === id) || list[0];
  const href = projectHref(p.id);
  return (
    <article className="group lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start" data-project={p.id} data-section="lemons">
      <a href={href} tabIndex={-1} aria-hidden="true" className="block rounded-2xl overflow-hidden ring-1 ring-fg/10 lg:col-span-8">
        <Media
          key={p.id}
          p={p}
          aspect="aspect-video lg:aspect-[16/8.5]"
          badge={<><Icon name="lock" size={12} /> {s.notice}</>}
        />
      </a>

      <div className="mt-6 lg:mt-0 lg:col-span-4">
        <h3 className="font-serif text-4xl leading-tight tracking-tight">{s.title}</h3>
        {/* Every project is rendered in the same cell; only the selected one is visible.
            The cell takes the height of the longest one, so nothing below moves when switching. */}
        <Stack list={list} current={p.id} className="mt-3">
          {(x) => <p className="text-xl text-fg/75 leading-relaxed">{x.summary}</p>}
        </Stack>

        <div role="group" aria-label={t("chooseProject")} className="mt-6 flex flex-wrap gap-2">
          {list.map((x) => (
            <button
              key={x.id}
              type="button"
              data-project-tab={x.id}
              aria-pressed={x.id === p.id}
              onClick={() => setId(x.id)}
              className={`rounded-full px-4 h-10 text-sm transition ${
                x.id === p.id ? "bg-fg text-bg" : "ring-1 ring-fg/25 hover:ring-accent-text hover:text-accent-text"
              }`}
            >
              {x.title}
            </button>
          ))}
        </div>

        <Stack list={list} current={p.id}>
          {(x) => (
            <>
              <ProjectMeta label={t("myRole")} role={x.myRole} tools={x.tools} />
              <a href={projectHref(x.id)} className="mt-6 inline-flex items-center gap-2 text-base font-medium text-accent-text hover:gap-3 transition-all">
                {t("viewProject")} <Icon name="arrow-right" size={16} />
              </a>
            </>
          )}
        </Stack>
      </div>
    </article>
  );
}

function Featured() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-6 lg:px-10 pt-12 pb-[43px] lg:pt-16 lg:pb-[57px]">
      <SectionHead title={t("featured")} />
      <div className="space-y-[36px]">
        <div id="lemons" data-section="lemons" data-project-list="lemons">
          <LemonsShowcase />
        </div>
        <div
          id="research"
          data-section="research"
          data-project-list="research"
          className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-16"
        >
          <h3 className="lg:col-span-2 -mb-10 pt-6 font-serif text-3xl md:text-4xl tracking-tight">{SECTION_BY_ID.research.title}</h3>
          {projectsOf("research").map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}

// ── Other sections ─────────────────────────────────────────────────────
function Jams() {
  const s = SECTION_BY_ID.jams;
  return (
    <section id="jams" data-section="jams" className="mx-auto max-w-[1280px] px-6 lg:px-10 pb-24 lg:pb-32">
      <SectionHead title={s.title} className="mb-5 lg:mb-7">
        <p className="mt-4 text-fg/75">{s.note}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{s.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
      </SectionHead>
      <div className="grid gap-8 md:grid-cols-3" data-project-list="jams">
        {projectsOf("jams").map((p) => <JamCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}

function Other() {
  const s = SECTION_BY_ID.other;
  return (
    <section id="other" data-section="other" className="mx-auto max-w-[1280px] px-6 lg:px-10 pb-[43px] lg:pb-[57px]">
      <SectionHead title={s.title} className="mb-5 lg:mb-7" />
      <div className="grid gap-6 md:grid-cols-2" data-project-list="other">
        {projectsOf("other").map((p) => <OtherCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}

function Archive() {
  return (
    <section id="archive" className="mx-auto max-w-[1280px] px-6 lg:px-10 pb-24 lg:pb-32">
      <details className="border-y border-fg/15">
        <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 font-serif text-2xl md:text-3xl">
          <span>{t("archive")} <span className="font-sans text-base text-fg/70 ml-2">{t("archiveCount", { n: window.ARCHIVE.length })}</span></span>
          <span className="chev transition-transform text-fg/70"><Icon name="chevron" size={24} /></span>
        </summary>
        <ul className="pb-4">
          {window.ARCHIVE.map((a) => (
            <li key={a.title} className="border-t border-fg/10 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <span className="font-medium">{a.title}</span>
                <span className="text-sm text-fg/70">{a.year}</span>
              </div>
              <p className="mt-1.5 text-sm text-fg/75 leading-relaxed max-w-3xl">{a.text}</p>
              <p className="mt-1 text-sm text-fg/70">{t("rolePrefix")} {a.role}</p>
              {a.links && a.links.length ? (
                <p className="mt-2 flex flex-wrap gap-4 text-sm">
                  {a.links.map((l) => (
                    <A key={l.url} href={l.url} className="inline-flex items-center gap-1.5 font-medium text-accent-text hover:underline underline-offset-4">
                      {l.label} <Icon name="arrow-up-right" size={14} />
                    </A>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

// Inline **bold** for the About text.
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i} className="font-semibold text-fg">{part.slice(2, -2)}</strong>
      : part
  );
}

// Chiara's photo (SITE.photo: a cut-out portrait with a transparent background) with the
// section title. Lock-screen style depth: the title is a layer of its own; scrolling the section
// in, it rises from in front of her (over the shirt) to behind her head. On desktop the pointer
// moves the layers by different amounts. No frame: only the bottom of the photo is cut, with
// rounded corners. Until SITE.photo is set: the plain title and a placeholder.
function Portrait({ title }) {
  const src = window.SITE.photo;
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !src) return undefined;
    const set = (p, mx, my) => {
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--mx", mx.toFixed(4));
      el.style.setProperty("--my", my.toFixed(4));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { set(1, 0, 0); return undefined; }
    let tx = 0, ty = 0, mx = 0, my = 0, p = 0, raf = 0, last = performance.now();
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const onLeave = () => { tx = 0; ty = 0; };
    if (fine) { el.addEventListener("pointermove", onMove); el.addEventListener("pointerleave", onLeave); }
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      // 0 when the top of the photo enters at the bottom of the screen, 1 when its centre is at ~55%.
      const target = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.45 + r.height * 0.5)));
      const k = 1 - Math.exp(-dt * 7);
      p += (target - p) * k; mx += (tx - mx) * k; my += (ty - my) * k;
      set(p, mx, my);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); };
  }, [src]);
  if (!src) {
    return (
      <div>
        <SectionHead title={title} className="mb-6 lg:mb-8" />
        <div role="img" aria-label={t("photo.soon")} className="aspect-[4/5] w-full max-w-[260px] lg:max-w-[340px] rounded-2xl grid place-items-center border-2 border-dashed border-fg/20 bg-surface text-fg/40">
          <span className="text-xs font-mono">{t("photo.soon")}</span>
        </div>
      </div>
    );
  }
  return (
    <div ref={box} className="portrait relative aspect-[4/5] w-full max-w-[300px] lg:max-w-[360px] mx-auto lg:mx-0 lg:self-end" style={{ "--p": 0, "--mx": 0, "--my": 0 }}>
      <div className="portrait-glow" aria-hidden="true" />
      <h2 className="portrait-title">{title}</h2>
      <div className="portrait-clip">
        <img src={src} alt={window.SITE.name} width="800" height="1200" loading="lazy" decoding="async" className="portrait-subject select-none" draggable="false" />
      </div>
      <span className="portrait-title portrait-front" aria-hidden="true">{title}</span>
    </div>
  );
}

function About() {
  if (!window.ABOUT || !window.ABOUT.length) return null;
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-6 lg:px-10 pb-24 lg:pb-32">
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Portrait title={t("about")} />
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-fg/80 text-justify hyphens-auto">
          {window.ABOUT.map((p) => <p key={p}><Rich text={p} /></p>)}
        </div>
      </div>
    </section>
  );
}

// Everything a skill can be counted on: projects, project parts and archive entries, with their year.
function skillUnits() {
  const out = [];
  window.PROJECTS.forEach((p) => {
    if (p.parts && p.parts.length) p.parts.forEach((x) => out.push({ key: `${p.id}/${x.title}`, title: x.title, year: +x.year, tools: x.tools || p.tools || [], href: projectHref(p.id) }));
    else out.push({ key: p.id, title: p.chipTitle || p.shortTitle || p.title, year: +p.year, tools: p.tools || [], href: projectHref(p.id) });
  });
  (window.ARCHIVE || []).forEach((a) => out.push({ key: `archive/${a.title}`, title: a.title, year: +a.year, tools: [], href: "#archive" }));
  return out;
}

// [2022, 2025, 2026] -> "2022, 2025–26"
function yearSpans(list) {
  const u = [...new Set(list)].sort();
  const out = [];
  for (let i = 0; i < u.length; i++) {
    let j = i;
    while (j + 1 < u.length && u[j + 1] === u[j] + 1) j++;
    out.push(i === j ? String(u[i]) : `${u[i]}–${out.length ? String(u[j]).slice(2) : u[j]}`);
    i = j;
  }
  return out.join(", ");
}

// One row per skill: count and years from the projects (SKILLS in projects.js), click = the projects.
function skillRows(units, latest) {
  const byKey = Object.fromEntries(units.map((u) => [u.key, u]));
  return (s) => {
    const used = units.filter((u) => (s.tools || []).some((x) => u.tools.includes(x)) || (s.projects || []).includes(u.key));
    const extra = s.extra || [];
    const n = used.length + extra.reduce((a, e) => a + (e.count || 1), 0);
    const ys = [...used.map((u) => u.year), ...extra.filter((e) => e.year).map((e) => e.year)];
    const u = [...new Set(ys)].sort();
    const continuous = u.length > 1 && u[u.length - 1] === latest && u.every((y, i) => i === 0 || y === u[i - 1] + 1);
    const when = s.since ? t("skills.since", { y: s.since }) : continuous ? t("skills.since", { y: u[0] }) : yearSpans(u);
    const count = n === 1 ? t("skills.one") : t("skills.n", { n: `${n}${s.since ? "+" : ""}` });
    return { n, meta: n ? `${count} · ${when}` : "", used: used.sort((a, b) => b.year - a.year), extra };
  };
}

function Skills() {
  const units = useMemo(skillUnits, []);
  const latest = Math.max(...units.map((u) => u.year));
  const row = useMemo(() => skillRows(units, latest), [units, latest]);
  const [open, setOpen] = useState("Unity");
  const groups = window.SKILLS.filter(([, list]) => list.some((s) => typeof s !== "string"));
  const chips = window.SKILLS.filter(([, list]) => list.every((s) => typeof s === "string"));
  return (
    <section id="skills" className="mx-auto max-w-[1280px] px-6 lg:px-10 pb-24 lg:pb-32">
      <SectionHead title={t("skills")}>
        <p className="mt-4 font-mono text-xs text-fg/70">{t("skills.note")}</p>
      </SectionHead>
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-3">
        {groups.map(([group, list]) => (
          <div key={group}>
            <h3 className="text-sm text-fg/70 mb-3">{group}</h3>
            <ul className="border-t border-fg/15">
              {list.map((s) => {
                const r = row(s);
                const isOpen = open === s.name;
                const id = `skill-${s.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
                return (
                  <li key={s.name} className="border-b border-fg/15">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : s.name)}
                      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 rounded-lg px-2 py-2.5 text-left transition hover:bg-fg/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <span className={`text-base ${isOpen ? "font-semibold" : ""}`}>{s.label || s.name}</span>
                      <span className="font-mono text-[11px] text-fg/70 text-right">{r.meta}</span>
                      <span className="col-span-2 flex gap-1" aria-hidden="true">
                        {Array.from({ length: 12 }, (_, i) => (
                          <span key={i} className={`h-1.5 w-full max-w-[22px] rounded-full ${i < r.n ? "bg-accent" : "bg-fg/10"}`} />
                        ))}
                      </span>
                    </button>
                    {isOpen ? (
                      <ul id={id} className="flex flex-wrap gap-2 px-2 pt-1 pb-4">
                        {r.used.map((u) => (
                          <li key={u.key}>
                            <a href={u.href} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-[13px] ring-1 ring-fg/25 hover:ring-accent-text transition">
                              {u.title} <span className="font-mono text-[11px] text-fg/60">{u.year}</span>
                              <span className="text-accent-text"><Icon name="arrow-right" size={13} /></span>
                            </a>
                          </li>
                        ))}
                        {r.extra.map((e) => (
                          <li key={e.title} title={t("skills.offsite")} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-[13px] text-fg/70 border border-dashed border-fg/25">
                            {e.title}{e.year ? <span className="font-mono text-[11px]">{e.year}</span> : null}
                            <span className="sr-only"> ({t("skills.offsite")})</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {chips.map(([group, list]) => (
          <div key={group}>
            <h3 className="text-sm text-fg/70 mb-4">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {list.map((s) => (
                <li key={s} className="rounded-full bg-accent text-[#14120F] px-4 py-2 text-sm font-medium">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── App ─────────────────────────────────────────────────────────────────
function App() {
  const [dark, toggle] = useTheme();
  const view = useView();

  // Deep links (#lemons, #research, #jams, #other...): the page is rendered after load,
  // so jump to the anchor once it exists. Works in both views.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const go = () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: "start", behavior: "instant" }); };
    requestAnimationFrame(() => requestAnimationFrame(go));
  }, []);

  return (
    <div className="min-h-screen">
      <Nav dark={dark} onToggle={toggle} />
      <Hero />
      <main id="main">
        {/* Same data, two views: the 3D flight or the list. */}
        {view === "3d" ? <Flight /> : (
          <>
            <Featured />
            <Other />
            <Jams />
          </>
        )}
        <div data-projects-end="" aria-hidden="true"></div>
        <Archive />
        <About />
        <Skills />
      </main>
      <Contact />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
