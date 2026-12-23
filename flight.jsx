/* 3D view of the project sections: a scroll-driven flight over floating islands.

   - Reads the same data as the list view: window.ISLANDS -> SECTIONS -> PROJECTS.
     Nothing is duplicated; adding an island to ISLANDS adds it everywhere here.
   - All text, links and thumbnails are plain HTML next to the canvas. The canvas is
     decorative (aria-hidden) and three.js is loaded lazily, only in this view.
   - One canvas for the whole thing, hub included: this section is pulled up under the
     hero, and the camera frames the hub inside the hero's island box (#hero-stage), so
     the plane and its trail go from the hero to the islands without a seam.
   - Scroll layout (in viewport heights, from the top of the page): during the first
     DIVE_VH the plane leaves its orbit and descends; then for each island FLY (the plane
     travels) + HOLD (it hovers, the cards are shown).
   - The dashed line is drawn behind the plane only, as a trail. */

const FLIGHT = { fly: 1.15, hold: 0.85, tail: 0.45 };
const DIVE_VH = 0.9;
const FLIGHT_SEG = FLIGHT.fly + FLIGHT.hold;

const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const easeOut = (x) => 1 - (1 - x) * (1 - x); // first leg: the plane is already flying when it enters

function flightIslands() {
  const byId = Object.fromEntries(window.SECTIONS.map((s) => [s.id, s]));
  return (window.ISLANDS || [])
    .map((isl) => {
      const groups = isl.groups
        .map((gid) => ({ section: byId[gid], projects: window.PROJECTS.filter((p) => p.section === gid) }))
        .filter((g) => g.section && g.projects.length);
      const first = groups[0] && groups[0].section;
      return {
        ...isl,
        groups,
        title: first ? first.title : "",
        // Name used for the progress dots: the title, or the projects when the title is hidden.
        name: isl.hideTitle ? groups.flatMap((g) => g.projects.map((p) => p.shortTitle || p.title)).join(" · ") : first ? first.title : "",
      };
    })
    .filter((i) => i.groups.length);
}

// Where the flight is, from the section's position on screen.
function flightProgress(section, n) {
  const s = window.scrollY / window.innerHeight - DIVE_VH;
  let u = 0, active = -1;
  if (s >= 0) {
    const rel = s;
    const k = Math.floor(rel / FLIGHT_SEG);
    const l = rel - k * FLIGHT_SEG;
    if (k >= n) {
      u = n;
      active = n - 1;
    } else {
      u = k + (l < FLIGHT.fly ? (k === 0 ? easeOut : easeInOut)(l / FLIGHT.fly) : 1);
      if (l >= FLIGHT.fly * 0.72) active = k;
    }
  }
  return { s, u, active };
}

// Scroll position at which the plane has reached island i.
function arrivalY(i) {
  return (i * FLIGHT_SEG + FLIGHT.fly + DIVE_VH) * window.innerHeight;
}

