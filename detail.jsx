/* Project detail route: project.html?p=<id>. Everything is read from projects.js. */

const SEC = Object.fromEntries(window.SECTIONS.map((s) => [s.id, s]));

function getProjectId() {
  try { return new URLSearchParams(window.location.search).get("p") || ""; } catch (e) { return ""; }
}

function Sidebar({ p }) {
  const sec = SEC[p.section];
  const rows = [];
  rows.push([t("role"), <span key="r">{p.role}</span>]);
  if (p.tools && p.tools.length) {
    rows.push([t("tools"), <span key="t" className="flex flex-wrap gap-1.5">{p.tools.map((t) => <Chip key={t}>{t}</Chip>)}</span>]);
  }
  if (p.team) rows.push([t("teamSize"), <span key="s">{t("people", { n: p.team })}</span>]);
  const when = p.period || p.yearLabel || p.year;
  if (when) rows.push([p.period ? t("period") : t("year"), <span key="y">{when}</span>]);
  if (p.context) rows.push([t("context"), <span key="c">{p.context}</span>]);
  if (p.event) rows.push([t("event"), <span key="e">{p.event}</span>]);
  if (p.theme) rows.push([t("theme"), <span key="th">{p.theme}</span>]);
  if (p.credits) rows.push([t("credits"), <span key="cr">{p.credits}</span>]);
  return (
    <div className="lg:sticky lg:top-24 rounded-2xl bg-surface ring-1 ring-fg/10 p-6">
      <dl className="divide-y divide-fg/10 text-sm">
        {rows.map(([k, v], i) => (
          <div key={k} className={i === 0 ? "pb-4" : i === rows.length - 1 ? "pt-4" : "py-4"}>
            <dt className="text-fg/70">{k}</dt>
            <dd className="mt-1.5 text-base leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Hero({ p }) {
  // Real video only when one is provided; otherwise the cover, with no play button.
  if (p.video) {
    return (
      <div className="mt-6 rounded-2xl overflow-hidden ring-1 ring-fg/10 bg-black aspect-video">
        <video
          className="h-full w-full"
          controls
          playsInline
          preload="none"
          poster={p.poster || undefined}
          src={p.video}
        >
          <track kind="captions" />
        </video>
      </div>
    );
  }
  return (
    <div className="group mt-6 rounded-2xl overflow-hidden ring-1 ring-fg/10">
      <Media p={p} aspect="aspect-video" />
    </div>
  );
}

// Full-screen viewer for gallery images: click an image to open it, then move through the
// same gallery with the arrows at the bottom, the keyboard (← → Esc) or a swipe on touch screens.
function Lightbox({ items, index, onIndex, onClose }) {
  const n = items.length;
  const g = items[index];
  const closeRef = useRef(null);
  const touch = useRef(null);
  const go = (d) => onIndex((index + d + n) % n);
  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus({ focusVisible: false });
    return () => {
      document.body.style.overflow = prevOverflow;
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && n > 1) go(1);
      else if (e.key === "ArrowLeft" && n > 1) go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const btn = "grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent transition";
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("gallery")}
      className="fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={(e) => { const p = e.touches[0]; touch.current = { x: p.clientX, y: p.clientY }; }}
      onTouchEnd={(e) => {
        const s = touch.current; touch.current = null;
        if (!s || n < 2) return;
        const p = e.changedTouches[0], dx = p.clientX - s.x, dy = p.clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex justify-end p-3 sm:p-4">
        <button ref={closeRef} type="button" onClick={onClose} className={btn} aria-label={t("close")}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div
        className="flex-1 min-h-0 flex flex-col items-center justify-center px-3 sm:px-8"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <img
          key={g.src}
          src={g.src}
          alt={g.alt || ""}
          className={"max-h-full max-w-full object-contain " + (g.cutout ? "" : "rounded-lg")}
        />
      </div>
      {g.caption ? <p className="mx-auto max-w-3xl px-6 pt-3 text-center text-sm leading-relaxed text-white/80">{g.caption}</p> : null}
      <div className="flex items-center justify-center gap-6 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        {n > 1 ? (
          <>
            <button type="button" onClick={() => go(-1)} className={btn} aria-label={t("prevImage")}><Icon name="arrow-left" size={20} /></button>
            <span className="min-w-[4rem] text-center font-mono text-sm text-white/80" aria-live="polite">{index + 1} / {n}</span>
            <button type="button" onClick={() => go(1)} className={btn} aria-label={t("nextImage")}><Icon name="arrow-right" size={20} /></button>
          </>
        ) : null}
      </div>
    </div>
  );
}

// Wraps a gallery image so a click opens it in the viewer.
function Zoom({ onOpen, label, className = "", style, children }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      style={style}
      className={"block cursor-zoom-in text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-xl " + className}
    >
      {children}
    </button>
  );
}

function Parts({ parts, onOpen }) {
  return (
    <div className="mt-6 space-y-6">
      {parts.map((x) => (
        <div key={x.title} className="rounded-2xl bg-surface ring-1 ring-fg/10 p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl">{x.title}</h3>
            <span className="text-sm text-fg/70">{x.year} · {x.team}</span>
          </div>
          <p className="mt-3 text-fg/80 leading-relaxed">{x.text}</p>
          <p className="mt-3 text-sm leading-relaxed"><span className="block text-fg/70">{t("role")}</span>{x.role}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{x.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
          {x.gallery && x.gallery.length ? (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {x.gallery.map((g, gi) => (
                <Zoom key={g.src} onOpen={() => onOpen(x.gallery, gi)} label={t("openImage") + ": " + (g.alt || x.title)} className="rounded-lg">
                <img
                  src={g.src}
                  alt={g.alt || ""}
                  width={g.width}
                  height={g.height}
                  loading="lazy"
                  decoding="async"
                  // Same box for every image of the part (average ratio), so they line up.
                  style={{ aspectRatio: x.gallery.reduce((n, i) => n + i.width / i.height, 0) / x.gallery.length }}
                  className="w-full object-cover rounded-lg ring-1 ring-fg/10"
                />
                </Zoom>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Detail({ dark, toggle }) {
  const id = getProjectId();
  const list = window.PROJECTS;
  const idx = list.findIndex((x) => x.id === id);
  const p = idx >= 0 ? list[idx] : null;
  const next = p ? list[(idx + 1) % list.length] : null;
  const [box, setBox] = useState(null); // { items, i } while the image viewer is open
  const openAt = (items, i) => setBox({ items, i });

  useEffect(() => {
    document.title = p ? `${p.shortTitle || p.title} — ${window.SITE.name}` : `${t("notFound")} — ${window.SITE.name}`;
  }, [p]);

  const linkCard = "group flex items-center justify-between gap-4 rounded-2xl bg-surface ring-1 ring-fg/10 px-6 py-5 hover:ring-accent-text transition";

  if (!p) {
    return (
      <div className="min-h-screen">
        <Nav dark={dark} onToggle={toggle} detail />
        <main id="main" className="mx-auto max-w-[1280px] px-6 lg:px-10 pt-32 pb-24">
          <h1 className="font-serif text-4xl">{t("notFound")}</h1>
          <a href="index.html#lemons" className="mt-6 inline-flex items-center gap-2 text-accent-text font-medium">
            <Icon name="arrow-left" size={16} /> {t("allProjects")}
          </a>
        </main>
      </div>
    );
  }

  const sec = SEC[p.section];
  const badge = sec.notice;

  return (
    <div className="min-h-screen">
      <Nav dark={dark} onToggle={toggle} detail />
      <main id="main" className="mx-auto max-w-[1280px] px-6 lg:px-10 pt-28 pb-24" data-project={p.id} data-section={p.section}>
        <a href={`index.html#${p.section}`} className="inline-flex items-center gap-2 text-sm text-fg/75 hover:text-accent-text transition-colors">
          <Icon name="arrow-left" size={16} /> {sec.title}
        </a>

        <Hero p={p} />

        <div className="mt-10 max-w-3xl">
          {p.badge ? (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/15 ring-1 ring-accent-text/40 px-3.5 py-1.5 text-sm">
              <span className="text-accent-text"><Icon name={p.badgeIcon || "doc"} size={14} /></span> {p.badge}
            </p>
          ) : null}
          {badge ? (
            <p className="mb-4 ml-0 inline-flex items-center gap-2 rounded-full ring-1 ring-fg/20 px-3.5 py-1.5 text-sm text-fg/80">
              <Icon name={sec.noticeIcon || "lock"} size={14} /> {badge}
            </p>
          ) : null}
          <h1 className="font-serif font-medium tracking-tight leading-[1.06] text-[clamp(2.2rem,4.6vw,3.8rem)]">
            {p.title}
          </h1>
          <p className="mt-4 text-xl text-fg/75 leading-relaxed">{p.summary}</p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 order-2 lg:order-1">
            {p.myRole ? (
              <>
                <h2 className="font-serif text-3xl">{t("myRole")}</h2>
                <p className="mt-4 text-fg/85 leading-relaxed">{p.myRole}</p>
              </>
            ) : null}

            {p.description && p.description.length ? (
              <div className={p.myRole ? "mt-10 space-y-4" : "space-y-4"}>
                {p.description.map((t) => <p key={t} className="text-fg/85 leading-relaxed">{t}</p>)}
              </div>
            ) : null}

            {p.parts ? <Parts parts={p.parts} onOpen={openAt} /> : null}
            {box ? (
              <Lightbox items={box.items} index={box.i} onIndex={(i) => setBox({ items: box.items, i })} onClose={() => setBox(null)} />
            ) : null}

            {p.contributions && p.contributions.length ? (
              <>
                <h2 className="font-serif text-3xl mt-14">{p.myRole ? t("contributions") : t("whatIDid")}</h2>
                <ul className="mt-6 space-y-4">
                  {p.contributions.map((b) => (
                    <li key={b} className="flex gap-4 leading-relaxed text-fg/85">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {p.gallery && p.gallery.length ? (
              <>
                <h2 className="font-serif text-3xl mt-14">{t("gallery")}</h2>
                {p.gallery.some((g) => g.row) ? (
                  // Collage: images with the same "row" sit side by side at equal height;
                  // each one grows in proportion to its aspect ratio, so nothing is cropped.
                  <div className="mt-6 space-y-2 sm:space-y-3">
                    {[...new Set(p.gallery.map((g) => g.row))].map((r) => (
                      <div key={r} className="flex gap-2 sm:gap-3">
                        {p.gallery.filter((g) => g.row === r).map((g) => g.cutout ? (
                          // Cut-out art (transparent PNG): no frame, a soft accent glow behind it.
                          <Zoom key={g.src} onOpen={() => openAt(p.gallery, p.gallery.indexOf(g))} label={t("openImage") + ": " + (g.alt || p.title)} className="relative min-w-0 grid place-items-center" style={{ flex: `${g.width / g.height} 1 0%` }}>
                            <div className="gallery-glow" aria-hidden="true" />
                            <img src={g.src} alt={g.alt || ""} width={g.width} height={g.height} loading="lazy" decoding="async" className="relative w-full h-auto" />
                          </Zoom>
                        ) : (
                          <Zoom key={g.src} onOpen={() => openAt(p.gallery, p.gallery.indexOf(g))} label={t("openImage") + ": " + (g.alt || p.title)} className="min-w-0" style={{ flex: `${g.width / g.height} 1 0%` }}>
                          <img
                            src={g.src}
                            alt={g.alt || ""}
                            width={g.width}
                            height={g.height}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto rounded-xl ring-1 ring-fg/10"
                          />
                          </Zoom>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={"mt-6 grid grid-cols-1 " + (p.gallery.some((g) => g.caption) ? "gap-8" : "sm:grid-cols-2 gap-4")}>
                    {p.gallery.map((g, gi) => (
                      <figure key={g.src}>
                        <Zoom onOpen={() => openAt(p.gallery, gi)} label={t("openImage") + ": " + (g.alt || p.title)} className="w-full">
                        <img
                          src={g.src}
                          alt={g.alt || ""}
                          width={g.width}
                          height={g.height}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto rounded-xl ring-1 ring-fg/10"
                        />
                        </Zoom>
                        {g.caption ? (
                          <figcaption className="mt-3 text-sm leading-relaxed text-fg/70">{g.caption}</figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                )}
              </>
            ) : null}

            {p.links && p.links.length ? (
              <>
                <h2 className="font-serif text-3xl mt-14">{t("links")}</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {p.links.map((l) => (
                    <A key={l.url} href={l.url} className={linkCard}>
                      <span className="font-medium">{l.label}</span>
                      <Icon name="arrow-up-right" size={20} />
                    </A>
                  ))}
                </div>
              </>
            ) : null}
          </div>

          <aside className="lg:col-span-4 order-1 lg:order-2" aria-label={t("projectFacts")}>
            <Sidebar p={p} />
          </aside>
        </div>

        {next ? (
          <a href={projectHref(next.id)} className="mt-20 flex items-center justify-between gap-4 border-t border-fg/15 pt-8 hover:text-accent-text transition-colors">
            <span>
              <span className="block text-sm text-fg/70">{t("nextProject")}</span>
              <span className="font-serif text-2xl">{next.shortTitle || next.title}</span>
            </span>
            <Icon name="arrow-right" size={24} />
          </a>
        ) : null}
      </main>
      <Contact />
    </div>
  );
}

function App() {
  const [dark, toggle] = useTheme();
  return <Detail dark={dark} toggle={toggle} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
