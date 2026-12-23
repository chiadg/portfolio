/* Low-poly island kit, shared by the hero scene and the 3D flight.

   Every island is built from simple primitives (no textures, no external assets):
   - the same base: a seven-sided slab on top of an upside-down rocky cone;
   - flat shading, lit by the same warm light from the upper left (set in the scenes);
   - only the hub (the hero island) carries the gold pennant;
   - one dominant tint and one silhouette per theme, so each island reads at a glance.

   Themes: hub (the hero island), lemons, research, jams, other.
   Any other theme name gets a plain green island, so new islands work out of the box.

   Usage (after three.js has loaded):
     const kit = window.IslandKit.create(THREE);
     const island = kit.build("lemons");      // THREE.Group, ~4.8 units wide
     island.userData.tick(t);                  // small idle animations (birds, clouds...)
     const { plane, roll, prop } = kit.biplane(); */

(function () {
  const GOLD = 0xf5bb00;

  function create(THREE) {
    // Deterministic jitter: vertices that share a position move together, so meshes stay closed.
    const hash = (x, y, z) => {
      const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
      return s - Math.floor(s);
    };
    const jitter = (geo, h, v) => {
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const k = hash(Math.round(x * 50), Math.round(y * 50), Math.round(z * 50));
        const k2 = hash(Math.round(z * 50), Math.round(x * 50), Math.round(y * 50));
        p.setX(i, x + (k - 0.5) * h);
        p.setZ(i, z + (k2 - 0.5) * h);
        p.setY(i, y + (k - 0.5) * v);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const mats = new Map();
    const mat = (color, rough = 0.85, extra) => {
      const key = color + ":" + rough + (extra ? ":" + JSON.stringify(extra) : "");
      if (!mats.has(key)) {
        mats.set(key, new THREE.MeshStandardMaterial(Object.assign({ color, flatShading: true, roughness: rough, metalness: 0.04 }, extra || {})));
      }
      return mats.get(key);
    };
    const mesh = (geo, material, x = 0, y = 0, z = 0) => {
      const m = new THREE.Mesh(geo, material);
      m.position.set(x, y, z);
      return m;
    };

    const TOP = 0.225; // y of the walkable surface

    // Shared base: slab + upside-down rocky cone.
    // Every island shares the same warm sand cliff and cone (pastel palette); only the top changes.
    const SAND_SIDE = 0xe8c48c, SAND = 0xd9aa6c;
    function base(g, c) {
      g.userData.rock = SAND;
      const topGeo = jitter(new THREE.CylinderGeometry(2.4, 2.1, 0.45, 7, 1), 0.22, 0.05);
      g.add(new THREE.Mesh(topGeo, [mat(SAND_SIDE), mat(c.top), mat(SAND)]));
      const rockGeo = jitter(new THREE.ConeGeometry(2.12, 3.0, 7, 2), 0.3, 0.25);
      const rock = new THREE.Mesh(rockGeo, mat(SAND, 0.95));
      rock.rotation.x = Math.PI;
      rock.position.y = -1.72;
      g.add(rock);
    }

    function cone(r, h, seg, color, x, y, z, j = 0) {
      const geo = new THREE.ConeGeometry(r, h, seg, 1);
      if (j) jitter(geo, j, j * 0.3);
      return mesh(geo, mat(color), x, y, z);
    }

    // Pine: trunk + two stacked cones (used on the hub and on the jams island).
    function pine(g, x, z, s, c, y0 = TOP) {
      const p = new THREE.Group();
      p.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.25, 5), mat(c.trunk), 0, 0.12, 0));
      p.add(mesh(new THREE.ConeGeometry(0.36, 0.6, 6), mat(c.low), 0, 0.5, 0));
      p.add(mesh(new THREE.ConeGeometry(0.27, 0.5, 6), mat(c.high), 0, 0.85, 0));
      p.position.set(x, y0, z);
      p.scale.setScalar(s);
      g.add(p);
      return p;
    }

    // ── Themes ──────────────────────────────────────────────────────────
    const themes = {};

    // Hub: the hero island (gold top, tower with gold roof and pennant).
    themes.hub = (g) => {
      // A rocky hill at the back with the tower on its top,
      // a sandy path winding round its foot, layered pines, round trees and rocks on the ground.
      // No houses. Same golden pastel palette and tower colours as before.
      base(g, { top: 0xf2cf6b });
      const HUB_PINE = { trunk: 0x8a6447, low: 0xd9a94a, high: 0xe8c063 };
      const TOPC = 0xf2cf6b, CLIFF = 0xd9aa6c, CLIFF2 = 0xe3b87c;

      // Hill: rocky sides, flat grassy top; a smaller rock ledge in front of it.
      const HX = -0.35, HZ = -0.55, HH = 0.75;
      const hill = new THREE.Mesh(jitter(new THREE.CylinderGeometry(1.0, 1.3, HH, 7, 2), 0.14, 0.05), [mat(CLIFF, 0.95), mat(TOPC), mat(CLIFF)]);
      hill.position.set(HX, TOP + HH / 2, HZ);
      hill.rotation.y = 0.3;
      g.add(hill);
      const ledge = new THREE.Mesh(jitter(new THREE.CylinderGeometry(0.45, 0.6, 0.5, 6, 1), 0.1, 0.04), [mat(CLIFF2, 0.95), mat(TOPC), mat(CLIFF2)]);
      ledge.position.set(HX + 0.75, TOP + 0.25, HZ + 0.65);
      g.add(ledge);
      g.add(mesh(jitter(new THREE.DodecahedronGeometry(0.22, 0), 0.06, 0.05), mat(CLIFF2, 0.95), HX - 0.35, TOP + 0.12, HZ + 1.05));
      const HT = TOP + HH; // top of the hill

      // Tower on the highest point: square body, pyramid roof, window, flag.
      const T = new THREE.Group();
      T.position.set(HX + 0.05, HT, HZ - 0.05);
      T.add(mesh(new THREE.BoxGeometry(0.5, 1.0, 0.5), mat(0xe8e1d2), 0, 0.5, 0));
      T.add(mesh(new THREE.BoxGeometry(0.58, 0.06, 0.58), mat(0xd6cdbb), 0, 1.0, 0));
      const roof = mesh(new THREE.ConeGeometry(0.46, 0.62, 4), mat(GOLD, 0.6), 0, 1.34, 0);
      roof.rotation.y = Math.PI / 4;
      T.add(roof);
      T.add(mesh(new THREE.BoxGeometry(0.14, 0.24, 0.02), mat(0x8a7a6a), 0, 0.7, 0.26));
      T.add(mesh(new THREE.BoxGeometry(0.16, 0.3, 0.02), mat(0x8a6447), 0, 0.15, 0.26));
      T.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 4), mat(0x1b1915), 0, 1.85, 0));
      const fl = new THREE.Shape();
      fl.moveTo(0, 0); fl.lineTo(0.4, -0.09); fl.lineTo(0, -0.18); fl.lineTo(0, 0);
      T.add(mesh(new THREE.ShapeGeometry(fl), mat(GOLD, 0.55, { side: THREE.DoubleSide }), 0.02, 2.06, 0));
      g.add(T);

      // Sandy path winding round the foot of the hill, from the front-left to the right.
      const path = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.9, 0, 0.9), new THREE.Vector3(-0.8, 0, 1.15), new THREE.Vector3(0.3, 0, 0.75),
        new THREE.Vector3(1.0, 0, 1.2), new THREE.Vector3(1.8, 0, 0.6),
      ]);
      const pathMat = mat(0xf0e0b4);
      for (let i = 0; i <= 22; i++) {
        const p = path.getPoint(i / 22), d = path.getTangent(i / 22);
        const st = mesh(new THREE.BoxGeometry(0.34, 0.03, 0.2), pathMat, p.x, TOP + 0.015, p.z);
        st.rotation.y = Math.atan2(-d.z, d.x);
        g.add(st);
      }

      // Trees: layered pines, round trees and bushes.
      const pine3 = (x, z, s, y0 = TOP) => {
        const p = pine(g, x, z, s, HUB_PINE, y0);
        p.add(mesh(new THREE.ConeGeometry(0.2, 0.4, 6), mat(0xf0cd72), 0, 1.13, 0));
        return p;
      };
      const roundTree = (x, z, s, col, y0 = TOP) => {
        const t = new THREE.Group();
        t.add(mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.45, 5), mat(0x9a7454), 0, 0.22, 0));
        t.add(mesh(jitter(new THREE.IcosahedronGeometry(0.36, 0), 0.06, 0.04), mat(col, 0.85), 0, 0.68, 0));
        t.position.set(x, y0, z);
        t.scale.setScalar(s);
        g.add(t);
      };

      [[-1.75, -0.2, 1.0], [-1.35, -1.25, 0.9], [0.95, -0.85, 1.05], [1.6, -0.1, 0.8]].forEach(([x, z, s]) => pine3(x, z, s));
      pine3(-0.95, -0.85, 0.6, HT);
      [[1.35, 0.15, 0.85, 0xf0d277], [0.35, -1.45, 0.8, 0xe9c763]].forEach(([x, z, s, c]) => roundTree(x, z, s, c));
      pine3(-1.2, 0.35, 0.75);
      roundTree(0.25, -0.9, 0.55, 0xf0d277, HT);
      // Rocks resting on the ground (half sunk, flattened): no round shapes that look like they float.
      [[-1.75, 0.6, 0.2], [0.7, 1.55, 0.16], [1.9, 0.95, 0.13], [-0.35, 1.6, 0.12]].forEach(([x, z, r], i) => {
        const m = mesh(jitter(new THREE.DodecahedronGeometry(r, 0), 0.05, 0.04), mat(i % 2 ? CLIFF2 : 0xc9c2b4, 0.95), x, TOP + r * 0.2, z);
        m.scale.y = 0.65;
        g.add(m);
      });
    };

    // Lemons in the Room: green island with grassy terraces ("steps"), a path, lemon trees only,
    // a couple of hopping bunnies and small colourful birds.
    function lemonTree(g, x, z, s, y0 = TOP) {
      const t = new THREE.Group();
      t.add(mesh(new THREE.CylinderGeometry(0.045, 0.07, 0.5, 5), mat(0x9a7454), 0, 0.25, 0));
      // Rounded crown: three overlapping low-poly balls, lemons scattered on the outside.
      const leaf = mat(0x7fb46a, 0.8), leaf2 = mat(0x92c47a, 0.8), lemon = mat(0xf7dc6f, 0.6);
      [[0, 0.78, 0, 0.36, leaf], [0.2, 0.66, 0.12, 0.26, leaf2], [-0.18, 0.68, -0.1, 0.27, leaf2]].forEach(([a, b, d, r, m]) =>
        t.add(mesh(jitter(new THREE.IcosahedronGeometry(r, 0), 0.07, 0.05), m, a, b, d)));
      [[0.3, 0.85, 0.2], [-0.32, 0.8, 0.12], [0.05, 0.62, 0.36], [0.28, 0.6, -0.22], [-0.15, 1.02, 0.18], [-0.2, 0.62, -0.3], [0.38, 0.72, 0.02]].forEach(([a, b, d]) =>
        t.add(mesh(new THREE.IcosahedronGeometry(0.065, 0), lemon, a, b, d)));
      t.position.set(x, y0, z);
      t.rotation.y = x * 1.7 + z;
      t.scale.setScalar(s);
      g.add(t);
      return t;
    }
    themes.lemons = (g, tick) => {
      base(g, { top: 0xa8cf7e });
      const H = 0.24; // height of one terrace
      const terrace = (r, x, z, lvl, topColor) => {
        const geo = jitter(new THREE.CylinderGeometry(r, r * 1.04, H, 7, 1), 0.1, 0.02);
        const m = new THREE.Mesh(geo, [mat(0xe0b77e), mat(topColor), mat(0xe0b77e)]);
        m.position.set(x, TOP + H * (lvl - 0.5), z);
        m.rotation.y = lvl * 0.4;
        g.add(m);
      };
      terrace(1.45, -0.45, -0.7, 1, 0xb3d68a);
      terrace(0.85, -0.75, -1.0, 2, 0xbedd95);
      // Stone steps up the terraces, then a sandy path down to the front edge.
      const sand = mat(0xf0e0b4, 0.95);
      [[0.78, 0.02, 1], [0.6, -0.16, 2], [0.03, -0.55, 2], [-0.12, -0.68, 3]].forEach(([x, z, k]) => {
        const st = mesh(new THREE.BoxGeometry(0.42, H * 0.5 * k, 0.26), sand, x, TOP + (H * 0.5 * k) / 2, z);
        st.rotation.y = -0.85;
        g.add(st);
      });
      [[1.0, 0.35], [1.15, 0.8], [1.05, 1.3], [0.7, 1.75]].forEach(([x, z], i) => {
        const st = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 6), sand, x, TOP + 0.02, z);
        st.rotation.y = i * 0.7;
        g.add(st);
      });
      // Lemon trees on the ground and on both terraces.
      [[-0.45, 1.35, 0.85], [1.85, 0.25, 0.75], [-1.55, 0.75, 0.8], [0.25, 0.75, 0.6]].forEach(([x, z, s]) => lemonTree(g, x, z, s));
      [[0.45, -1.35, 0.85], [-1.55, -0.2, 0.8]].forEach(([x, z, s]) => lemonTree(g, x, z, s, TOP + H));
      lemonTree(g, -0.8, -1.05, 1.0, TOP + 2 * H);

      // Bunnies hopping in small circles on the open grass, on paths that clear the terraces,
      // the steps and the tree trunks (no collision checks needed).
      const bunnies = [[0.15, 1.3, 0.22, 0xf4efe8, 0], [1.55, -0.65, 0.28, 0xe3cdb8, 2.4]].map(([cx, cz, rad, col, ph]) => {
        const b = new THREE.Group();
        const fur = mat(col, 0.9);
        const body = mesh(new THREE.IcosahedronGeometry(0.09, 0), fur, 0, 0.08, 0);
        body.scale.set(1.35, 0.95, 0.95);
        b.add(body);
        b.add(mesh(new THREE.IcosahedronGeometry(0.06, 0), fur, 0.1, 0.15, 0));
        [-0.025, 0.025].forEach((z) => {
          const ear = mesh(new THREE.BoxGeometry(0.025, 0.1, 0.018), fur, 0.09, 0.24, z);
          ear.rotation.z = 0.25;
          b.add(ear);
        });
        b.add(mesh(new THREE.IcosahedronGeometry(0.03, 0), mat(0xffffff, 0.9), -0.12, 0.1, 0));
        b.scale.setScalar(0.75);
        g.add(b);
        return { b, cx, cz, rad, ph };
      });

      // Small colourful birds fluttering in and out between the trees.
      const birds = [[0x8ecae6, 1.1, 0.85, 0], [0xf4a3c0, 1.5, 1.05, 2.1], [0xf7d26b, 0.8, 1.3, 4.2]].map(([col, rad, h, ph]) => {
        const b = new THREE.Group();
        const m = mat(col, 0.7);
        const body = mesh(new THREE.IcosahedronGeometry(0.06, 0), m, 0, 0, 0);
        body.scale.set(1.6, 0.9, 0.9);
        b.add(body);
        const wingGeo = new THREE.BoxGeometry(0.06, 0.012, 0.16);
        const l = mesh(wingGeo, m, 0, 0, -0.08);
        const r = mesh(wingGeo, m, 0, 0, 0.08);
        b.add(l, r);
        b.scale.setScalar(0.55);
        g.add(b);
        return { b, l, r, rad, h, ph };
      });

      tick.push((t) => {
        bunnies.forEach((k) => {
          const hop = t * 2.2 + k.ph;
          const step = Math.floor(hop / Math.PI) + Math.pow((hop % Math.PI) / Math.PI, 2); // pause between hops
          const a = step * 0.45;
          k.b.position.set(k.cx + Math.cos(a) * k.rad, TOP + Math.abs(Math.sin(hop)) * 0.12, k.cz + Math.sin(a) * k.rad);
          k.b.rotation.y = -a - Math.PI / 2;
        });
        birds.forEach((k) => {
          const a = t * 0.5 + k.ph;
          const rr = k.rad + Math.sin(t * 0.9 + k.ph * 2) * 0.45; // weave in and out
          k.b.position.set(Math.cos(a) * rr - 0.2, TOP + k.h + Math.sin(t * 2.3 + k.ph) * 0.15, Math.sin(a) * rr * 0.9 - 0.1);
          k.b.rotation.y = -a - Math.PI / 2;
          const f = Math.sin(t * 14 + k.ph) * 0.7;
          k.l.rotation.x = f;
          k.r.rotation.x = -f;
        });
      });
    };

    // Research & museum: one big brown mountain with a snowy summit, soft clouds, two birds, small floating rocks.
    themes.research = (g, tick) => {
      base(g, { top: 0xb5c98f });
      const peak = (r, h, x, z) => {
        g.add(mesh(jitter(new THREE.ConeGeometry(r, h, 7, 2), 0.18, 0.1), mat(0xa97c5a, 0.9), x, TOP + h / 2, z));
        // Snow covers the whole summit: a cap slightly wider than the rock at that height.
        const cap = h * 0.42;
        g.add(mesh(new THREE.ConeGeometry(r * 0.42 * 1.12, cap, 7), mat(0xeef6ff, 0.7), x, TOP + h - cap / 2 + 0.03, z));
      };
      peak(1.8, 3.0, 0, -0.2); // one big mountain
      // Round light-green trees on thin trunks, and a couple of grey rocks.
      [[1.55, 0.75, 1], [-1.6, 0.9, 0.85], [0.75, 1.55, 0.75]].forEach(([x, z, s]) => {
        const tr = new THREE.Group();
        tr.add(mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.42, 5), mat(0x9a7454), 0, 0.21, 0));
        tr.add(mesh(jitter(new THREE.IcosahedronGeometry(0.28, 0), 0.06, 0.04), mat(0xc0dc8a, 0.85), 0, 0.6, 0));
        tr.position.set(x, TOP, z);
        tr.scale.setScalar(s);
        g.add(tr);
      });
      [[-0.55, 1.55, 0.2], [1.75, -0.35, 0.15]].forEach(([x, z, r]) => {
        const rk = mesh(jitter(new THREE.DodecahedronGeometry(r, 0), 0.05, 0.03), mat(0xc4c4be, 0.95), x, TOP + r * 0.55, z);
        rk.scale.y = 0.7;
        g.add(rk);
      });

      const clouds = [];
      [[-1.7, 3.1, 0.4, 1], [1.8, 2.6, -0.8, 0.8]].forEach(([x, y, z, s], i) => {
        const c = new THREE.Group();
        [[0, 0, 0, 0.42], [0.45, -0.08, 0.1, 0.32], [-0.42, -0.1, -0.05, 0.3], [0.1, 0.18, -0.12, 0.3]].forEach(([a, b, d, r]) =>
          c.add(mesh(new THREE.IcosahedronGeometry(r, 1), mat(0xf4f8ff, 1.0), a, b, d)));
        c.position.set(x, y, z);
        c.scale.setScalar(s);
        g.add(c);
        clouds.push({ c, x, y, ph: i * 2.1 });
      });

      const birds = [0, 1].map((i) => {
        const b = new THREE.Group();
        const wingGeo = new THREE.BoxGeometry(0.22, 0.015, 0.07);
        const l = mesh(wingGeo, mat(0x6f7f90), -0.1, 0, 0);
        const r = mesh(wingGeo, mat(0x6f7f90), 0.1, 0, 0);
        b.add(l, r);
        g.add(b);
        return { b, l, r, ph: i * Math.PI, rad: 1.9 + i * 0.5, h: 3.3 + i * 0.35 };
      });

      tick.push((t) => {
        clouds.forEach((k) => { k.c.position.x = k.x + Math.sin(t * 0.25 + k.ph) * 0.25; });
        birds.forEach((k) => {
          const a = t * 0.45 + k.ph;
          k.b.position.set(Math.cos(a) * k.rad, k.h + Math.sin(t * 1.3 + k.ph) * 0.08, Math.sin(a) * k.rad * 0.6);
          k.b.rotation.y = -a;
          const f = Math.sin(t * 7 + k.ph) * 0.45;
          k.l.rotation.z = f;
          k.r.rotation.z = -f;
        });
      });
    };

    // Game jams: stone wizard tower with a pointed hat roof, pines, small red mushrooms.
    themes.jams = (g, tick) => {
      base(g, { top: 0xb3c486 });
      g.add(mesh(jitter(new THREE.CylinderGeometry(0.42, 0.5, 1.7, 8, 2), 0.04, 0.02), mat(0xcbc4b8, 0.95), -0.2, TOP + 0.85, -0.1));
      [0.55, 1.25].forEach((y) => g.add(mesh(new THREE.CylinderGeometry(0.48, 0.5, 0.09, 8), mat(0xa59d92), -0.2, TOP + y, -0.1)));
      g.add(mesh(new THREE.BoxGeometry(0.22, 0.36, 0.06), mat(0x8a6447), -0.2, TOP + 0.18, 0.36));
      [[0.9, 0.0], [1.45, 2.4]].forEach(([y, a]) =>
        g.add(mesh(new THREE.BoxGeometry(0.1, 0.16, 0.05), mat(0x6b5040), -0.2 + Math.sin(a) * 0.45, TOP + y, -0.1 + Math.cos(a) * 0.45)));
      // Hat: wide brim + crooked pointed cone.
      g.add(mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.07, 9), mat(0x9b8577), -0.2, TOP + 1.74, -0.1));
      const hatGeo = new THREE.ConeGeometry(0.55, 1.35, 9, 4);
      const hp = hatGeo.attributes.position;
      for (let i = 0; i < hp.count; i++) {
        const k = hp.getY(i) / 1.35 + 0.5;
        hp.setX(i, hp.getX(i) + k * k * 0.42);
      }
      hatGeo.computeVertexNormals();
      g.add(mesh(hatGeo, mat(0x9b8577, 0.9), -0.2, TOP + 2.42, -0.1));
      g.add(mesh(new THREE.OctahedronGeometry(0.09, 0), mat(GOLD, 0.45), 0.22, TOP + 3.08, -0.1));
      // Pines
      [[1.25, 0.55, 1], [1.6, -0.6, 0.8], [-1.5, 0.6, 0.9], [0.75, -1.25, 0.85], [-1.15, -1.1, 0.95], [-0.95, 1.35, 0.7], [1.75, 0.15, 0.65], [0.3, -1.6, 0.6]].forEach(([x, z, s]) =>
        pine(g, x, z, s, { trunk: 0x8a6447, low: 0x6f9e7a, high: 0x82b08b }));
      // Bushes around the tower
      [[0.45, 0.6, 0.2], [-0.85, 0.3, 0.17], [0.55, -0.65, 0.16], [-0.6, -0.75, 0.18], [1.05, 1.15, 0.15], [-1.75, -0.15, 0.15]].forEach(([x, z, r], i) =>
        g.add(mesh(jitter(new THREE.IcosahedronGeometry(r, 0), 0.05, 0.04), mat(i % 2 ? 0x9cc28a : 0x8fb985, 0.85), x, TOP + r * 0.6, z)));
      // Mushrooms
      // Chimney on the hat brim, with puffs of smoke rising and fading.
      g.add(mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.34, 6), mat(0xa59d92), -0.72, TOP + 1.92, 0.12));
      const puffs = [0, 1, 2, 3, 4].map((i) => {
        const m = mesh(new THREE.IcosahedronGeometry(0.13, 1), mat(0xe9e5de, 1.0), 0, 0, 0);
        g.add(m);
        return { m, ph: i / 5 };
      });
      tick.push((t) => {
        puffs.forEach((k) => {
          const q = (t * 0.22 + k.ph) % 1; // 0 -> 1 over the life of a puff
          k.m.position.set(-0.72 - q * 0.55, TOP + 2.12 + q * 1.5, 0.12 + Math.sin(q * 5 + k.ph * 6) * 0.08);
          k.m.scale.setScalar(Math.sin(Math.PI * Math.min(q * 1.25, 1)) * (0.6 + q * 1.2) + 0.001);
          k.m.rotation.set(q * 2, q * 3 + k.ph, 0);
        });
      });
      [[0.55, 1.2], [0.85, 1.0], [-1.0, 1.25], [0.3, -1.4]].forEach(([x, z], i) => {
        const s = i === 1 ? 0.75 : 1;
        const m = new THREE.Group();
        m.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.13, 5), mat(0xf0e8dc), 0, 0.065, 0));
        m.add(mesh(new THREE.SphereGeometry(0.1, 7, 3, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xe6827a, 0.7), 0, 0.12, 0));
        m.position.set(x, TOP, z);
        m.scale.setScalar(s);
        g.add(m);
      });
    };

    // Other work: red-orange rock formation, cactus, small turquoise tent with a campfire.
    themes.other = (g, tick) => {
      base(g, { top: 0xf5c9a6 });
      const spire = (r, h, x, z, tilt) => {
        const m = mesh(jitter(new THREE.ConeGeometry(r, h, 5, 3), 0.2, 0.12), mat(0xeb9a7a, 0.9), x, TOP + h / 2 - 0.05, z);
        m.rotation.z = tilt;
        g.add(m);
      };
      spire(0.62, 2.1, -1.2, -0.45, 0.16);
      spire(0.5, 1.7, 1.3, -0.6, -0.18);
      spire(0.36, 1.0, -0.55, -1.25, 0.05);
      g.add(mesh(jitter(new THREE.DodecahedronGeometry(0.34, 0), 0.08, 0.06), mat(0xf0a585, 0.9), 1.55, TOP + 0.22, 0.55));
      // Cactus
      const cactus = (x, z, s, ry) => {
      const c = new THREE.Group();
      c.add(mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.75, 6), mat(0x95bf78), 0, 0.37, 0));
      [[-1, 0.38, 0.32], [1, 0.5, 0.26]].forEach(([sd, y, h]) => {
        c.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 6), mat(0x95bf78), sd * 0.14, y, 0));
        const up = mesh(new THREE.CylinderGeometry(0.055, 0.06, h, 6), mat(0x95bf78), sd * 0.2, y + h / 2, 0);
        c.add(up);
      });
      c.children[1].rotation.z = Math.PI / 2;
      c.children[3].rotation.z = Math.PI / 2;
      c.position.set(x, TOP, z);
      c.scale.setScalar(s);
      c.rotation.y = ry;
      g.add(c);
      };
      cactus(-0.55, 0.75, 1, 0);
      cactus(1.05, 1.25, 0.75, 1.2);
      cactus(-1.6, 0.55, 0.65, 2.1);
      cactus(0.25, -1.05, 0.8, 0.6);
      // Extra boulders
      [[-1.05, 1.35, 0.2], [1.75, -0.05, 0.22], [-1.85, -0.35, 0.16], [0.6, -1.45, 0.18], [-0.1, 1.55, 0.12], [1.4, 1.5, 0.13]].forEach(([x, z, r], i) =>
        g.add(mesh(jitter(new THREE.DodecahedronGeometry(r, 0), 0.06, 0.05), mat(i % 2 ? 0xf0a585 : 0xe3a184, 0.9), x, TOP + r * 0.55, z)));
      // Tent
      const tent = mesh(new THREE.ConeGeometry(0.42, 0.6, 4), mat(0x7fd6cc, 0.7), 0.45, TOP + 0.3, 0.6);
      tent.rotation.y = Math.PI / 4;
      g.add(tent);
      g.add(mesh(new THREE.BoxGeometry(0.14, 0.24, 0.02), mat(0x4f9e96), 0.45, TOP + 0.12, 0.9));
      // Campfire in front of the tent: a ring of stones, crossed logs and flickering flames.
      const fire = new THREE.Group();
      fire.position.set(0.5, TOP, 1.5);
      fire.scale.setScalar(1.3);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        fire.add(mesh(jitter(new THREE.DodecahedronGeometry(0.045, 0), 0.02, 0.01), mat(0xb8b2a8, 0.95), Math.cos(a) * 0.16, 0.025, Math.sin(a) * 0.16));
      }
      [0.5, -0.6].forEach((r) => {
        const log = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.26, 5), mat(0x8a6447), 0, 0.035, 0);
        log.rotation.set(Math.PI / 2, r, 0.15);
        fire.add(log);
      });
      const flames = [[0, 0.2, 0.075, 0xf59a4a, 0], [0.035, 0.14, 0.05, 0xf7c95e, 1.7], [-0.035, 0.12, 0.045, 0xf7c95e, 3.1], [0, 0.11, 0.04, 0xfff0b0, 4.4]].map(([x, h, r, col, ph]) => {
        const f = mesh(new THREE.ConeGeometry(r, h, 5), mat(col, 0.5, { emissive: col, emissiveIntensity: 0.6 }), x, 0.05 + h / 2, 0);
        fire.add(f);
        return { f, h, ph };
      });
      g.add(fire);
      tick.push((t) => {
        flames.forEach((k) => {
          const s = 0.8 + Math.sin(t * 11 + k.ph) * 0.15 + Math.sin(t * 17 + k.ph * 2) * 0.1;
          k.f.scale.set(1 + Math.sin(t * 9 + k.ph) * 0.08, s, 1 + Math.cos(t * 8 + k.ph) * 0.08);
          k.f.position.y = 0.05 + (k.h * s) / 2;
          k.f.rotation.y = t * 2 + k.ph;
          k.f.rotation.z = Math.sin(t * 6 + k.ph) * 0.12;
        });
      });
    };

    // Fallback for future themes: plain green island with a few trees.
    themes.plain = (g) => {
      base(g, { top: 0xaccd8c });
      [[-1.2, 0.4, 1], [0.9, -0.6, 0.9], [0.3, 1.2, 0.8]].forEach(([x, z, s]) => {
        const t = cone(0.3, 0.9, 6, 0x7fae6c, x, TOP + 0.45 * s, z);
        t.scale.setScalar(s);
        g.add(t);
      });
    };

    // 2 to 4 small rocks of different sizes floating under every island.
    // Count, sizes and places are random but fixed per theme (seeded), so they never jump.
    function floatingRocks(g, tick, seedText, top, depth) {
      let seed = 0;
      for (let i = 0; i < seedText.length; i++) seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
      const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      const count = 2 + Math.floor(rnd() * 3);
      const rocks = [];
      for (let i = 0; i < count; i++) {
        // Evenly spread around (with some jitter), out towards the rim, well below the tip.
        const ang = (i / count) * Math.PI * 2 + rnd() * (Math.PI / count) * 0.8;
        const rad = 1.2 + rnd() * 0.8;
        const r = 0.12 + rnd() * 0.2;
        const y = top - rnd() * depth;
        const m = mesh(jitter(new THREE.DodecahedronGeometry(r, 0), 0.05, 0.03), mat(g.userData.rock || 0x4a3f33, 0.95),
          Math.cos(ang) * rad, y, Math.sin(ang) * rad);
        g.add(m);
        rocks.push({ m, y, ph: rnd() * 6.28 });
      }
      tick.push((t) => rocks.forEach((k) => { k.m.position.y = k.y + Math.sin(t * 0.8 + k.ph) * 0.12; k.m.rotation.y = t * 0.3 + k.ph; }));
    }

    // opts.rocks: floating rocks under the cone (off for the hub and the last island).
    function build(theme, opts = {}) {
      const g = new THREE.Group();
      const tick = [];
      (themes[theme] || themes.plain)(g, tick);
      if (theme !== "hub" && opts.rocks !== false) floatingRocks(g, tick, theme, -4.3, 1.3);
      g.userData.tick = (t) => { for (let i = 0; i < tick.length; i++) tick[i](t); };
      return g;
    }

    // Small biplane (forward = +x).
    function biplane() {
      const plane = new THREE.Group();
      const roll = new THREE.Group();
      plane.add(roll);
      const body = mesh(new THREE.CylinderGeometry(0.09, 0.055, 1.1, 6), mat(0x1b1915, 0.5));
      body.rotation.z = Math.PI / 2;
      roll.add(body);
      const stripe = mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.22, 6), mat(GOLD, 0.5), 0.05, 0, 0);
      stripe.rotation.z = Math.PI / 2;
      roll.add(stripe);
      roll.add(mesh(new THREE.BoxGeometry(0.3, 0.03, 1.3), mat(GOLD, 0.6), 0.05, 0.16, 0));
      roll.add(mesh(new THREE.BoxGeometry(0.3, 0.03, 1.3), mat(0xc98f00, 0.6), 0.05, -0.1, 0));
      [-0.4, 0.4].forEach((z) => roll.add(mesh(new THREE.BoxGeometry(0.02, 0.28, 0.02), mat(0xf4efe4), 0.05, 0.03, z)));
      roll.add(mesh(new THREE.BoxGeometry(0.22, 0.26, 0.03), mat(GOLD, 0.6), -0.52, 0.14, 0));
      roll.add(mesh(new THREE.BoxGeometry(0.2, 0.03, 0.5), mat(0xc98f00, 0.6), -0.5, 0.02, 0));
      const prop = mesh(new THREE.BoxGeometry(0.02, 0.55, 0.05), mat(0xf4efe4), 0.58, 0, 0);
      roll.add(prop);
      plane.scale.setScalar(0.95);
      return { plane, roll, prop };
    }

    // Shared lighting: warm key from the upper left, soft sky fill, faint gold rim.
    function lights(scene) {
      // Soft, even light: strong sky/ground fill, gentler key, so shadows are less marked.
      scene.add(new THREE.HemisphereLight(0xfff1d6, 0x9a8a74, 1.9));
      const key = new THREE.DirectionalLight(0xfff1d6, 1.3);
      key.position.set(-5, 8, 5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(GOLD, 0.35);
      rim.position.set(6, 2, -4);
      scene.add(rim);
    }

    // The hub (hero island) is drawn 1.6× the project islands; the plane's orbit around it is
    // sized to match. Shared by the hero scene and the flight scene.
    const HUB = { scale: 1.6, R: 4.8, RZ: 2.9, Y: 2.1, START: 0.6, SPEED: 0.32 };
    // Hero camera, identical in the list view and the 3D view (same island size in both):
    // the whole island, flag to the tip of the cone, and the orbit fit inside the hero box.
    // On narrow (phone) boxes the camera backs off just enough for the orbit to fit the width,
    // and aims lower so the island sits at the top of the box instead of floating mid-way.
    HUB.heroCamera = (pos, look, aspect) => {
      const tan = Math.tan((19 * Math.PI) / 180);
      const d = Math.max(17, 6.0 / (tan * aspect));
      const ly = Math.min(0, 5.9 - d * tan); // flag just under the top edge of the box
      pos.set(0, 2.6 + ly, d);
      look.set(0, ly, 0);
    };
    // Shared hub state (clock, plane angle on the oval, mouse sway), written every frame by
    // whichever view is drawing the hub, so switching 3D <-> list continues seamlessly.
    if (!window.__hubSync) window.__hubSync = { t: 0, ang: HUB.START, mx: 0 };
    return { build, biplane, lights, GOLD, HUB, sync: window.__hubSync };
  }

  window.IslandKit = { create };
})();