// ── three.js scene ─────────────────────────────────────────────────────
function mountFlight({ mount, section, islands, labels, onReady }) {
  const THREE = window.THREE;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  mount.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  const kit = window.IslandKit.create(THREE);
  kit.lights(scene);

  // One world for the whole page: the hub (drawn where the hero's island box is) at the
  // origin, then the project islands alternating left / right, going down.
  const n = islands.length;
  // HUB_DROP: extra room under the (bigger) hub, the gap between its tip and the first island
  // is a third wider than the gap between the other islands.
  const GAP_Y = 7, SIDE_X = 5.2, HUB_DROP = 3.1;
  const centres = [new THREE.Vector3(0, 0, 0)];
  islands.forEach((_, i) => centres.push(new THREE.Vector3((i % 2 === 0 ? -1 : 1) * SIDE_X, -(i + 1) * GAP_Y - HUB_DROP, 0)));

  const hub = kit.build("hub");
  hub.scale.setScalar(kit.HUB.scale);
  scene.add(hub);
  const groups = islands.map((isl, i) => kit.build(isl.theme, { rocks: i < islands.length - 1 }));
  groups.forEach((g, i) => {
    g.position.copy(centres[i + 1]);
    g.rotation.y = i % 2 ? -0.5 : 0.5;
    scene.add(g);
  });

  // Orbit around the hub (the plane circles there while the page is at the top).
  const { R, RZ, Y: OY } = kit.HUB;
  const orbitPts = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    orbitPts.push(new THREE.Vector3(Math.cos(a) * R, OY, Math.sin(a) * RZ));
  }
  const orbit = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(orbitPts),
    new THREE.LineDashedMaterial({ color: kit.GOLD, transparent: true, opacity: 0.4, dashSize: 0.14, gapSize: 0.26 })
  );
  orbit.computeLineDistances();
  scene.add(orbit);

  // Hover points above each island, on the side of its cards; the first one is where the
  // descent from the hub ends and the island-to-island flight begins.
  const hover = centres.map((c, i) =>
    i === 0 ? new THREE.Vector3(R + 1.5, -3.2, 2.8) : new THREE.Vector3(c.x + (c.x < 0 ? 2.4 : -2.4), c.y + 1.9, 1.4)
  );
  // Island-to-island path: one cubic per leg. Every leg leaves and reaches its hover point
  // going straight down (same direction in and out: no kinks), so where the path changes side there is a
  // wide, round swing instead of a sharp corner. t = u / n, so hover k is exactly at u = k.
  // The first leg is the exception: it carries on the descent's wide right-hand curve,
  // leaving hover[0] diagonally (down-left) with long handles, like one big Bézier swing.
  const D0 = new THREE.Vector3(-1, -1.1, 0).normalize();
  const legs = hover.slice(0, -1).map((A, k) => {
    const B = hover[k + 1], dy = Math.abs(A.y - B.y);
    return new THREE.CubicBezierCurve3(
      A.clone(),
      k === 0 ? A.clone().addScaledVector(D0, 3.4) : A.clone().add(new THREE.Vector3(0, -dy * 0.55, 0)),
      B.clone().add(new THREE.Vector3(0, dy * 0.55, 0)),
      B.clone()
    );
  });
  class LegPath extends THREE.Curve {
    getPoint(t, target = new THREE.Vector3()) {
      if (!legs.length) return target.copy(hover[0]);
      const x = Math.min(Math.max(t, 0), 1) * legs.length;
      const k = Math.min(Math.floor(x), legs.length - 1);
      return legs[k].getPoint(x - k, target);
    }
  }
  const curve = new LegPath();

  // Descent: from the departure point (right-hand end of the orbit), curving out to the right;
  // the first leg then swings back left to Lemons, starting the zig-zag between the islands.
  const A_DEPART = 0;
  const descent = new THREE.CubicBezierCurve3(
    new THREE.Vector3(R, OY, 0),
    // Leaves along the orbit (forwards, towards the camera), swells out to the right and
    // reaches hover[0] heading down-left, the way the first leg leaves it: no corners.
    new THREE.Vector3(R + 0.4, OY - 0.2, 2.6),
    hover[0].clone().addScaledVector(D0, -2.4),
    hover[0].clone()
  );

  // Dashed trails, drawn only behind the plane.
  const dashed = (pts, opacity) => {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineDashedMaterial({ color: kit.GOLD, transparent: true, opacity, dashSize: 0.16, gapSize: 0.26 })
    );
    line.computeLineDistances();
    line.geometry.setDrawRange(0, 0);
    scene.add(line);
    return line;
  };
  const DESC_N = 120, PATH_N = Math.max(60, n * 60);
  const descTrail = dashed(descent.getPoints(DESC_N), 0.5);
  const path = dashed(curve.getPoints(PATH_N), 0.4);

  const { plane, roll, prop } = kit.biplane();
  const holder = new THREE.Group();
  plane.rotation.y = -Math.PI / 2; // model faces +x; holder.lookAt aims +z
  holder.add(plane);
  scene.add(holder);

  // The hero's island box: the hub is framed there exactly as the old hero scene did.
  const stage = document.getElementById("hero-stage");
  let w = 1, h = 1, portrait = false, boxTop = 0, boxH = 1, barH = 64;
  const layout = () => {
    w = Math.max(mount.clientWidth, 1);
    h = Math.max(mount.clientHeight, 1);
    portrait = w / h < 1.05;
    const bar = document.querySelector('nav[aria-label="Main"]');
    barH = bar ? bar.getBoundingClientRect().height : 64;
    if (stage) {
      const r = stage.getBoundingClientRect();
      boxTop = r.top + window.scrollY;
      boxH = Math.max(r.height, 1);
    }
    renderer.setSize(w, h, false);
  };

  const smooth = (a, b, x) => { const k = Math.min(Math.max((x - a) / (b - a), 0), 1); return k * k * (3 - 2 * k); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const tmp = new THREE.Vector3(), tan = new THREE.Vector3(), tan2 = new THREE.Vector3(), look = new THREE.Vector3();
  const head = new THREE.Vector3(0, 0, 1);
  const probeCam = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  const heroPos = new THREE.Vector3(), heroLook = new THREE.Vector3(), flyPos = new THREE.Vector3(), flyLook = new THREE.Vector3();
  const at = (u) => Math.min(Math.max(u / Math.max(n, 1), 0), 1);
  let uS = 0, bank = 0, t = kit.sync.t, last = performance.now(), raf = 0, visible = false, first = true;
  const sync = kit.sync;
  let dive = 0, ang = sync.ang, launched = false, qCur = 0, sm = window.scrollY;
  const mouse = { x: kit.sync.mx, tx: kit.sync.mx };
  const onMove = (e) => { mouse.tx = (e.clientX / window.innerWidth) * 2 - 1; };
  window.addEventListener("mousemove", onMove, { passive: true });

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.05)); // rAF time can precede `last`
    last = now;
    t += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.04;

    const vh = window.innerHeight;
    const { u, s } = flightProgress(section, n);
    uS += (u - uS) * (1 - Math.exp(-dt * 5));
    const diveTarget = Math.min(Math.max(window.scrollY / (vh * DIVE_VH), 0), 1);
    dive += (diveTarget - dive) * (1 - Math.exp(-dt * 9));
    if (Math.abs(diveTarget - dive) < 0.001) dive = diveTarget;

    if (dive < 1 || uS < 0.0005) {
      // ── Hero part. backY is the scroll at which the hub is fully in view (tip of the cone
      //    included). Before it the plane just orbits, smoothly, whatever the scroll; at it the
      //    plane moves quickly to the departure point (right-hand end of the oval); scrolling
      //    on from there drives the descent (eased) until the flight begins.
      const TAU = Math.PI * 2;
      const diveEnd = DIVE_VH * vh;
      // Where the tip of the hub's cone sits in the hero box (hero camera), as a 0..1 fraction.
      kit.HUB.heroCamera(probeCam.position, look, w / boxH);
      probeCam.aspect = w / boxH; probeCam.lookAt(look); probeCam.updateProjectionMatrix(); probeCam.updateMatrixWorld();
      const tipF = (1 - tmp.set(0, -3.25 * kit.HUB.scale, 0).project(probeCam).y) / 2;
      const backY = Math.min(Math.max(boxTop + boxH * Math.min(tipF + 0.01, 1) - vh, 1), diveEnd * 0.6);
      sm += (window.scrollY - sm) * (1 - Math.exp(-dt * 9));
      if (Math.abs(window.scrollY - sm) < 0.5) sm = window.scrollY;
      const qTarget = smooth(backY, diveEnd, sm);
      if (sm < backY && qCur < 0.002) {
        // Hub not fully in view yet: plain, smooth orbit (time-based, scroll has no effect).
        ang += dt * kit.HUB.SPEED;
      } else {
        // Hub fully in view: quick move to the departure point (the only abrupt one),
        // the short way round; the descent then follows the scroll.
        let d = (A_DEPART - ang) % TAU;
        if (d > Math.PI) d -= TAU;
        if (d < -Math.PI) d += TAU;
        ang += d * (1 - Math.exp(-dt * 14));
        if (Math.abs(d) < 0.002) ang += d;
      }
      launched = qTarget > 0 || qCur > 0.002;
      qCur = qCur + (qTarget - qCur) * (1 - Math.exp(-dt * 6));
      if (qCur < 0.0005 && qTarget === 0) qCur = 0;
      const a = ang;
      // Hand the state to the list view (if the plane has left the oval: back to the start).
      sync.t = t; sync.mx = mouse.x; sync.ang = launched ? kit.HUB.START : ang;
      holder.position.set(Math.cos(a) * R, OY + Math.sin(a * 2) * 0.1, Math.sin(a) * RZ);
      tan.set(-Math.sin(a) * R, Math.cos(a * 2) * 0.2, Math.cos(a) * RZ).normalize(); // nose: forwards on the orbit
      let hb = -0.28;
      const q = qCur;
      if (q > 0) {
        descent.getPoint(q, holder.position);
        descent.getTangent(q, tan);
        hb = -0.28 + 0.55 * Math.sin(Math.PI * Math.min(q * 1.4, 1));
      }
      descTrail.geometry.setDrawRange(0, Math.floor(q * DESC_N) + (q > 0 ? 1 : 0));
      path.geometry.setDrawRange(0, 0);
      bank = 0;
      head.copy(tan).normalize();
      holder.lookAt(look.copy(holder.position).add(tan));
      roll.rotation.x = hb;
    } else {
      // ── Flight from island to island: nose along the tangent, banking into turns.
      sync.t = t; sync.mx = mouse.x; sync.ang = kit.HUB.START; // off the oval: list view restarts there
      const tt = at(uS);
      curve.getPoint(tt, tmp);
      curve.getTangent(tt, tan);
      curve.getTangent(Math.min(tt + 0.02, 1), tan2);
      const moving = Math.abs(u - uS) + Math.abs(u - Math.round(u)) > 0.01;
      tan.y *= 0.35;
      if (!moving) tan.set(tmp.x < 0 ? 1 : -1, 0, 0.35); // idle: face the cards' side
      // Always keep some forward (towards the camera) component, so where the path turns
      // round the heading sweeps through the front instead of flipping left/right.
      tan.z = Math.max(tan.z, 0.45);
      tan.normalize();
      // Smoothed heading: the nose turns gradually from one direction to the other.
      head.lerp(tan, 1 - Math.exp(-dt * 2.2)).normalize();
      const targetBank = moving ? Math.max(-0.35, Math.min(0.35, (tan2.x - tan.x) * 6)) : 0;
      bank += (targetBank - bank) * (1 - Math.exp(-dt * 4));
      holder.position.set(tmp.x, tmp.y + Math.sin(t * 1.6) * 0.07 * Math.min(uS * 4, 1), tmp.z);
      holder.lookAt(look.copy(holder.position).add(head));
      roll.rotation.x = -bank + Math.sin(t * 1.1) * 0.06 * Math.min(uS * 4, 1);
      descTrail.geometry.setDrawRange(0, DESC_N + 1);
      path.geometry.setDrawRange(0, Math.floor(tt * PATH_N) + 1);
    }
    prop.rotation.x = t * 30;

    // ── Camera. Hero part: the old hero camera, framing the hub inside the hero's box and
    // scrolling with the page (a window onto that frame). Flight part: follows the plane.
    // The two are blended at the start of the first leg.
    const ha = w / boxH;
    kit.HUB.heroCamera(heroPos, heroLook, ha); // same framing as the list view
    const heroOff = window.scrollY - boxTop;

    const pt = curve.getPoint(at(uS), tmp);
    const k = Math.max(0, Math.min(Math.floor(uS), n)), f = uS - k;
    const cA = centres[Math.min(Math.max(k, 1), n)], cB = centres[Math.min(Math.max(k + 1, 1), n)];
    const isleX = cA.x + (cB.x - cA.x) * f;
    let cx, dist, lookDown;
    const fa = w / h;
    if (portrait) {
      cx = isleX * 0.95;
      dist = Math.max(13, 3.6 / (Math.tan((19 * Math.PI) / 180) * fa));
      lookDown = 3.6;
    } else {
      cx = pt.x * 0.22;
      dist = fa > 1.6 ? 15 : 15 * Math.pow(1.6 / fa, 0.6);
      lookDown = 1.3;
    }
    const ly = Math.min(pt.y, hover[1].y) - lookDown;
    flyPos.set(cx, ly + 2.2, dist);
    flyLook.set(cx, ly, 0);

    const bw = smooth(0, 0.75, s); // 0 = hero camera, 1 = flight camera
    camera.position.lerpVectors(heroPos, flyPos, bw);
    camera.lookAt(look.lerpVectors(heroLook, flyLook, bw));
    const fullH = lerp(boxH, h, bw);
    camera.aspect = w / fullH;
    camera.setViewOffset(w, fullH, 0, lerp(heroOff, 0, bw), w, h);
    camera.updateProjectionMatrix();

    hub.position.y = Math.sin(t * 0.7) * 0.12;
    // Gentle sway instead of a full spin: yaw locked to ±20°.
    hub.rotation.y = Math.max(-0.349, Math.min(0.349, Math.sin(t * 0.25) * 0.24 + mouse.x * 0.1));
    hub.userData.tick(t);
    groups.forEach((g, i) => {
      g.position.y = centres[i + 1].y + Math.sin(t * 0.6 + i * 1.3) * 0.12;
      g.userData.tick(t);
    });

    // Island labels (HTML), placed under each island.
    islands.forEach((_, i) => {
      const el = labels[i];
      if (!el) return;
      // Only the island in front of the camera gets its label.
      tmp.copy(centres[i + 1]).project(camera);
      const vis = Math.max(0, Math.min(1, 1 - (Math.abs(tmp.y) - 0.35) * 3));
      tmp.set(centres[i + 1].x, centres[i + 1].y - 3.45, 0).project(camera);
      el.style.opacity = vis.toFixed(3);
      // Phones: the title sits at the top, just under the fixed bar (behind the island).
      const y = portrait ? barH + 12 : ((1 - tmp.y) / 2) * h;
      el.style.transform = `translate3d(${((tmp.x + 1) / 2) * w}px, ${y}px, 0) translateX(-50%)`;
    });

    renderer.render(scene, camera);
    if (first) { first = false; onReady(); }
  };

  const startLoop = () => {
    if (raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stopLoop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(mount);
  if (stage) ro.observe(stage);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? startLoop() : stopLoop(); });
  io.observe(section);
  const onVis = () => (document.hidden ? stopLoop() : startLoop());
  document.addEventListener("visibilitychange", onVis);

  return () => {
    stopLoop();
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("mousemove", onMove);
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    renderer.dispose();
    if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
  };
}

