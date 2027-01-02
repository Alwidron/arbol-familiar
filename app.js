(() => {
  "use strict";

  const DATA = window.FAMILY_DATA;
  const byId = new Map(DATA.people.map((p) => [p.id, p]));
  const docById = new Map((DATA.artifacts || []).map((d) => [d.id, d]));

  const GRADE_LABELS = {
    proven: "Probado",
    probable: "Probable",
    lead: "Pista",
    gap: "Hueco",
    living: "Vivo/a"
  };

  const REL_LABELS = {
    1: "Raíz familiar",
    2: "Progenitor/a",
    3: "Abuelo/a",
    4: "Bisabuelo/a",
    5: "Tatarabuelo/a",
    6: "3× tatarabuelo/a",
    7: "4× tatarabuelo/a",
    8: "5× tatarabuelo/a",
    9: "6× tatarabuelo/a",
    10: "7× tatarabuelo/a",
    11: "8× tatarabuelo/a"
  };

  const state = {
    view: "tree",
    treeLayout: "fan", // "fan" | "classic"
    branch: "all",
    showExtended: false,
    selectedId: null,
    ptab: "story",
    history: [],
    rippleActive: false,
    rippleIds: new Set(),
    growGen: 11,
    growTimer: null,
    // Pan & Zoom for radial fan chart
    tx: 0,
    ty: 0,
    scale: 1,
    // Pan & Zoom for classic tree
    ctx: 12,
    cty: 10,
    cscale: 0.9,
    // Pan & Zoom for migration map (SVG 900x480)
    mtx: 0,
    mty: 0,
    mscale: 1,
    // Map animation
    mapYear: 2020,
    mapTimer: null
  };

  const NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : String(v));
    }
    for (const c of Array.isArray(children) ? children : [c]) {
      if (c === null || c === undefined || c === false) continue;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  function svgEl(tag, attrs = {}) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== null && v !== undefined && v !== false) n.setAttribute(k, String(v));
    }
    return n;
  }

  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function fsUrl(id) {
    return /^[A-Z0-9]{4}-[A-Z0-9]{3}$/.test(id)
      ? `https://www.familysearch.org/fr/tree/person/details/${id}`
      : null;
  }

  // Theme toggle
  const savedTheme = localStorage.getItem("fh-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  document.getElementById("btn-theme").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = (cur ? cur === "dark" : prefersDark) ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("fh-theme", next);
  });

  // Build binary Ahnentafel tree slots (1-based index: 1=root, 2*k=father, 2*k+1=mother)
  const rootPerson = DATA.people.find((p) => p.gen === 1 && p.role === "direct") || DATA.people[0];
  const ahnMap = new Map(); // ahn -> { p, gen, slotIdx, totalInGen, parentAhn, childId, empty, emptyRole }

  function buildAhnentafel() {
    ahnMap.clear();
    if (!rootPerson) return;
    const queue = [{ ahn: 1, p: rootPerson, gen: 1, childId: null }];
    while (queue.length) {
      const item = queue.shift();
      const { ahn, p, gen, childId } = item;
      const totalInGen = Math.pow(2, gen - 1);
      const slotIdx = ahn - totalInGen;
      ahnMap.set(ahn, { p, gen, slotIdx, totalInGen, childId, empty: false });
      if (gen >= 11) continue;

      const fAhn = ahn * 2;
      const mAhn = ahn * 2 + 1;
      if (p.father && byId.has(p.father)) {
        queue.push({ ahn: fAhn, p: byId.get(p.father), gen: gen + 1, childId: p.id });
      } else if (gen <= 6) {
        ahnMap.set(fAhn, {
          p: null, gen: gen + 1, slotIdx: fAhn - Math.pow(2, gen), totalInGen: Math.pow(2, gen),
          childId: p.id, forPerson: p, empty: true, emptyRole: "Padre desconocido"
        });
      }
      if (p.mother && byId.has(p.mother)) {
        queue.push({ ahn: mAhn, p: byId.get(p.mother), gen: gen + 1, childId: p.id });
      } else if (gen <= 6) {
        ahnMap.set(mAhn, {
          p: null, gen: gen + 1, slotIdx: mAhn - Math.pow(2, gen), totalInGen: Math.pow(2, gen),
          childId: p.id, forPerson: p, empty: true, emptyRole: "Madre desconocida"
        });
      }
    }
  }

  // Compute all direct descendants downstream of a person (for the Ripple Simulator!)
  function getDownstreamChain(personId) {
    const chain = [];
    const seen = new Set();
    const visit = (id) => {
      if (!id || seen.has(id)) return;
      const node = byId.get(id);
      if (!node || node.role !== "direct") return;
      seen.add(id);
      chain.push(node);
      // Find direct children in DATA.people
      DATA.people.forEach((other) => {
        if (other.role === "direct" && (other.father === id || other.mother === id)) {
          visit(other.id);
        }
      });
    };
    visit(personId);
    return chain.sort((a, b) => b.gen - a.gen);
  }

  // Evidence score (1..5 bars) + plain-language proof summary
  function getEvidence(p) {
    const docs = (DATA.artifacts || []).filter((d) => d.peopleIds.includes(p.id));
    const srcCount = (p.sources || []).length;
    if (p.living) return { score: 5, text: "Persona viva · datos básicos del árbol familiar" };
    if (p.grade === "proven") {
      const score = Math.min(5, Math.max(4, 3 + (docs.length ? 1 : 0) + (srcCount >= 2 ? 1 : 0)));
      return { score, text: `Probado · ${score}/5 · ${Math.max(srcCount, docs.length, 1)} fuente(s) leídas en tinta` };
    }
    if (p.grade === "probable") {
      const score = Math.min(4, Math.max(3, 2 + (srcCount >= 2 ? 1 : 0) + (docs.length ? 1 : 0)));
      return { score, text: `Probable · ${score}/5 · ${Math.max(srcCount, docs.length, 1)} registro(s) con brecha nombrada` };
    }
    if (p.grade === "lead") {
      const score = docs.length ? 2 : 1;
      return { score, text: `Pista · ${score}/5 · hipótesis o árbol sin acta definitiva` };
    }
    return { score: 1, text: "Hueco · 1/5 · faltan registros de padres" };
  }

  // Compose a warm, human narrative story for EVERY person
  function buildPersonStory(p) {
    if (p.story) return p.story;
    const parts = [];
    if (p.summary) parts.push(p.summary);
    if (p.birth && !p.living) parts.push(`Nacimiento registrado: ${p.birth}.`);
    if (p.occupation) parts.push(`Desempeñó el oficio de ${p.occupation}.`);
    if (p.residence) parts.push(`Sus huellas en los padrones y actas lo sitúan en ${p.residence}.`);
    if (p.marriage) parts.push(`Matrimonio: ${p.marriage}.`);
    if (p.death && !p.living && !/sin fecha/i.test(p.death)) parts.push(`Defunción: ${p.death}.`);
    return parts.join(" ");
  }

  // =========================================================================
  // RADIAL FAN CHART (SVG) — 9 Generations, 270° Fan with Arc & Radial Labels
  // =========================================================================
  const fanSvg = document.getElementById("fan-svg");
  const fanViewport = document.getElementById("fan-viewport");

  const RING_RADII = [0, 74, 142, 212, 286, 366, 452, 544, 642, 742, 842, 942];
  const FAN_START = -225; // degrees (bottom-left to bottom-right = 270° open fan!)
  const FAN_SPAN = 270;

  function polar(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function wedgePath(cx, cy, rIn, rOut, a0, a1) {
    const [x0, y0] = polar(cx, cy, rOut, a0);
    const [x1, y1] = polar(cx, cy, rOut, a1);
    const [x2, y2] = polar(cx, cy, rIn, a1);
    const [x3, y3] = polar(cx, cy, rIn, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    return `M ${x0} ${y0} A ${rOut} ${rOut} 0 ${large} 1 ${x1} ${y1} L ${x2} ${y2} A ${rIn} ${rIn} 0 ${large} 0 ${x3} ${y3} Z`;
  }

  function branchFill(branch, gen) {
    const tier = gen <= 3 ? 1 : gen <= 6 ? 2 : 3;
    if (branch === "vidal") return `var(--vidal-${tier})`;
    if (branch === "munoz") return `var(--munoz-${tier})`;
    if (branch === "roncero") return `var(--roncero-${tier})`;
    if (branch === "romero") return `var(--romero-${tier})`;
    return "var(--root-1)";
  }

  function branchInk(branch) {
    if (branch === "vidal") return "var(--vidal-ink)";
    if (branch === "munoz") return "var(--munoz-ink)";
    if (branch === "roncero") return "var(--roncero-ink)";
    if (branch === "romero") return "var(--romero-ink)";
    return "var(--root-ink)";
  }

  function shortName(name, maxLen) {
    const clean = name.replace(/\s*\[.*?\]/g, "").trim();
    if (clean.length <= maxLen) return clean;
    const words = clean.split(/\s+/);
    if (words.length >= 3) {
      const s = `${words[0]} ${words[1]}`;
      if (s.length <= maxLen) return s;
    }
    return clean.slice(0, maxLen - 1) + "…";
  }

  function shortYears(lifespan) {
    const m = (lifespan || "").match(/~?\d{4}/g);
    if (!m) return "";
    return m.length >= 2 ? `${m[0]}–${m[1]}` : m[0];
  }

  function renderFanChart() {
    fanSvg.innerHTML = "";
    const defs = svgEl("defs");
    // Diagonal stripe overlay for unproven ("lead") ancestors
    const pat = svgEl("pattern", { id: "unproven-stripes", width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    pat.appendChild(svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "rgba(30,26,20,0.16)", "stroke-width": 2.4 }));
    defs.appendChild(pat);
    fanSvg.appendChild(defs);

    const gRoot = svgEl("g", { id: "fan-transform-group" });
    fanSvg.appendChild(gRoot);

    const cx = 0, cy = 40;

    // Render outer rings first down to Gen 2, then center circle Gen 1
    for (let gen = state.growGen; gen >= 2; gen--) {
      const rIn = RING_RADII[gen - 1] + 2;
      const rOut = RING_RADII[gen] - 2;
      const total = Math.pow(2, gen - 1);
      const step = FAN_SPAN / total;
      const pad = Math.min(0.6, step * 0.06);

      for (let slot = 0; slot < total; slot++) {
        const ahn = total + slot;
        const entry = ahnMap.get(ahn);
        if (!entry) continue;

        const a0 = FAN_START + slot * step + pad;
        const a1 = FAN_START + (slot + 1) * step - pad;
        const aMid = (a0 + a1) / 2;

        const wg = svgEl("g", { class: "fan-wedge" });

        if (entry.empty) {
          wg.classList.add("empty-wedge");
          if (state.branch !== "all" && entry.forPerson.branch !== state.branch) wg.classList.add("dimmed");
          wg.appendChild(svgEl("path", { d: wedgePath(cx, cy, rIn, rOut, a0, a1) }));
          const [qx, qy] = polar(cx, cy, (rIn + rOut) / 2, aMid);
          const qt = svgEl("text", { x: qx, y: qy + 5, "text-anchor": "middle", class: "fan-qmark" });
          qt.textContent = "?";
          wg.appendChild(qt);
          wg.addEventListener("click", (e) => {
            e.stopPropagation();
            openEmptyDialog(entry);
          });
        } else {
          const p = entry.p;
          const isUnproven = p.grade === "lead" || p.grade === "gap";
          if (state.selectedId === p.id) wg.classList.add("selected");
          if (state.branch !== "all" && p.branch !== state.branch) wg.classList.add("dimmed");
          if (state.rippleActive && state.rippleIds.has(p.id)) wg.classList.add("ghosted");

          const dStr = wedgePath(cx, cy, rIn, rOut, a0, a1);
          wg.appendChild(svgEl("path", {
            d: dStr,
            fill: branchFill(p.branch, gen),
            stroke: isUnproven ? branchInk(p.branch) : "rgba(255,255,255,0.7)",
            "stroke-width": isUnproven ? 1.2 : 1,
            "stroke-dasharray": isUnproven ? "4 3" : null
          }));
          if (isUnproven) {
            wg.appendChild(svgEl("path", { d: dStr, fill: "url(#unproven-stripes)", "pointer-events": "none" }));
          }

          // Labels: tangential along arc for Gen 2–4, radial for Gen 5–9!
          const ink = branchInk(p.branch);
          const rMid = (rIn + rOut) / 2;
          const [lx, ly] = polar(cx, cy, rMid, aMid);
          const labelG = svgEl("g", { "pointer-events": "none" });

          if (gen <= 4) {
            let rot = aMid + 90;
            if (rot > 90 && rot < 270) rot += 180;
            labelG.setAttribute("transform", `translate(${lx},${ly}) rotate(${rot})`);
            const t1 = svgEl("text", { x: 0, y: -2, "text-anchor": "middle", fill: ink, "font-size": gen === 2 ? 12.5 : gen === 3 ? 11 : 9.5, class: "fan-label-name" });
            t1.textContent = shortName(p.name, gen === 2 ? 22 : gen === 3 ? 20 : 18);
            const t2 = svgEl("text", { x: 0, y: 11, "text-anchor": "middle", fill: ink, "font-size": gen === 2 ? 9.5 : 8.2, class: "fan-label-year" });
            t2.textContent = shortYears(p.lifespan);
            labelG.appendChild(t1);
            labelG.appendChild(t2);
          } else {
            // Radial orientation for outer generations
            const normA = ((aMid % 360) + 360) % 360;
            const flip = normA > 90 && normA < 270;
            const rot = flip ? aMid + 180 : aMid;
            labelG.setAttribute("transform", `translate(${lx},${ly}) rotate(${rot})`);
            const fSize = gen <= 6 ? 8.8 : gen === 7 ? 8 : 7.2;
            const t1 = svgEl("text", { x: 0, y: -1, "text-anchor": "middle", fill: ink, "font-size": fSize, class: "fan-label-name" });
            t1.textContent = shortName(p.name, gen <= 6 ? 18 : 15);
            const t2 = svgEl("text", { x: 0, y: 8.5, "text-anchor": "middle", fill: ink, "font-size": fSize - 1.2, class: "fan-label-year" });
            t2.textContent = shortYears(p.lifespan);
            labelG.appendChild(t1);
            if (t2.textContent) labelG.appendChild(t2);
          }
          wg.appendChild(labelG);

          wg.addEventListener("click", (e) => {
            e.stopPropagation();
            openPersonCard(p.id, true);
          });
        }

        gRoot.appendChild(wg);
      }
    }

    // Center Circle: Root Person (Gen 1)
    if (rootPerson) {
      const cg = svgEl("g", { class: `fan-wedge${state.selectedId === rootPerson.id ? " selected" : ""}${state.rippleActive && state.rippleIds.has(rootPerson.id) ? " ghosted" : ""}` });
      cg.appendChild(svgEl("circle", {
        cx, cy, r: RING_RADII[1] - 3,
        fill: "var(--root-1)", stroke: "var(--border-strong)", "stroke-width": 1.6
      }));
      const t1 = svgEl("text", { x: cx, y: cy - 3, "text-anchor": "middle", fill: "var(--root-ink)", "font-size": 12, class: "fan-label-name" });
      t1.textContent = shortName(rootPerson.name, 18);
      const t2 = svgEl("text", { x: cx, y: cy + 13, "text-anchor": "middle", fill: "var(--text-muted)", "font-size": 9.5, class: "fan-label-year" });
      t2.textContent = rootPerson.living ? "Gen 1 · Raíz" : shortYears(rootPerson.lifespan);
      cg.appendChild(t1);
      cg.appendChild(t2);
      cg.addEventListener("click", (e) => {
        e.stopPropagation();
        openPersonCard(rootPerson.id, true);
      });
      gRoot.appendChild(cg);
    }

    applyFanTransform();
  }

  function applyFanTransform() {
    const g = document.getElementById("fan-transform-group");
    if (!g) return;
    const rect = fanViewport.getBoundingClientRect();
    const cx = rect.width / 2 + state.tx;
    const cy = rect.height / 2 + state.ty;
    g.setAttribute("transform", `translate(${cx},${cy}) scale(${state.scale})`);
  }

  function fitFan() {
    const rect = fanViewport.getBoundingClientRect();
    const minDim = Math.min(rect.width, rect.height);
    const maxR = RING_RADII[Math.min(state.growGen, 11)] + 24;
    state.scale = +(Math.max(0.28, Math.min(1.15, (minDim * 0.48) / maxR))).toFixed(3);
    state.tx = 0;
    state.ty = rect.width <= 768 ? 10 : 30;
    applyFanTransform();
  }

  // Reusable 2-finger pinch-to-zoom + 1-finger drag-to-pan + wheel zoom helper
  // Supports starting drags/pinches directly on names, wedges, or cards without getting stuck.
  function attachPinchPan(container, getT, setT, opts = {}) {
    const minS = opts.minScale || 0.25;
    const maxS = opts.maxScale || 4.5;
    const ignoreSelector = opts.ignoreSelector || null;
    const DRAG_THRESHOLD = 6;
    const pointers = new Map();
    let startT = null;
    let startMid = null;
    let startDist = 0;
    let downOrigin = null;
    let didDrag = false;
    let suppressClick = false;
    let suppressTimer = null;

    function getMidAndDist() {
      const pts = Array.from(pointers.values());
      if (pts.length === 1) return { x: pts[0].x, y: pts[0].y, dist: 0 };
      const dx = pts[1].x - pts[0].x;
      const dy = pts[1].y - pts[0].y;
      return {
        x: (pts[0].x + pts[1].x) / 2,
        y: (pts[0].y + pts[1].y) / 2,
        dist: Math.hypot(dx, dy)
      };
    }

    function captureAll() {
      for (const id of pointers.keys()) {
        try { container.setPointerCapture(id); } catch (_) {}
      }
    }

    // Suppress accidental tap/click right after a drag or pinch gesture
    container.addEventListener("click", (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    }, true);

    container.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (pointers.size === 0 && ignoreSelector && e.target.closest(ignoreSelector)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      startT = { ...getT() };
      const md = getMidAndDist();
      startMid = { x: md.x, y: md.y };
      startDist = md.dist;
      if (pointers.size === 1) {
        downOrigin = { x: md.x, y: md.y };
        didDrag = false;
      } else {
        didDrag = true;
        captureAll();
      }
    });

    container.addEventListener("pointermove", (e) => {
      if (!pointers.has(e.pointerId) || !startT) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const md = getMidAndDist();
      if (!didDrag) {
        if (pointers.size >= 2 || (downOrigin && Math.hypot(md.x - downOrigin.x, md.y - downOrigin.y) >= DRAG_THRESHOLD)) {
          didDrag = true;
          captureAll();
          // Re-anchor startMid so there is no initial jump past the threshold
          startT = { ...getT() };
          startMid = { x: md.x, y: md.y };
          startDist = md.dist;
        } else {
          return;
        }
      }
      if (pointers.size === 1) {
        setT({
          tx: startT.tx + (md.x - startMid.x),
          ty: startT.ty + (md.y - startMid.y),
          scale: startT.scale
        });
      } else if (pointers.size >= 2 && startDist > 8) {
        const rect = container.getBoundingClientRect();
        const ratio = md.dist / startDist;
        const nextScale = Math.max(minS, Math.min(maxS, startT.scale * ratio));
        const ox = startMid.x - rect.left - (opts.centerOrigin ? rect.width / 2 : 0);
        const oy = startMid.y - rect.top - (opts.centerOrigin ? rect.height / 2 : 0);
        const k = nextScale / startT.scale;
        setT({
          tx: (md.x - rect.left - (opts.centerOrigin ? rect.width / 2 : 0)) - (ox - startT.tx) * k,
          ty: (md.y - rect.top - (opts.centerOrigin ? rect.height / 2 : 0)) - (oy - startT.ty) * k,
          scale: +nextScale.toFixed(3)
        });
      }
    });

    function release(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      try { if (container.hasPointerCapture(e.pointerId)) container.releasePointerCapture(e.pointerId); } catch (_) {}
      if (pointers.size > 0) {
        startT = { ...getT() };
        const md = getMidAndDist();
        startMid = { x: md.x, y: md.y };
        startDist = md.dist;
      } else {
        if (didDrag) {
          suppressClick = true;
          clearTimeout(suppressTimer);
          suppressTimer = setTimeout(() => { suppressClick = false; }, 120);
        }
        startT = null;
        downOrigin = null;
        didDrag = false;
      }
    }
    container.addEventListener("pointerup", release);
    container.addEventListener("pointercancel", release);

    container.addEventListener("wheel", (e) => {
      e.preventDefault();
      const cur = getT();
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      const nextScale = Math.max(minS, Math.min(maxS, +(cur.scale * factor).toFixed(3)));
      const rect = container.getBoundingClientRect();
      const ox = e.clientX - rect.left - (opts.centerOrigin ? rect.width / 2 : 0);
      const oy = e.clientY - rect.top - (opts.centerOrigin ? rect.height / 2 : 0);
      const k = nextScale / cur.scale;
      setT({
        tx: ox - (ox - cur.tx) * k,
        ty: oy - (oy - cur.ty) * k,
        scale: nextScale
      });
    }, { passive: false });
  }

  attachPinchPan(
    fanViewport,
    () => ({ tx: state.tx, ty: state.ty, scale: state.scale }),
    (t) => { state.tx = t.tx; state.ty = t.ty; state.scale = t.scale; applyFanTransform(); },
    { minScale: 0.24, maxScale: 3.6, centerOrigin: true }
  );

  // =========================================================================
  // CLASSIC HORIZONTAL PEDIGREE TREE VIEW (Gen 1 -> Gen 11)
  // =========================================================================
  const classicViewport = document.getElementById("classic-viewport");
  const classicStage = document.getElementById("classic-stage");
  const classicCols = document.getElementById("classic-cols");
  const classicLinks = document.getElementById("classic-links");

  function applyClassicTransform() {
    classicStage.style.transform = `translate(${state.ctx}px, ${state.cty}px) scale(${state.cscale})`;
  }

  function fitClassic() {
    const rect = classicViewport.getBoundingClientRect();
    state.cscale = rect.width <= 768 ? 0.72 : 0.88;
    state.ctx = 12;
    state.cty = 8;
    applyClassicTransform();
  }

  attachPinchPan(
    classicViewport,
    () => ({ tx: state.ctx, ty: state.cty, scale: state.cscale }),
    (t) => { state.ctx = t.tx; state.cty = t.ty; state.cscale = t.scale; applyClassicTransform(); },
    { minScale: 0.28, maxScale: 2.6, centerOrigin: false }
  );

  function renderClassicTree() {
    classicCols.innerHTML = "";
    for (let gen = 1; gen <= state.growGen; gen++) {
      const total = Math.pow(2, gen - 1);
      const colEntries = [];
      for (let slot = 0; slot < total; slot++) {
        const entry = ahnMap.get(total + slot);
        if (entry) colEntries.push(entry);
      }
      if (!colEntries.length) continue;

      const col = el("div", { class: "classic-col" }, [
        el("div", { class: "classic-col-head", text: DATA.generationLabels[gen] || `Gen ${gen}` })
      ]);

      colEntries.forEach((entry) => {
        if (entry.empty) {
          const btn = el("button", {
            type: "button",
            class: `classic-card empty-card branch-${entry.forPerson.branch}${state.branch !== "all" && entry.forPerson.branch !== state.branch ? " dimmed" : ""}`,
            "data-child": entry.childId || "",
            onclick: () => openEmptyDialog(entry)
          }, [
            el("span", { class: "classic-card-name", text: `? ${entry.emptyRole}` }),
            el("span", { class: "classic-card-sub", text: `De ${shortName(entry.forPerson.name, 18)}` })
          ]);
          col.appendChild(btn);
        } else {
          const p = entry.p;
          const isUnproven = p.grade === "lead" || p.grade === "gap";
          const btn = el("button", {
            type: "button",
            class: `classic-card branch-${p.branch}${isUnproven ? " unproven" : ""}${state.selectedId === p.id ? " selected" : ""}${state.branch !== "all" && p.branch !== state.branch && p.branch !== "root" ? " dimmed" : ""}${state.rippleActive && state.rippleIds.has(p.id) ? " ghosted" : ""}`,
            "data-id": p.id,
            "data-child": entry.childId || "",
            onclick: () => openPersonCard(p.id, true)
          }, [
            el("span", { class: "classic-card-name", text: p.name }),
            el("span", { class: "classic-card-sub", text: `${p.lifespan} · ${GRADE_LABELS[p.grade] || p.grade}` })
          ]);
          col.appendChild(btn);
        }
      });

      classicCols.appendChild(col);
    }

    applyClassicTransform();
    requestAnimationFrame(drawClassicLinks);
  }

  function drawClassicLinks() {
    if (state.treeLayout !== "classic") return;
    const w = classicCols.scrollWidth;
    const h = classicCols.scrollHeight;
    classicLinks.setAttribute("width", String(w));
    classicLinks.setAttribute("height", String(h));
    classicLinks.setAttribute("viewBox", `0 0 ${w} ${h}`);
    classicLinks.innerHTML = "";

    const stageRect = classicStage.getBoundingClientRect();
    const s = state.cscale || 1;
    const byNode = new Map();
    classicCols.querySelectorAll(".classic-card[data-id]").forEach((n) => byNode.set(n.dataset.id, n));

    classicCols.querySelectorAll(".classic-card[data-child]").forEach((parentEl) => {
      const childId = parentEl.dataset.child;
      if (!childId) return;
      const childEl = byNode.get(childId);
      if (!childEl) return;
      const cR = childEl.getBoundingClientRect();
      const pR = parentEl.getBoundingClientRect();
      const x1 = (cR.right - stageRect.left) / s;
      const y1 = (cR.top + cR.height / 2 - stageRect.top) / s;
      const x2 = (pR.left - stageRect.left) / s;
      const y2 = (pR.top + pR.height / 2 - stageRect.top) / s;
      const mx = (x1 + x2) / 2;
      const path = svgEl("path", { d: `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}` });
      if (state.selectedId && (parentEl.dataset.id === state.selectedId || childId === state.selectedId)) {
        path.classList.add("highlighted");
      } else if (parentEl.classList.contains("dimmed") || childEl.classList.contains("dimmed")) {
        path.classList.add("dimmed");
      }
      classicLinks.appendChild(path);
    });
  }

  function renderActiveTree() {
    if (state.treeLayout === "classic") {
      fanViewport.hidden = true;
      classicViewport.hidden = false;
      renderClassicTree();
    } else {
      classicViewport.hidden = true;
      fanViewport.hidden = false;
      renderFanChart();
    }
  }

  const btnLayout = document.getElementById("btn-layout");
  btnLayout.addEventListener("click", () => {
    state.treeLayout = state.treeLayout === "fan" ? "classic" : "fan";
    const isClassic = state.treeLayout === "classic";
    btnLayout.classList.toggle("active", isClassic);
    btnLayout.setAttribute("aria-pressed", isClassic ? "true" : "false");
    btnLayout.textContent = isClassic ? "Abanico" : "Clásico";
    renderActiveTree();
    if (isClassic) fitClassic(); else fitFan();
  });

  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    if (state.treeLayout === "classic") {
      state.cscale = Math.min(2.6, +(state.cscale * 1.2).toFixed(3));
      applyClassicTransform();
    } else {
      state.scale = Math.min(3.6, +(state.scale * 1.22).toFixed(3));
      applyFanTransform();
    }
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    if (state.treeLayout === "classic") {
      state.cscale = Math.max(0.28, +(state.cscale * 0.84).toFixed(3));
      applyClassicTransform();
    } else {
      state.scale = Math.max(0.24, +(state.scale * 0.82).toFixed(3));
      applyFanTransform();
    }
  });
  document.getElementById("btn-fit").addEventListener("click", () => {
    if (state.treeLayout === "classic") fitClassic(); else fitFan();
  });

  // Signature Grow Animation ("Generación 1 de 11" -> bloom outward!)
  const growPill = document.getElementById("grow-indicator");
  document.getElementById("btn-grow").addEventListener("click", () => {
    if (state.growTimer) {
      clearInterval(state.growTimer);
      state.growTimer = null;
      state.growGen = 11;
      growPill.hidden = true;
      renderActiveTree();
      if (state.treeLayout === "classic") fitClassic(); else fitFan();
      return;
    }
    state.growGen = 1;
    growPill.hidden = false;
    growPill.textContent = "Generación 1 de 11";
    renderActiveTree();
    if (state.treeLayout === "fan") fitFan();
    state.growTimer = setInterval(() => {
      state.growGen++;
      growPill.textContent = `Generación ${state.growGen} de 11`;
      renderActiveTree();
      if (state.treeLayout === "fan") fitFan();
      if (state.growGen >= 11) {
        clearInterval(state.growTimer);
        state.growTimer = null;
        setTimeout(() => { growPill.hidden = true; }, 1400);
      }
    }, 620);
  });

  // =========================================================================
  // EXTENDED FAMILY TRAY (+ Ext.)
  // =========================================================================
  const extTray = document.getElementById("ext-tray");
  const extList = document.getElementById("ext-tray-list");
  const btnExt = document.getElementById("btn-extended");
  const extLabel = document.getElementById("extended-label");

  function renderExtendedTray() {
    extList.innerHTML = "";
    const cols = DATA.people.filter((p) => p.role === "collateral" && (state.branch === "all" || p.branch === state.branch));
    cols.sort((a, b) => a.gen - b.gen);
    for (const c of cols) {
      extList.appendChild(el("button", {
        type: "button",
        class: "ext-item",
        onclick: () => openPersonCard(c.id, true)
      }, [
        el("div", {}, [
          el("strong", { text: c.name }),
          el("small", { text: `Gen ${c.gen} · ${c.lifespan}` })
        ]),
        el("span", { class: `grade-pill grade-${c.grade}`, text: GRADE_LABELS[c.grade] || c.grade })
      ]));
    }
  }

  function toggleExtended() {
    state.showExtended = !state.showExtended;
    btnExt.classList.toggle("active", state.showExtended);
    btnExt.setAttribute("aria-pressed", state.showExtended ? "true" : "false");
    extLabel.textContent = state.showExtended ? "✓ Ext." : "+ Ext.";
    extTray.hidden = !state.showExtended || state.view !== "tree";
    if (state.showExtended) renderExtendedTray();
  }
  btnExt.addEventListener("click", toggleExtended);
  document.getElementById("ext-tray-close").addEventListener("click", toggleExtended);

  // =========================================================================
  // FLOATING PER-PERSON EDITORIAL CARD (Story, Family, Docs, Notes + Ripple)
  // =========================================================================
  const personCard = document.getElementById("person-card");
  const pcBack = document.getElementById("pc-back");
  const pcGen = document.getElementById("pc-gen");
  const pcHead = document.getElementById("pc-head");
  const pcBody = document.getElementById("pc-body");

  function openPersonCard(id, resetHistory = true) {
    const p = byId.get(id);
    if (!p) return;

    if (resetHistory) state.history = [];
    else if (state.selectedId && state.selectedId !== id) state.history.push(state.selectedId);

    // Clear ripple if switching person
    if (state.selectedId !== id && state.rippleActive) {
      state.rippleActive = false;
      state.rippleIds.clear();
    }

    state.selectedId = id;
    pcBack.hidden = state.history.length === 0;
    pcGen.textContent = `${DATA.generationLabels[p.gen] || `Gen ${p.gen}`}${p.role === "collateral" ? " · Familia extendida" : ""}`;

    // Header + 5-bar confidence meter
    const ev = getEvidence(p);
    const bars = el("span", { class: `sig-bars grade-${p.grade}`, "aria-hidden": "true" },
      [1, 2, 3, 4, 5].map((n) => el("i", { class: n <= ev.score ? "on" : "" }))
    );

    const displayId = p.fsId || p.id;
    const url = fsUrl(displayId);
    pcHead.innerHTML = "";
    pcHead.appendChild(el("h2", { id: "pc-name", text: p.name }));
    pcHead.appendChild(el("div", { class: "pc-sub" }, [
      `${p.role === "collateral" ? "Colateral" : (REL_LABELS[p.gen] || `Gen ${p.gen}`)} · ${p.lifespan} `,
      url ? el("a", { href: url, target: "_blank", rel: "noopener noreferrer", style: "color:var(--amber);text-decoration:none;font-weight:600;", text: `· FS ${displayId} ↗` }) : ""
    ]));
    pcHead.appendChild(el("div", { class: "confidence-bar" }, [
      bars,
      el("span", { text: ev.text })
    ]));

    personCard.hidden = false;
    renderPersonTab();
    renderActiveTree();
  }

  function renderPersonTab() {
    const p = byId.get(state.selectedId);
    if (!p) return;

    document.querySelectorAll(".pc-tab").forEach((b) => {
      const active = b.dataset.ptab === state.ptab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    pcBody.innerHTML = "";
    pcBody.scrollTop = 0;

    if (state.ptab === "story") {
      // Narrative prose
      pcBody.appendChild(el("p", { class: "story-prose", text: buildPersonStory(p) }));

      // Anecdotes
      if (p.anecdotes && p.anecdotes.length) {
        pcBody.appendChild(el("div", {}, [
          el("p", { class: "section-kicker", text: "Anécdotas y detalles de vida" }),
          el("div", { style: "display:flex;flex-direction:column;gap:8px;" },
            p.anecdotes.map((a) => el("blockquote", { class: "anec-card", text: a }))
          )
        ]));
      }

      // Signature Dark-Mode "What If They Hadn't Made It?" Ripple Simulator (for direct ancestors gen >= 2)
      if (p.role === "direct" && p.gen >= 2) {
        const chain = getDownstreamChain(p.id);
        const rippleBtn = el("button", {
          type: "button",
          class: `amber-btn${state.rippleActive ? " restore" : ""}`,
          text: state.rippleActive ? "Restaurar la línea" : "Trazar el efecto",
          onclick: () => {
            state.rippleActive = !state.rippleActive;
            state.rippleIds = state.rippleActive ? new Set(chain.map((x) => x.id)) : new Set();
            renderPersonTab();
            renderActiveTree();
          }
        });
        pcBody.appendChild(el("div", { class: "ripple-card" }, [
          el("div", { class: "ripple-top" }, [
            el("div", {}, [
              el("div", { class: "ripple-kicker", text: "¿Y SI NO HUBIERA LLEGADO?" }),
              el("div", { class: "ripple-sub", text: "Simulador de descendencia directa en el árbol" })
            ]),
            el("span", {
              class: `ripple-badge${state.rippleActive ? " gone" : ""}`,
              text: state.rippleActive ? `${chain.length} desaparecen` : `${chain.length} vidas en juego`
            })
          ]),
          el("div", { class: "ripple-list" }, chain.map((d) =>
            el("span", {
              class: `ripple-chip${state.rippleActive ? " struck" : ""}`,
              text: `${shortName(d.name, 20)} · G${d.gen}`
            })
          )),
          rippleBtn
        ]));
      }
    } else if (state.ptab === "family") {
      const rels = [];
      if (p.father && byId.has(p.father)) rels.push({ id: p.father, role: "Padre" });
      if (p.mother && byId.has(p.mother)) rels.push({ id: p.mother, role: "Madre" });
      (p.spouses || []).forEach((s) => byId.has(s) && rels.push({ id: s, role: "Cónyuge" }));
      (p.children || []).forEach((c) => byId.has(c) && rels.push({ id: c, role: "Hijo/a" }));

      // Auto-computed siblings
      const seen = new Set(rels.map((r) => r.id));
      if (p.father || p.mother) {
        DATA.people.forEach((o) => {
          if (o.id === p.id || seen.has(o.id)) return;
          if ((p.father && o.father === p.father) || (p.mother && o.mother === p.mother)) {
            seen.add(o.id);
            rels.push({ id: o.id, role: "Hermano/a" });
          }
        });
      }

      if (rels.length) {
        pcBody.appendChild(el("div", { class: "rel-group" }, [
          el("p", { class: "section-kicker", text: "Familiares enlazados y hermanos" }),
          ...rels.map((r) => {
            const rel = byId.get(r.id);
            return el("button", {
              type: "button",
              class: "rel-row",
              onclick: () => openPersonCard(rel.id, false)
            }, [
              el("span", {}, [
                el("span", { class: "rel-role", text: r.role }),
                el("strong", { text: rel.name })
              ]),
              el("span", { class: `grade-pill grade-${rel.grade}`, text: GRADE_LABELS[rel.grade] || rel.grade })
            ]);
          })
        ]));
      } else {
        pcBody.appendChild(el("p", { class: "story-prose", text: "Aún no hay familiares enlazados en esta ficha." }));
      }
    } else if (state.ptab === "docs") {
      // Embedded real manuscript scans for this person
      const docs = (DATA.artifacts || []).filter((d) => d.peopleIds.includes(p.id));
      if (docs.length) {
        pcBody.appendChild(el("p", { class: "section-kicker", text: `Capturas de documentos originales (${docs.length})` }));
        docs.forEach((d) => {
          pcBody.appendChild(el("button", {
            type: "button",
            class: "doc-thumb-btn",
            onclick: () => openLightbox(d)
          }, [
            el("img", { src: d.img, alt: d.title, loading: "lazy" }),
            el("strong", { text: `${d.dateLabel} · ${d.title}` }),
            el("span", { text: d.whyItMatters })
          ]));
        });
      }

      if (p.sources && p.sources.length) {
        pcBody.appendChild(el("p", { class: "section-kicker", text: `Citas y fuentes (${p.sources.length})` }));
        p.sources.forEach((s) => {
          pcBody.appendChild(el("div", { class: "fact-box" }, [
            s.url
              ? el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", style: "color:var(--amber);font-weight:600;font-size:0.84rem;text-decoration:none;", text: `${s.title} ↗` })
              : el("strong", { style: "font-size:0.84rem;", text: s.title }),
            el("div", { style: "font-size:0.74rem;color:var(--text-muted);margin-top:2px;", text: s.cite || "" })
          ]));
        });
      }
      if (!docs.length && !(p.sources && p.sources.length)) {
        pcBody.appendChild(el("p", { class: "story-prose", text: "Todavía no hay documentos primarios leídos para esta ficha." }));
      }
    } else if (state.ptab === "notes") {
      if (p.alertSummary) {
        pcBody.appendChild(el("div", { class: "alert-callout" }, [el("strong", { text: "Alerta: " }), p.alertSummary]));
      }
      if (p.gapReason) {
        pcBody.appendChild(el("div", { class: "gap-callout" }, [el("strong", { text: "Estado de prueba: " }), p.gapReason]));
      }
      const facts = [
        ["Nacimiento", p.birth],
        ["Matrimonio", p.marriage],
        ["Defunción", p.death],
        ["Oficio", p.occupation],
        ["Residencia", p.residence],
        ["Alfabetización", p.literacy]
      ].filter(([, v]) => Boolean(v));
      if (facts.length) {
        pcBody.appendChild(el("dl", { class: "facts-grid" }, facts.map(([k, v]) =>
          el("div", { class: "fact-box" }, [el("dt", { text: k }), el("dd", { text: v })])
        )));
      }
      if (p.notes && p.notes.length) {
        pcBody.appendChild(el("p", { class: "section-kicker", text: "Notas de investigación" }));
        p.notes.forEach((n) => pcBody.appendChild(el("div", { class: "fact-box", text: n })));
      }
    }
  }

  document.querySelectorAll(".pc-tab").forEach((b) => {
    b.addEventListener("click", () => {
      state.ptab = b.dataset.ptab;
      renderPersonTab();
    });
  });

  pcBack.addEventListener("click", () => {
    const prev = state.history.pop();
    if (prev) openPersonCard(prev, false);
  });

  document.getElementById("pc-close").addEventListener("click", () => {
    personCard.hidden = true;
    state.selectedId = null;
    state.rippleActive = false;
    state.rippleIds.clear();
    renderActiveTree();
  });

  // =========================================================================
  // VIEW 2: DOCUMENTS GALLERY & LIGHTBOX
  // =========================================================================
  const lbDialog = document.getElementById("lightbox-dialog");
  function openLightbox(d) {
    document.getElementById("lb-date").textContent = `${d.dateLabel} · ${d.place}`;
    document.getElementById("lb-title").textContent = d.title;
    const img = document.getElementById("lb-img");
    img.src = d.img;
    img.alt = d.title;
    document.getElementById("lb-why").textContent = d.whyItMatters;
    document.getElementById("lb-quote").textContent = d.transcription;
    document.getElementById("lb-cite").textContent = d.cite;
    const ext = document.getElementById("lb-url");
    ext.href = d.url;

    const peopleWrap = document.getElementById("lb-people");
    peopleWrap.innerHTML = "";
    (d.peopleIds || []).forEach((pid) => {
      const p = byId.get(pid);
      if (!p) return;
      peopleWrap.appendChild(el("button", {
        type: "button",
        class: "rel-row",
        style: "padding:4px 9px;font-size:0.76rem;",
        text: p.name,
        onclick: () => {
          lbDialog.close();
          switchView("tree");
          openPersonCard(p.id, true);
        }
      }));
    });
    lbDialog.showModal();
  }
  document.getElementById("lb-close").addEventListener("click", () => lbDialog.close());
  lbDialog.addEventListener("click", (e) => { if (e.target === lbDialog) lbDialog.close(); });

  function renderArtifacts() {
    const grid = document.getElementById("artifacts-grid");
    grid.innerHTML = "";
    (DATA.artifacts || []).forEach((d) => {
      grid.appendChild(el("button", {
        type: "button",
        class: "artifact-card",
        onclick: () => openLightbox(d)
      }, [
        el("img", { src: d.img, alt: d.title, loading: "lazy" }),
        el("div", { class: "artifact-card-body" }, [
          el("div", { class: "artifact-meta" }, [
            el("span", { text: `${d.dateLabel} · ${d.place}` }),
            el("span", { class: `grade-pill grade-${d.grade}`, text: GRADE_LABELS[d.grade] || d.grade })
          ]),
          el("h3", { text: d.title }),
          el("p", { text: d.whyItMatters })
        ])
      ]));
    });
  }

  // =========================================================================
  // VIEW 3: TIMELINE
  // =========================================================================
  function renderTimeline() {
    const wrap = document.getElementById("chrono-list");
    wrap.innerHTML = "";
    const events = [];
    (DATA.artifacts || []).forEach((d) => {
      events.push({ year: d.year, label: d.dateLabel, title: d.title, desc: d.whyItMatters, doc: d });
    });
    DATA.people.filter((p) => !p.living && p.role === "direct").forEach((p) => {
      const m = (p.lifespan || "").match(/\d{4}/);
      if (m) {
        events.push({
          year: Number(m[0]),
          label: m[0],
          title: `${p.name} (${REL_LABELS[p.gen] || `Gen ${p.gen}`})`,
          desc: p.summary || p.placesSummary || "",
          personId: p.id
        });
      }
    });
    events.sort((a, b) => a.year - b.year);

    events.forEach((ev) => {
      const card = el("article", { class: "chrono-item" }, [
        el("div", { class: "chrono-year", text: ev.label }),
        el("h3", { text: ev.title }),
        el("p", { text: ev.desc }),
        ev.doc
          ? el("button", {
              type: "button",
              class: "pill-btn",
              style: "margin-top:8px;background:var(--surface-soft);",
              text: "Ver captura del documento ↗",
              onclick: () => openLightbox(ev.doc)
            })
          : ev.personId
          ? el("button", {
              type: "button",
              class: "pill-btn",
              style: "margin-top:8px;background:var(--surface-soft);",
              text: "Abrir ficha →",
              onclick: () => { switchView("tree"); openPersonCard(ev.personId, true); }
            })
          : null
      ]);
      wrap.appendChild(card);
    });
  }

  // =========================================================================
  // VIEW 4: ANIMATED MIGRATION MAP (Places) WITH 2-FINGER PINCH-TO-ZOOM!
  // =========================================================================
  const mapViewport = document.getElementById("map-viewport");
  function applyMapTransform() {
    const g = document.getElementById("map-transform-group");
    if (!g) return;
    g.setAttribute("transform", `translate(${state.mtx},${state.mty}) scale(${state.mscale})`);
  }

  attachPinchPan(
    mapViewport,
    () => ({ tx: state.mtx, ty: state.mty, scale: state.mscale }),
    (t) => {
      // Convert viewport pixel deltas to SVG viewBox (900x480) coordinates
      const rect = mapViewport.getBoundingClientRect();
      const sx = rect.width > 0 ? 900 / rect.width : 1;
      const sy = rect.height > 0 ? 480 / rect.height : 1;
      state.mtx = t.tx;
      state.mty = t.ty;
      state.mscale = t.scale;
      const g = document.getElementById("map-transform-group");
      if (g) g.setAttribute("transform", `translate(${t.tx * sx},${t.ty * sy}) scale(${t.scale})`);
    },
    { minScale: 1, maxScale: 6, centerOrigin: false }
  );

  function resetMapZoom() {
    state.mtx = 0; state.mty = 0; state.mscale = 1;
    applyMapTransform();
  }
  document.getElementById("map-zoom-in").addEventListener("click", () => {
    const rect = mapViewport.getBoundingClientRect();
    const next = Math.min(6, +(state.mscale * 1.35).toFixed(3));
    const k = next / state.mscale;
    const cx = rect.width / 2, cy = rect.height / 2;
    state.mtx = cx - (cx - state.mtx) * k;
    state.mty = cy - (cy - state.mty) * k;
    state.mscale = next;
    const sx = rect.width > 0 ? 900 / rect.width : 1;
    const sy = rect.height > 0 ? 480 / rect.height : 1;
    const g = document.getElementById("map-transform-group");
    if (g) g.setAttribute("transform", `translate(${state.mtx * sx},${state.mty * sy}) scale(${state.mscale})`);
  });
  document.getElementById("map-zoom-out").addEventListener("click", () => {
    const rect = mapViewport.getBoundingClientRect();
    const next = Math.max(1, +(state.mscale * 0.75).toFixed(3));
    if (next <= 1.02) { resetMapZoom(); return; }
    const k = next / state.mscale;
    const cx = rect.width / 2, cy = rect.height / 2;
    state.mtx = cx - (cx - state.mtx) * k;
    state.mty = cy - (cy - state.mty) * k;
    state.mscale = next;
    const sx = rect.width > 0 ? 900 / rect.width : 1;
    const sy = rect.height > 0 ? 480 / rect.height : 1;
    const g = document.getElementById("map-transform-group");
    if (g) g.setAttribute("transform", `translate(${state.mtx * sx},${state.mty * sy}) scale(${state.mscale})`);
  });
  document.getElementById("map-zoom-reset").addEventListener("click", resetMapZoom);

  function renderMigrationMap(year) {
    const svg = document.getElementById("migration-svg");
    svg.innerHTML = "";
    const gMap = svgEl("g", { id: "map-transform-group" });
    svg.appendChild(gMap);

    // Stylized Iberia + Western Mediterranean + Liguria backdrop
    gMap.appendChild(svgEl("rect", { x: 0, y: 0, width: 900, height: 480, fill: "var(--surface-soft)" }));
    // Stylized Iberia silhouette
    gMap.appendChild(svgEl("path", {
      d: "M 135 120 L 440 108 L 515 155 L 472 255 L 405 335 L 285 418 L 195 405 L 145 345 L 128 240 Z",
      fill: "var(--surface)", stroke: "var(--border-strong)", "stroke-width": 1.4
    }));
    // Stylized Liguria / NW Italy coast
    gMap.appendChild(svgEl("path", {
      d: "M 730 135 Q 785 95 855 125 L 885 215 L 815 225 L 775 160 Z",
      fill: "var(--surface)", stroke: "var(--border-strong)", "stroke-width": 1.4
    }));

    const active = (DATA.migrations || []).filter((m) => m.year <= year);
    const branchColor = { vidal: "#1d626e", munoz: "#537043", roncero: "#a94c33", romero: "#9a701a" };

    // Draw migration arcs
    active.forEach((m, idx) => {
      const col = branchColor[m.branch] || "#d9822b";
      const isLatest = idx === active.length - 1;
      if (m.x1 !== m.x2 || m.y1 !== m.y2) {
        const mx = (m.x1 + m.x2) / 2;
        const my = Math.min(m.y1, m.y2) - 42;
        gMap.appendChild(svgEl("path", {
          d: `M ${m.x1} ${m.y1} Q ${mx} ${my} ${m.x2} ${m.y2}`,
          fill: "none", stroke: col,
          "stroke-width": isLatest ? 3 : 1.9,
          "stroke-dasharray": m.year === 1748 ? "6 4" : null,
          opacity: isLatest ? 1 : 0.65
        }));
      }
      gMap.appendChild(svgEl("circle", { cx: m.x1, cy: m.y1, r: isLatest ? 6 : 4, fill: col }));
      gMap.appendChild(svgEl("circle", { cx: m.x2, cy: m.y2, r: isLatest ? 6.5 : 4.2, fill: col, stroke: "#fff", "stroke-width": 1.5 }));
    });

    // Key city labels
    const cities = [
      { name: "Génova · Liguria (4 linajes)", x: 808, y: 95 },
      { name: "Cantabria (Campoo)", x: 315, y: 103 },
      { name: "Valcarca (Huesca)", x: 455, y: 124 },
      { name: "Madrid", x: 355, y: 165 },
      { name: "Santiponce / Sevilla", x: 248, y: 292 },
      { name: "Morón", x: 314, y: 326 },
      { name: "Málaga", x: 382, y: 386 },
      { name: "Cortes", x: 324, y: 379 },
      { name: "Jerez", x: 248, y: 350 },
      { name: "Sanlúcar", x: 178, y: 346 },
      { name: "El Puerto", x: 185, y: 369 },
      { name: "San Fernando", x: 162, y: 392 },
      { name: "Medina Sidonia", x: 286, y: 381 },
      { name: "Chiclana / Conil", x: 234, y: 422 },
      { name: "Los Barrios", x: 306, y: 416 }
    ];
    cities.forEach((c) => {
      const t = svgEl("text", { x: c.x, y: c.y, fill: "var(--text)", "font-size": 11, "font-weight": 600, "text-anchor": "middle" });
      t.textContent = c.name;
      gMap.appendChild(t);
    });

    // Preserve current zoom/pan while playing animation!
    const rect = mapViewport.getBoundingClientRect();
    const sx = rect.width > 0 ? 900 / rect.width : 1;
    const sy = rect.height > 0 ? 480 / rect.height : 1;
    gMap.setAttribute("transform", `translate(${state.mtx * sx},${state.mty * sy}) scale(${state.mscale})`);

    const latest = active[active.length - 1];
    document.getElementById("map-caption").textContent = latest
      ? `${latest.year}: ${latest.label}`
      : "1672: Inicio del recorrido familiar";
    document.getElementById("map-year").textContent = String(year);
    document.getElementById("map-slider").value = String(year);
  }

  function renderTowns() {
    const grid = document.getElementById("towns-grid");
    grid.innerHTML = "";
    (DATA.towns || []).forEach((t) => {
      grid.appendChild(el("div", { class: "town-card" }, [
        el("strong", { text: t.town }),
        el("span", { text: t.who })
      ]));
    });
  }

  const mapPlayBtn = document.getElementById("map-play");
  const mapSlider = document.getElementById("map-slider");
  mapSlider.addEventListener("input", () => {
    state.mapYear = Number(mapSlider.value);
    renderMigrationMap(state.mapYear);
  });
  mapPlayBtn.addEventListener("click", () => {
    if (state.mapTimer) {
      clearInterval(state.mapTimer);
      state.mapTimer = null;
      mapPlayBtn.textContent = "▶ Reproducir";
      return;
    }
    state.mapYear = 1672;
    mapPlayBtn.textContent = "⏸ Pausar";
    renderMigrationMap(state.mapYear);
    state.mapTimer = setInterval(() => {
      state.mapYear += 12;
      if (state.mapYear >= 2020) {
        state.mapYear = 2020;
        clearInterval(state.mapTimer);
        state.mapTimer = null;
        mapPlayBtn.textContent = "▶ Reproducir";
      }
      renderMigrationMap(state.mapYear);
    }, 220);
  });

  // =========================================================================
  // VIEW 5: STORY CHAPTERS
  // =========================================================================
  function renderChapters() {
    const wrap = document.getElementById("chapters-wrap");
    wrap.innerHTML = "";
    (DATA.chapters || []).forEach((ch) => {
      const doc = docById.get(ch.docId);
      wrap.appendChild(el("article", { class: "chapter-card" }, [
        el("div", { class: "chapter-num", text: ch.num }),
        el("h2", { text: ch.title }),
        el("div", { class: "chapter-span", text: ch.span }),
        ...ch.paragraphs.map((para) => el("p", { text: para })),
        doc ? el("div", { class: "chapter-doc-preview" }, [
          el("button", {
            type: "button",
            class: "doc-thumb-btn",
            style: "max-width:380px;",
            onclick: () => openLightbox(doc)
          }, [
            el("img", { src: doc.img, alt: doc.title, loading: "lazy" }),
            el("strong", { text: `${doc.dateLabel} · ${doc.title}` }),
            el("span", { text: "Pulsa para ampliar y leer la transcripción ↗" })
          ])
        ]) : null
      ]));
    });
  }

  // =========================================================================
  // VIEW 6: MYSTERIES & REQUESTS
  // =========================================================================
  function renderMysteries() {
    const wrap = document.getElementById("mysteries-wrap");
    wrap.innerHTML = "";

    wrap.appendChild(el("p", { class: "section-kicker", text: "Banderas rojas, misterios resueltos y huecos abiertos" }));
    const mGrid = el("div", { class: "mysteries-grid" });
    (DATA.redFlags || []).forEach((f) => {
      const cls = f.status === "resolved" ? "grade-proven" : f.status === "probable" ? "grade-probable" : f.status === "alert" ? "grade-alert" : "grade-lead";
      mGrid.appendChild(el("article", { class: "mystery-card" }, [
        el("div", { class: "mystery-head" }, [
          el("h3", { text: f.title }),
          el("span", { class: `grade-pill ${cls}`, text: f.statusLabel })
        ]),
        el("p", { text: f.detail })
      ]));
    });
    wrap.appendChild(mGrid);

    wrap.appendChild(el("p", { class: "section-kicker", text: "Trampas de apellido en padrones manuscritos" }));
    const dGrid = el("div", { class: "mysteries-grid" });
    (DATA.surnameDrifts || []).forEach((d) => {
      dGrid.appendChild(el("article", { class: "mystery-card" }, [
        el("h3", { text: d.canonical }),
        el("p", { text: `${d.seen} — ${d.note}` })
      ]));
    });
    wrap.appendChild(dGrid);

    wrap.appendChild(el("p", { class: "section-kicker", text: "Solicitudes enviadas a Registros Civiles y archivos" }));
    const rGrid = el("div", { class: "mysteries-grid" });
    (DATA.requests || []).forEach((r) => {
      rGrid.appendChild(el("article", { class: "mystery-card" }, [
        el("div", { class: "mystery-head" }, [
          el("h3", { text: r.target }),
          el("span", { class: "grade-pill grade-probable", text: r.status })
        ]),
        el("p", { text: `${r.channel} (${r.date}) — ${r.detail}` })
      ]));
    });
    wrap.appendChild(rGrid);
  }

  // =========================================================================
  // EMPTY BOX DIALOG ("¿Sabes quién va aquí?")
  // =========================================================================
  const emptyDialog = document.getElementById("empty-dialog");
  function openEmptyDialog(entry) {
    const p = entry.forPerson;
    document.getElementById("empty-title").textContent = `${entry.emptyRole} de ${p.name}`;
    const body = document.getElementById("empty-body");
    body.innerHTML = "";
    body.appendChild(el("p", {
      text: `Este hueco corresponde a la Generación ${entry.gen}. Todavía no tenemos un acta primaria que nombre a ${entry.emptyRole.toLowerCase()} de ${p.name} (${p.lifespan}).`
    }));
    if (p.gapReason) {
      body.appendChild(el("div", { class: "gap-callout", text: p.gapReason }));
    }
    body.appendChild(el("button", {
      type: "button",
      class: "amber-btn",
      text: `Abrir la ficha de ${p.name} →`,
      onclick: () => { emptyDialog.close(); openPersonCard(p.id, true); }
    }));
    emptyDialog.showModal();
  }
  document.getElementById("empty-close").addEventListener("click", () => emptyDialog.close());
  emptyDialog.addEventListener("click", (e) => { if (e.target === emptyDialog) emptyDialog.close(); });

  // =========================================================================
  // GLOBAL SEARCH MODAL
  // =========================================================================
  const searchDialog = document.getElementById("search-dialog");
  const searchInput = document.getElementById("global-search-input");
  const searchResults = document.getElementById("search-results");

  function renderSearch(q) {
    searchResults.innerHTML = "";
    const nq = norm(q.trim());
    const matches = DATA.people.filter((p) => {
      if (!nq) return p.role === "direct" && p.gen <= 6;
      const hay = norm([p.name, p.id, p.fsId, p.placesSummary, p.occupation, p.summary, ...(p.anecdotes || []), ...(p.notes || [])].join(" "));
      return hay.includes(nq);
    }).slice(0, 24);

    if (!matches.length) {
      searchResults.appendChild(el("p", { style: "padding:12px;color:var(--text-muted);font-size:0.86rem;", text: "Sin coincidencias. Prueba con otro apellido, pueblo u oficio." }));
      return;
    }
    matches.forEach((p) => {
      searchResults.appendChild(el("button", {
        type: "button",
        class: "search-row",
        onclick: () => {
          searchDialog.close();
          switchView("tree");
          openPersonCard(p.id, true);
        }
      }, [
        el("div", {}, [
          el("strong", { text: p.name }),
          el("small", { text: `Gen ${p.gen}${p.role === "collateral" ? " · Ext." : ""} · ${p.lifespan}${p.placesSummary ? " · " + p.placesSummary : ""}` })
        ]),
        el("span", { class: `grade-pill grade-${p.grade}`, text: GRADE_LABELS[p.grade] || p.grade })
      ]));
    });
  }

  document.getElementById("btn-search").addEventListener("click", () => {
    searchInput.value = "";
    renderSearch("");
    searchDialog.showModal();
    searchInput.focus();
  });
  searchInput.addEventListener("input", () => renderSearch(searchInput.value));
  document.getElementById("search-close").addEventListener("click", () => searchDialog.close());
  searchDialog.addEventListener("click", (e) => { if (e.target === searchDialog) searchDialog.close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !searchDialog.open && !lbDialog.open) {
      e.preventDefault();
      document.getElementById("btn-search").click();
    }
  });

  // =========================================================================
  // NAVIGATION & BRANCH FILTERING
  // =========================================================================
  function switchView(view) {
    state.view = view;
    document.querySelectorAll(".dock-btn").forEach((b) => {
      const active = b.dataset.view === view;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".stage-view").forEach((s) => {
      const show = s.id === `view-${view}`;
      s.classList.toggle("active", show);
      s.hidden = !show;
    });
    document.getElementById("tree-controls").hidden = view !== "tree";
    document.getElementById("legend-pill").hidden = view !== "tree";
    extTray.hidden = !state.showExtended || view !== "tree";
    if (view !== "tree") personCard.hidden = true;
    if (view === "tree") fitFan();
  }

  document.querySelectorAll(".dock-btn").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.view));
  });
  document.getElementById("brand-home").addEventListener("click", () => {
    switchView("tree");
    fitFan();
  });

  document.querySelectorAll(".legend-item[data-branch]").forEach((b) => {
    b.addEventListener("click", () => {
      state.branch = b.dataset.branch;
      document.querySelectorAll(".legend-item[data-branch]").forEach((x) => x.classList.toggle("active", x === b));
      renderActiveTree();
      if (state.showExtended) renderExtendedTray();
    });
  });

  window.addEventListener("resize", () => {
    if (state.view === "tree") {
      if (state.treeLayout === "classic") drawClassicLinks(); else fitFan();
    }
  });

  // Init
  buildAhnentafel();
  renderFanChart();
  fitFan();
  renderArtifacts();
  renderTimeline();
  renderMigrationMap(2020);
  renderTowns();
  renderChapters();
  renderMysteries();
})();
