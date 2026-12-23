/* Hero scene: a low-poly floating island (the "hub") and a small biplane orbiting it.
   This canvas is used in the List view. In the 3D view the hub, the plane's departure
   and the islands are all drawn by the flight's single canvas (flight.jsx).

   - A static poster (hero-poster.png) of the same scene is always rendered first,
     so there is no loading state and no layout shift.
   - three.js is loaded lazily, after the page has loaded, and only on devices
     that can afford it (no reduced-motion, not a phone, no data-saver, not a
     low-memory / low-core device). Otherwise the poster simply stays.
   - Everything 3D lives in this file; the rest of the site never touches it. */

const THREE_URL = "https://unpkg.com/three@0.160.0/build/three.min.js";

function canRun3D() {
  const mq = (q) => window.matchMedia(q).matches;
  if (mq("(prefers-reduced-motion: reduce)")) return false;
  if (mq("(max-width: 767px)")) return false;
  const n = navigator;
  if (n.connection && n.connection.saveData) return false;
  if (n.deviceMemory && n.deviceMemory <= 2) return false;
  if (n.hardwareConcurrency && n.hardwareConcurrency <= 2) return false;
  return true;
}

// The hero island alone is light enough for phones too (the list view animates it there);
// only the full 3D view stays desktop-first (canRun3D decides the default view).
function canAnimateHero() {
  const mq = (q) => window.matchMedia(q).matches;
  if (mq("(prefers-reduced-motion: reduce)")) return false;
  const n = navigator;
  if (n.connection && n.connection.saveData) return false;
  if (n.deviceMemory && n.deviceMemory <= 1) return false;
  return true;
}

function loadThree() {
  if (window.THREE) return Promise.resolve();
  if (!window.__threeLoading) {
    window.__threeLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = THREE_URL;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return window.__threeLoading;
}

function mountIsland(mount, onFirstFrame) {
  const THREE = window.THREE;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    return null;
  }
  const W = () => Math.max(mount.clientWidth, 1);
  const H = () => Math.max(mount.clientHeight, 1);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setSize(W(), H(), false);
  renderer.setClearColor(0x000000, 0);
  mount.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, W() / H(), 0.1, 80);

  // Same island family, light and biplane as the 3D flight (islands.js).
  const kit = window.IslandKit.create(THREE);
  kit.lights(scene);

  const hub = kit.build("hub");
  hub.scale.setScalar(kit.HUB.scale);
  scene.add(hub);

  const { plane, roll, prop } = kit.biplane();
  const holder = new THREE.Group();
  plane.rotation.y = -Math.PI / 2; // model faces +x; holder.lookAt aims +z
  holder.add(plane);
  scene.add(holder);

  // Orbit guide
  const { R, RZ, Y: OY } = kit.HUB;
  const pts = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * R, OY, Math.sin(a) * RZ));
  }
  const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts);
  const orbit = new THREE.Line(
    orbitGeo,
    new THREE.LineDashedMaterial({ color: 0xf5bb00, transparent: true, opacity: 0.4, dashSize: 0.14, gapSize: 0.26 })
  );
  orbit.computeLineDistances();
  scene.add(orbit);

  const lookAt = new THREE.Vector3();
  const sync = kit.sync;
  const layout = () => {
    const w = W(), h = H();
    const a = w / h;
    camera.aspect = a;
    // Same framing as the 3D view's hero (islands.js), so the island has the same size.
    kit.HUB.heroCamera(camera.position, lookAt, a);
    camera.lookAt(lookAt);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  const tanV = new THREE.Vector3(), look = new THREE.Vector3();

  const mouse = { x: sync.mx, tx: sync.mx };
  const onMove = (e) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1; // same as the 3D view
  };
  window.addEventListener("mousemove", onMove, { passive: true });

  let ang = sync.ang;
  const update = (t, dt) => {
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    hub.position.y = Math.sin(t * 0.7) * 0.12;
    // Gentle sway instead of a full spin: yaw locked to ±20°.
    hub.rotation.y = Math.max(-0.349, Math.min(0.349, Math.sin(t * 0.25) * 0.24 + mouse.x * 0.1));
    hub.userData.tick(t);

    ang += dt * kit.HUB.SPEED;
    const a = ang;
    sync.t = t; sync.ang = ang; sync.mx = mouse.x;
    holder.position.set(Math.cos(a) * R, OY + Math.sin(a * 2) * 0.1, Math.sin(a) * RZ);
    tanV.set(-Math.sin(a) * R, Math.cos(a * 2) * 0.2, Math.cos(a) * RZ).normalize();
    holder.lookAt(look.copy(holder.position).add(tanV));
    roll.rotation.x = -0.28;
    prop.rotation.x = t * 30;
  };

  let raf = 0, visible = true, first = true, t = sync.t, last = performance.now();
  const tick = (now) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
    t += dt;
    last = now;
    update(t, dt);
    renderer.render(scene, camera);
    if (first) { first = false; onFirstFrame(); }
  };
  const start = () => {
    if (raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(mount);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
  io.observe(mount);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);
  start();

  return () => {
    stop();
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("mousemove", onMove);
    document.removeEventListener("visibilitychange", onVis);
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    renderer.dispose();
    if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
  };
}

function HeroScene() {
  const mountRef = useRef(null);
  const [ready, setReady] = useState(false);
  const view = useView();
  // In the 3D view the flight (flight.jsx) draws the hub too, in one canvas with the
  // islands; this scene only keeps the poster until that canvas is ready.
  const [flightReady, setFlightReady] = useState(() => !!window.__flightReady);
  useEffect(() => {
    const on = () => setFlightReady(!!window.__flightReady);
    window.addEventListener("flightready", on);
    return () => window.removeEventListener("flightready", on);
  }, []);
  const own = view !== "3d";

  useEffect(() => {
    if (!own || !canAnimateHero()) return undefined;
    let cancelled = false;
    let cleanup = null;
    let idle = 0;

    const go = () => {
      loadThree()
        .then(() => {
          if (cancelled || !mountRef.current) return;
          cleanup = mountIsland(mountRef.current, () => setReady(true));
        })
        .catch(() => {});
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 2500 });
      else idle = window.setTimeout(go, 800);
    };
    if (window.__hubSync && window.THREE) go(); // switching views: no wait, no gap
    else if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idle) {
        if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
        else window.clearTimeout(idle);
      }
      if (cleanup) cleanup();
      setReady(false);
    };
  }, [own]);
  const shown = own ? ready : flightReady;

  return (
    <div className="absolute inset-0">
      <img
        src="hero-poster.png"
        width="1480"
        height="760"
        alt=""
        decoding="async"
        fetchpriority="high"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${shown ? "opacity-0" : "opacity-100"}`}
      />
      <div
        ref={mountRef}
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      ></div>
    </div>
  );
}

window.HeroScene = HeroScene;