// ── HTML: cards next to each island ────────────────────────────────────
function FlightCard({ p, showRole, Heading }) {
  const href = projectHref(p.id);
  const role = p.roleCard || p.myRole || p.role;
  return (
    <li className="group grid grid-cols-[6.5rem_1fr] sm:grid-cols-[8.5rem_1fr] gap-4 items-start" data-project={p.id}>
      <a href={href} tabIndex={-1} aria-hidden="true" className="block rounded-lg overflow-hidden ring-1 ring-fg/10">
        <Media p={p} big={false} />
      </a>
      <div className="min-w-0">
        <Heading className="font-serif text-lg leading-snug">
          <a href={href} className="inline-flex items-baseline gap-1.5 hover:text-accent-text transition-colors">
            {p.shortTitle || p.title}
            <span className="text-accent-text translate-y-[1px]"><Icon name="arrow-right" size={13} /></span>
          </a>
        </Heading>
        {showRole && role ? <p className="mt-1 text-sm leading-snug text-fg/75">{role}</p> : null}
        {p.tools && p.tools.length ? (
          <div className="mt-2 hidden sm:flex flex-wrap gap-1">{p.tools.slice(0, 3).map((x) => <Chip key={x}>{x}</Chip>)}</div>
        ) : null}
      </div>
    </li>
  );
}

// Two projects at a time; an arrow below pages through the rest (no vertical scrolling).
const FLIGHT_PER_PAGE = 2;
function PagedCards({ projects, showRole, Heading }) {
  const pages = [];
  for (let i = 0; i < projects.length; i += FLIGHT_PER_PAGE) pages.push(projects.slice(i, i + FLIGHT_PER_PAGE));
  const [page, setPage] = useState(0);
  const last = pages.length - 1;
  const atEnd = page >= last;
  return (
    <div>
      <div className="overflow-hidden -m-1 p-1">
        <div
          className="flex gap-8 transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(calc(${-page} * (100% + 2rem)))` }}
        >
          {pages.map((pg, i) => (
            <ul
              key={i}
              className="w-full shrink-0 space-y-4"
              inert={i !== page ? "" : undefined}
              aria-hidden={i !== page ? "true" : undefined}
            >
              {pg.map((p) => <FlightCard key={p.id} p={p} showRole={showRole} Heading={Heading} />)}
            </ul>
          ))}
        </div>
      </div>
      {last > 0 ? (
        <div className="mt-4 flex items-center justify-end gap-3">
          <span className="font-mono text-xs text-fg/60" aria-live="polite">{page + 1} / {pages.length}</span>
          <button
            type="button"
            onClick={() => setPage(atEnd ? 0 : page + 1)}
            aria-label={atEnd ? t("flight.first") : t("flight.more")}
            className="h-9 w-9 grid place-items-center rounded-full ring-1 ring-fg/20 hover:ring-accent-text hover:text-accent-text transition"
          >
            <span className={`transition-transform ${atEnd ? "rotate-180" : ""}`}><Icon name="arrow-right" size={16} /></span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

function FlightPanel({ isl, on, side, onFocus }) {
  const many = isl.groups.length > 1;
  const H3 = (props) => <h3 {...props} />;
  const H4 = (props) => <h4 {...props} />;
  const pos = side < 0
    ? "md:right-[5%] lg:right-[7%]"
    : "md:left-[calc(5%+2rem)] lg:left-[calc(7%+2rem)]";
  return (
    <div
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
      className={`absolute inset-x-4 bottom-4 md:inset-x-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-[min(34rem,44vw)] ${pos}`}
      onFocus={onFocus}
      data-island-panel={isl.id}
    >
      <div
        className={`rounded-2xl bg-surface/90 backdrop-blur-md ring-1 ring-fg/10 shadow-2xl p-5 sm:p-6 transition duration-500 ease-out ${
          on ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* The island already says where we are: the title is for screen readers only. */}
        <h2 className="sr-only">{isl.title}</h2>
        {isl.groups.map((g, gi) => {
          const roles = g.projects.map((p) => p.roleCard || p.myRole || p.role);
          const shared = roles.length > 1 && roles.every((r) => r && r === roles[0]) ? roles[0] : null;
          const showGroupTitle = many && g.section.title && g.section.title !== isl.title;
          return (
            <div key={g.section.id} className={gi ? "mt-6" : ""}>
              {showGroupTitle ? <H3 className={g.section.hideTitle ? "sr-only" : "font-serif text-xl mb-3"}>{g.section.title}</H3> : null}
              {g.section.notice ? (
                <p className="mb-4 inline-flex items-center gap-1.5 text-xs text-fg/70"><Icon name={g.section.noticeIcon || "lock"} size={12} /> {g.section.noticeGroup || g.section.notice}</p>
              ) : null}
              {shared ? <p className="mb-4 text-sm text-fg/75"><span className="text-fg/60">{t("myRole")}:</span> {shared}</p> : null}
              <PagedCards projects={g.projects} showRole={!shared} Heading={showGroupTitle ? H4 : H3} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Flight() {
  const islands = useMemo(flightIslands, []);
  const n = islands.length;
  const sectionRef = useRef(null);
  const mountRef = useRef(null);
  const labelRefs = useRef([]);
  const [active, setActive] = useState(-1);
  const [ready, setReady] = useState(false);
  const [top0, setTop0] = useState(0);
  const [inFlight, setInFlight] = useState(false);

  // Height of the hero: this section is pulled up under it (negative margin), so that a
  // single canvas draws the hub in the hero and the islands below, with no seam.
  React.useLayoutEffect(() => {
    const measure = () => {
      const hero = document.getElementById("top");
      if (hero) setTop0(Math.round(hero.getBoundingClientRect().bottom + window.scrollY));
    };
    measure();
    const hero = document.getElementById("top");
    const ro = hero ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(hero);
    window.addEventListener("resize", measure);
    return () => { if (ro) ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  // Which island is active (cards shown, dot filled): from scroll, independent of three.js.
  useEffect(() => {
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!sectionRef.current) return;
        const pr = flightProgress(sectionRef.current, n);
        setActive(pr.active);
        setInFlight(pr.s > -0.05);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  // three.js, loaded only in this view. If it cannot load, fall back to the list (not remembered).
  useEffect(() => {
    let cleanup = null, cancelled = false;
    loadThree()
      .then(() => {
        if (cancelled || !mountRef.current) return;
        cleanup = mountFlight({
          mount: mountRef.current,
          section: sectionRef.current,
          islands,
          labels: labelRefs.current,
          onReady: () => {
            setReady(true);
            window.__flightReady = true; // the hero hides its poster
            window.dispatchEvent(new Event("flightready"));
          },
        });
        if (!cleanup) switchView("list", { persist: false });
      })
      .catch(() => { if (!cancelled) switchView("list", { persist: false }); });
    return () => {
      cancelled = true;
      if (cleanup) cleanup();
      window.__flightReady = false;
      window.dispatchEvent(new Event("flightready"));
    };
  }, [islands]);

  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flyTo = (i) => {
    if (!sectionRef.current) return;
    window.scrollTo({ top: arrivalY(i), behavior: reduce() ? "auto" : "smooth" });
  };
  const onPanelFocus = (i) => () => {
    if (active !== i && sectionRef.current) window.scrollTo({ top: arrivalY(i), behavior: "instant" });
  };

  // The section starts at the top of the page (under the hero), like the scroll timeline.
  // It ends so that, once the last island's panel is open, about three mouse-wheel clicks
  // (~300px) later the whole 3D layer starts scrolling up and leaves room to what follows.
  const lastArrivalVh = ((n - 1) * FLIGHT_SEG + FLIGHT.fly + DIVE_VH) * 100;
  const sectionHeight = `calc(${lastArrivalVh + 100}vh + 300px)`;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative pointer-events-none"
      style={{ height: sectionHeight, marginTop: `-${top0}px` }}
      aria-label={t("featured")}
    >
      {/* Deep-link anchors (#lemons, #research, ...) at each island's arrival point. */}
      {islands.map((isl, i) =>
        [...new Set([isl.id, ...isl.groups.map((g) => g.section.id)])].map((id) => (
          <span
            key={id}
            id={id}
            data-section={id}
            className="absolute left-0 w-px h-px"
            style={{ top: `calc(${(i * FLIGHT_SEG + FLIGHT.fly + DIVE_VH) * 100}vh + 5rem)` }}
          />
        ))
      )}

      {/* One sticky viewport for both layers (no negative margins: those let the layers stay
          pinned past the end of the section, on top of the content below). */}
      <div className="sticky top-0 h-screen pointer-events-none" style={{ height: "100svh" }}>
      {/* Canvas layer (decorative) */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div ref={mountRef} className={`absolute inset-0 z-[1] transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}></div>
        {islands.map((isl, i) =>
          isl.hideTitle ? null : (
            <span
              key={isl.id}
              ref={(el) => { labelRefs.current[i] = el; }}
              className="absolute left-0 top-0 z-0 md:z-[2] font-mono text-[12px] uppercase tracking-[.2em] text-accent-text whitespace-nowrap rounded-full bg-bg/60 px-3 py-1 will-change-transform"
              style={{ opacity: 0 }}
            >
              {isl.title}
            </span>
          )
        )}
      </div>

      {/* Controls + cards layer */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <nav aria-label={t("flight.dots")} className={`absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-1 transition-opacity duration-500 ${
            inFlight ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          {islands.map((isl, i) => (
            <button
              key={isl.id}
              type="button"
              onClick={() => flyTo(i)}
              aria-label={t("flight.goto", { t: isl.name })}
              aria-current={active === i ? "step" : undefined}
              className="group h-7 w-7 grid place-items-center"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full transition ${
                  active === i ? "bg-accent scale-125" : "ring-1 ring-fg/50 group-hover:ring-accent-text"
                }`}
              ></span>
            </button>
          ))}
        </nav>

        {islands.map((isl, i) => (
          <FlightPanel key={isl.id} isl={isl} on={active === i} side={i % 2 === 0 ? -1 : 1} onFocus={onPanelFocus(i)} />
        ))}
      </div>
      </div>
    </section>
  );
}

window.Flight = Flight;
