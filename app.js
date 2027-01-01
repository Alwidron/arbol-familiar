(() => {
  "use strict";

  const DATA = window.FAMILY_DATA;
  const byId = new Map(DATA.people.map((p) => [p.id, p]));

  const GRADE_LABELS = {
    proven: "Probado",
    probable: "Probable",
    lead: "Pista",
    gap: "Hueco",
    living: "Vivo/a"
  };

  const state = {
    view: "tree",
    branch: "all",
    status: "all",
    showExtended: false,
    query: "",
    zoom: 1,
    selectedId: null,
    history: []
  };

  // Safe DOM element builder
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : String(v));
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function norm(s) {
    return (s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function fsUrl(id) {
    const realId = /^[A-Z0-9]{4}-[A-Z0-9]{3}$/.test(id) ? id : null;
    return realId ? `https://www.familysearch.org/fr/tree/person/details/${realId}` : null;
  }

  function personMatches(p) {
    if (!p) return false;
    if (state.branch !== "all" && p.branch !== state.branch && p.branch !== "root") return false;
    if (state.status === "alerts" && !p.hasAlert) return false;
    if (state.status === "gaps" && p.grade !== "gap") return false;
    if (state.status === "sources" && !(p.sources && p.sources.length > 0)) return false;

    if (state.query.trim()) {
      const q = norm(state.query.trim());
      const hay = norm([
        p.name, p.id, p.fsId, p.lifespan, p.birth, p.death, p.occupation,
        p.residence, p.placesSummary, p.summary, p.alertSummary,
        ...(p.anecdotes || []),
        ...(p.notes || [])
      ].filter(Boolean).join(" "));
      return hay.includes(q);
    }
    return true;
  }

  function isFiltering() {
    return state.branch !== "all" || state.status !== "all" || state.query.trim().length > 0;
  }

  // Theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("fh-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = current ? current === "dark" : prefersDark;
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("fh-theme", next);
  });

  // Render header stats
  function renderStats() {
    const strip = document.getElementById("stats-strip");
    strip.innerHTML = "";
    for (const s of DATA.stats) {
      strip.appendChild(el("div", { class: "stat-card" }, [
        el("strong", { text: s.value }),
        el("span", { text: s.label })
      ]));
    }
  }

  // Build visible tree columns (direct ancestry by default; adds siblings/collaterals when showExtended is active)
  function buildTreeColumns() {
    const cols = [];
    const rootPerson = DATA.people.find((p) => p.gen === 1 && p.role === "direct") || DATA.people[0];
    for (let g = 1; g <= 9; g++) {
      const items = [];
      if (g === 1) {
        if (rootPerson) items.push({ type: "person", p: rootPerson });
      } else {
        const prev = cols[g - 2];
        for (const slot of prev) {
          if (slot.type !== "person") continue;
          const child = slot.p;
          if (child.father && byId.has(child.father)) {
            items.push({ type: "person", p: byId.get(child.father), childId: child.id });
          } else if (g <= 4) {
            items.push({ type: "gap", label: "Padre desconocido", branch: child.branch, childId: child.id, forPerson: child });
          }
          if (child.mother && byId.has(child.mother)) {
            items.push({ type: "person", p: byId.get(child.mother), childId: child.id });
          } else if (g <= 4) {
            items.push({ type: "gap", label: "Madre desconocida", branch: child.branch, childId: child.id, forPerson: child });
          }
        }
      }
      if (state.showExtended) {
        const collaterals = DATA.people.filter((p) => p.gen === g && p.role === "collateral");
        for (const c of collaterals) {
          items.push({ type: "collateral", p: c, parentId: c.father || c.mother || "" });
        }
      }
      cols.push(items);
    }
    return cols;
  }

  function renderTree() {
    const columnsEl = document.getElementById("tree-columns");
    columnsEl.innerHTML = "";
    const cols = buildTreeColumns();
    const filtering = isFiltering();

    cols.forEach((items, idx) => {
      const gen = idx + 1;
      const body = el("div", { class: "tree-col-body" });

      items.forEach((slot) => {
        if (slot.type === "person" || slot.type === "collateral") {
          const p = slot.p;
          if (!p) return;
          const isCol = slot.type === "collateral";
          const matches = personMatches(p);
          const btn = el("button", {
            type: "button",
            class: `person-node branch-${p.branch}${isCol ? " collateral-node" : ""}${filtering && !matches ? " dimmed" : ""}${state.selectedId === p.id ? " selected" : ""}`,
            "data-id": p.id,
            "data-child": slot.childId || "",
            "data-parent": slot.parentId || "",
            "aria-label": `${p.name}, ${p.lifespan}, ${isCol ? "Familiar colateral, " : ""}${GRADE_LABELS[p.grade] || ""}`,
            onclick: () => openDossier(p.id, true)
          }, [
            el("div", { class: "node-top" }, [
              el("span", { class: "node-name", text: p.name }),
              isCol ? el("span", { class: "col-badge", text: "Ext." }) : null,
              p.hasAlert ? el("span", { class: "node-alert-dot", title: "Alerta de auditoría", "aria-label": "Con alerta" }) : null
            ]),
            el("div", { class: "node-dates", text: p.lifespan }),
            p.placesSummary ? el("div", { class: "node-place", text: p.placesSummary }) : null,
            el("div", { class: "node-meta" }, [
              el("span", { class: "node-id", text: p.fsId || p.id }),
              el("span", { class: `grade-pill grade-${p.grade}`, text: GRADE_LABELS[p.grade] || p.grade })
            ])
          ]);
          body.appendChild(btn);
        } else {
          const gapCard = el("button", {
            type: "button",
            class: `person-node placeholder branch-${slot.branch}${filtering ? " dimmed" : ""}`,
            "data-child": slot.childId || "",
            title: `Abrir ficha de ${slot.forPerson.name}`,
            onclick: () => openDossier(slot.forPerson.id, true)
          }, [
            el("div", { class: "node-name", text: slot.label }),
            el("div", { class: "node-dates", text: `De ${slot.forPerson.name.split(" ")[0]}` }),
            el("div", { class: "node-meta" }, [
              el("span", { class: "node-id", text: "Pendiente" }),
              el("span", { class: "grade-pill grade-gap", text: "Hueco" })
            ])
          ]);
          body.appendChild(gapCard);
        }
      });

      columnsEl.appendChild(el("div", { class: "tree-col" }, [
        el("div", { class: "tree-col-header", text: DATA.generationLabels[gen] }),
        body
      ]));
    });

    applyZoom();
    requestAnimationFrame(drawLinks);
  }

  function drawLinks() {
    const svg = document.getElementById("tree-links");
    const canvas = document.getElementById("tree-canvas");
    const columnsEl = document.getElementById("tree-columns");
    if (!svg || !canvas || !columnsEl) return;

    const w = columnsEl.scrollWidth;
    const h = columnsEl.scrollHeight;
    svg.setAttribute("width", String(w));
    svg.setAttribute("height", String(h));
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.innerHTML = "";

    const canvasRect = columnsEl.getBoundingClientRect();
    const scale = state.zoom || 1;
    const byNodeId = new Map();
    columnsEl.querySelectorAll(".person-node[data-id]").forEach((n) => byNodeId.set(n.dataset.id, n));

    const ns = "http://www.w3.org/2000/svg";
    columnsEl.querySelectorAll(".person-node[data-child]").forEach((parentNode) => {
      const childId = parentNode.dataset.child;
      if (!childId) return;
      const childNode = byNodeId.get(childId);
      if (!childNode) return;

      const cRect = childNode.getBoundingClientRect();
      const pRect = parentNode.getBoundingClientRect();

      const x1 = (cRect.right - canvasRect.left) / scale;
      const y1 = (cRect.top + cRect.height / 2 - canvasRect.top) / scale;
      const x2 = (pRect.left - canvasRect.left) / scale;
      const y2 = (pRect.top + pRect.height / 2 - canvasRect.top) / scale;
      const mx = (x1 + x2) / 2;

      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
      if (state.selectedId && (parentNode.dataset.id === state.selectedId || childId === state.selectedId)) {
        path.classList.add("highlighted");
      } else if (isFiltering() && (parentNode.classList.contains("dimmed") || childNode.classList.contains("dimmed"))) {
        path.classList.add("dimmed");
      }
      svg.appendChild(path);
    });

    // Dashed connectors for extended family (collaterals -> parent in next column)
    columnsEl.querySelectorAll(".person-node.collateral-node[data-parent]").forEach((colNode) => {
      const parentId = colNode.dataset.parent;
      if (!parentId) return;
      const parentNode = byNodeId.get(parentId);
      if (!parentNode) return;

      const cRect = colNode.getBoundingClientRect();
      const pRect = parentNode.getBoundingClientRect();
      const x1 = (cRect.right - canvasRect.left) / scale;
      const y1 = (cRect.top + cRect.height / 2 - canvasRect.top) / scale;
      const x2 = (pRect.left - canvasRect.left) / scale;
      const y2 = (pRect.top + pRect.height / 2 - canvasRect.top) / scale;
      const mx = (x1 + x2) / 2;

      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
      path.classList.add("collateral-link");
      if (state.selectedId && (colNode.dataset.id === state.selectedId || parentId === state.selectedId)) {
        path.classList.add("highlighted");
      } else if (isFiltering() && (colNode.classList.contains("dimmed") || parentNode.classList.contains("dimmed"))) {
        path.classList.add("dimmed");
      }
      svg.appendChild(path);
    });
  }

  function applyZoom() {
    const canvas = document.getElementById("tree-canvas");
    const sizer = document.getElementById("tree-sizer");
    const columns = document.getElementById("tree-columns");
    const label = document.getElementById("zoom-label");
    canvas.style.transform = `scale(${state.zoom})`;
    if (sizer && columns) {
      sizer.style.width = `${Math.ceil(columns.scrollWidth * state.zoom) + 8}px`;
      sizer.style.height = `${Math.ceil(columns.scrollHeight * state.zoom) + 8}px`;
    }
    label.textContent = `${Math.round(state.zoom * 100)}%`;
    requestAnimationFrame(drawLinks);
  }

  document.getElementById("zoom-in").addEventListener("click", () => {
    state.zoom = Math.min(1.4, +(state.zoom + 0.1).toFixed(2));
    applyZoom();
  });
  document.getElementById("zoom-out").addEventListener("click", () => {
    state.zoom = Math.max(0.45, +(state.zoom - 0.1).toFixed(2));
    applyZoom();
  });
  function fitTree() {
    const scroller = document.getElementById("tree-scroll");
    const columns = document.getElementById("tree-columns");
    if (scroller && columns && columns.scrollWidth > 0) {
      const pad = window.innerWidth <= 720 ? 24 : 40;
      const fit = Math.min(1, Math.max(0.45, (scroller.clientWidth - pad) / columns.scrollWidth));
      state.zoom = +fit.toFixed(2);
    } else {
      state.zoom = 1;
    }
    applyZoom();
  }
  document.getElementById("zoom-reset").addEventListener("click", fitTree);

  // Mobile floating zoom pill
  const mZoomIn = document.getElementById("m-zoom-in");
  const mZoomOut = document.getElementById("m-zoom-out");
  const mZoomReset = document.getElementById("m-zoom-reset");
  if (mZoomIn) mZoomIn.addEventListener("click", () => { state.zoom = Math.min(1.4, +(state.zoom + 0.12).toFixed(2)); applyZoom(); });
  if (mZoomOut) mZoomOut.addEventListener("click", () => { state.zoom = Math.max(0.45, +(state.zoom - 0.12).toFixed(2)); applyZoom(); });
  if (mZoomReset) mZoomReset.addEventListener("click", fitTree);

  // Mobile search/filter collapsible toggle
  const mobileToggle = document.getElementById("mobile-controls-toggle");
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("mobile-controls-open");
      mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) document.getElementById("search-input").focus();
    });
  }

  // Render Generations & Collaterals view
  function renderGenerations() {
    const container = document.getElementById("generations-container");
    container.innerHTML = "";
    let totalShown = 0;

    for (let g = 1; g <= 9; g++) {
      const list = DATA.people.filter((p) =>
        p.gen === g &&
        (state.showExtended || state.query.trim().length > 0 || p.role !== "collateral") &&
        personMatches(p)
      );
      if (!list.length) continue;
      totalShown += list.length;

      const grid = el("div", { class: "cards-grid" });
      for (const p of list) {
        grid.appendChild(el("button", {
          type: "button",
          class: `detail-card branch-${p.branch}`,
          onclick: () => openDossier(p.id, true)
        }, [
          el("div", { class: "detail-card-head" }, [
            el("h3", { text: p.name }),
            el("span", { class: `grade-pill grade-${p.grade}`, text: GRADE_LABELS[p.grade] || p.grade })
          ]),
          el("div", { class: "detail-card-dates", text: `${p.lifespan}${p.role === "collateral" ? " · Familiar colateral" : ""}` }),
          p.summary ? el("p", { class: "detail-card-summary", text: p.summary }) : null,
          el("div", { class: "detail-card-foot" }, [
            el("span", { text: p.placesSummary || "" }),
            el("span", { class: "node-id", text: p.fsId || p.id })
          ])
        ]));
      }

      container.appendChild(el("section", { class: "gen-section" }, [
        el("h2", { class: "gen-heading" }, [
          el("span", { text: DATA.generationLabels[g] }),
          el("small", { text: `${list.length} ${list.length === 1 ? "persona" : "personas"}` })
        ]),
        grid
      ]));
    }

    if (totalShown === 0) {
      container.appendChild(el("div", { class: "empty-state", text: "Ninguna persona coincide con los filtros actuales. Prueba a borrar la búsqueda o cambiar la rama." }));
    }
  }

  // Render Audit view
  function renderAudit() {
    const container = document.getElementById("audit-container");
    container.innerHTML = "";

    const flagsPanel = el("div", { class: "panel" }, [
      el("h2", { text: "Banderas rojas y auditoría" })
    ]);
    for (const f of DATA.redFlags) {
      const cls = f.status === "resolved" ? "grade-resolved" : f.status === "probable" ? "grade-probable" : f.status === "alert" ? "grade-alert" : "grade-lead";
      flagsPanel.appendChild(el("article", { class: "alert-item" }, [
        el("div", { class: "alert-item-head" }, [
          el("h3", { text: f.title }),
          el("span", { class: `grade-pill ${cls}`, text: f.statusLabel })
        ]),
        el("p", { text: f.detail })
      ]));
    }

    const driftPanel = el("div", { class: "panel" }, [
      el("h2", { text: "Trampas de apellido y errores de índice" }),
      el("div", { class: "table-wrap" }, [
        el("table", { class: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { text: "Apellido" }),
            el("th", { text: "Variantes vistas" }),
            el("th", { text: "Nota" })
          ])),
          el("tbody", {}, DATA.surnameDrifts.map((d) =>
            el("tr", {}, [
              el("td", { "data-label": "Apellido" }, el("strong", { text: d.canonical })),
              el("td", { "data-label": "Variantes vistas", text: d.seen }),
              el("td", { "data-label": "Nota", text: d.note })
            ])
          ))
        ])
      ])
    ]);

    const townsPanel = el("div", { class: "panel" }, [
      el("h2", { text: "Mapa de pueblos y migraciones" }),
      el("div", { class: "town-tags" }, DATA.towns.map((t) =>
        el("div", { class: "town-tag" }, [
          el("strong", { text: t.town }),
          el("span", { text: t.who })
        ])
      ))
    ]);

    container.appendChild(el("div", { class: "audit-grid" }, [flagsPanel, driftPanel]));
    container.appendChild(townsPanel);
  }

  // Render Requests view
  function renderRequests() {
    const container = document.getElementById("requests-container");
    container.innerHTML = "";

    const panel = el("div", { class: "panel" }, [
      el("h2", { text: "Seguimiento de solicitudes enviadas" }),
      el("div", { class: "table-wrap" }, [
        el("table", { class: "data-table" }, [
          el("thead", {}, el("tr", {}, [
            el("th", { text: "Destinatario" }),
            el("th", { text: "Canal" }),
            el("th", { text: "Fecha" }),
            el("th", { text: "Estado" }),
            el("th", { text: "Detalle" })
          ])),
          el("tbody", {}, DATA.requests.map((r) =>
            el("tr", {}, [
              el("td", { "data-label": "Destinatario" }, el("strong", { text: r.target })),
              el("td", { "data-label": "Canal", text: r.channel }),
              el("td", { "data-label": "Fecha", text: r.date }),
              el("td", { "data-label": "Estado" }, el("span", { class: "grade-pill grade-probable", text: r.status })),
              el("td", { "data-label": "Detalle", text: r.detail })
            ])
          ))
        ])
      ])
    ]);

    container.appendChild(panel);
  }

  // Dossier Side-Drawer Dialog
  const dialog = document.getElementById("dossier-dialog");
  const dossierBody = document.getElementById("dossier-body");
  const dossierGen = document.getElementById("dossier-gen");
  const dossierBack = document.getElementById("dossier-back");
  const dossierClose = document.getElementById("dossier-close");

  function openDossier(id, opts = true) {
    const p = byId.get(id);
    if (!p) return;

    const resetHistory = typeof opts === "boolean" ? opts : !!opts.resetHistory;
    const pushHistory = typeof opts === "boolean" ? !opts : opts.pushHistory !== false;

    if (resetHistory) state.history = [];
    else if (pushHistory && state.selectedId && state.selectedId !== id) state.history.push(state.selectedId);

    state.selectedId = id;
    dossierBack.hidden = state.history.length === 0;
    dossierGen.textContent = `${DATA.generationLabels[p.gen]}${p.role === "collateral" ? " · Colateral" : ""}`;

    dossierBody.innerHTML = "";
    dossierBody.scrollTop = 0;

    const displayFsId = p.fsId || p.id;
    const link = fsUrl(displayFsId);
    const subParts = [
      el("span", { class: `grade-pill grade-${p.grade}`, text: GRADE_LABELS[p.grade] || p.grade }),
      el("span", { text: p.lifespan }),
      link
        ? el("a", { class: "dossier-link", href: link, target: "_blank", rel: "noopener noreferrer", text: `FamilySearch: ${displayFsId} ↗` })
        : el("span", { class: "node-id", text: displayFsId })
    ];

    dossierBody.appendChild(el("div", { class: `dossier-header branch-${p.branch}` }, [
      el("h2", { id: "dossier-name", text: p.name }),
      el("div", { class: "dossier-sub" }, subParts)
    ]));

    if (p.alertSummary) {
      dossierBody.appendChild(el("div", { class: "dossier-alert-box" }, [
        el("strong", { text: "Alerta: " }),
        p.alertSummary
      ]));
    }

    if (p.gapReason) {
      dossierBody.appendChild(el("div", { class: "dossier-gap-box" }, [
        el("strong", { text: "Estado de prueba / qué falta: " }),
        p.gapReason
      ]));
    }

    // Facts grid
    const facts = [
      ["Nacimiento", p.birth],
      ["Matrimonio", p.marriage],
      ["Defunción", p.death],
      ["Oficio", p.occupation],
      ["Residencia / calles", p.residence],
      ["Alfabetización", p.literacy],
      ["Fuentes en FS", p.fsSourcesCount !== null && p.fsSourcesCount !== undefined ? String(p.fsSourcesCount) : null]
    ].filter(([, val]) => Boolean(val));

    if (facts.length) {
      const dl = el("dl", { class: "facts-grid" }, facts.map(([label, val]) =>
        el("div", { class: "fact-box" }, [el("dt", { text: label }), el("dd", { text: val })])
      ));
      dossierBody.appendChild(el("div", { class: "dossier-section" }, [
        el("h3", { text: "Datos vitales" }),
        dl
      ]));
    }

    // Relatives navigation (including auto-computed siblings / extended family with certainty grade)
    const rels = [];
    if (p.father && byId.has(p.father)) rels.push({ id: p.father, role: "Padre" });
    if (p.mother && byId.has(p.mother)) rels.push({ id: p.mother, role: "Madre" });
    (p.spouses || []).forEach((s) => byId.has(s) && rels.push({ id: s, role: "Cónyuge" }));
    (p.children || []).forEach((c) => byId.has(c) && rels.push({ id: c, role: "Hijo/a" }));

    // Auto-find siblings sharing father or mother
    const seenRel = new Set(rels.map((r) => r.id));
    if (p.father || p.mother) {
      DATA.people.forEach((other) => {
        if (other.id === p.id || seenRel.has(other.id)) return;
        const sameFather = p.father && other.father && p.father === other.father;
        const sameMother = p.mother && other.mother && p.mother === other.mother;
        if (sameFather || sameMother) {
          seenRel.add(other.id);
          rels.push({ id: other.id, role: "Hermano/a" });
        }
      });
    }

    if (rels.length) {
      dossierBody.appendChild(el("div", { class: "dossier-section" }, [
        el("h3", { text: "Familiares enlazados" }),
        el("div", { class: "rel-list" }, rels.map((r) => {
          const rel = byId.get(r.id);
          return el("button", {
            type: "button",
            class: "rel-btn",
            onclick: () => openDossier(rel.id, false)
          }, [
            el("span", { class: "rel-role", text: r.role + ":" }),
            el("span", { text: rel.name }),
            el("span", { class: `grade-pill grade-${rel.grade} rel-grade`, text: GRADE_LABELS[rel.grade] || rel.grade })
          ]);
        }))
      ]));
    }

    // Dedicated Anecdotes section
    if (p.anecdotes && p.anecdotes.length) {
      dossierBody.appendChild(el("div", { class: "dossier-section" }, [
        el("h3", { text: "Anécdotas y detalles de vida" }),
        el("div", { class: "anecdotes-list" }, p.anecdotes.map((a) =>
          el("blockquote", { class: "anecdote-card", text: a })
        ))
      ]));
    }

    // Timeline
    if (p.timeline && p.timeline.length) {
      dossierBody.appendChild(el("div", { class: "dossier-section" }, [
        el("h3", { text: "Cronología de vida" }),
        el("ol", { class: "timeline" }, p.timeline.map((ev) =>
          el("li", {}, [
            el("span", { class: "timeline-year", text: ev.year + " · " }),
            el("span", { text: ev.text }),
            ev.meta ? el("span", { class: "timeline-meta", text: ev.meta }) : null
          ])
        ))
      ]));
    }

    // Notes
    if (p.notes && p.notes.length) {
      dossierBody.appendChild(el("div", { class: "dossier-section" }, [
        el("h3", { text: "Notas de investigación" }),
        el("ul", { class: "notes-list" }, p.notes.map((n) => el("li", { text: n })))
      ]));
    }

    // Sources
    if (p.sources && p.sources.length) {
      dossierBody.appendChild(el("div", { class: "dossier-section" }, [
        el("h3", { text: `Fuentes y citas (${p.sources.length})` }),
        el("ul", { class: "source-list" }, p.sources.map((s) =>
          el("li", { class: "source-item" }, [
            s.url
              ? el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", text: `${s.title} ↗` })
              : el("strong", { text: s.title }),
            el("span", { class: "source-cite", text: s.cite })
          ])
        ))
      ]));
    }

    if (!dialog.open) dialog.showModal();
    renderTreeHighlight();
  }

  function renderTreeHighlight() {
    document.querySelectorAll(".person-node[data-id]").forEach((n) => {
      n.classList.toggle("selected", n.dataset.id === state.selectedId);
    });
    drawLinks();
  }

  dossierBack.addEventListener("click", () => {
    const prev = state.history.pop();
    if (prev) openDossier(prev, { resetHistory: false, pushHistory: false });
  });
  dossierClose.addEventListener("click", () => dialog.close());
  // Light dismiss when clicking backdrop
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    state.selectedId = null;
    renderTreeHighlight();
  });

  // View switching
  function switchView(view) {
    state.view = view;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.view === view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".view").forEach((sec) => {
      const show = sec.id === `view-${view}`;
      sec.classList.toggle("active", show);
      sec.hidden = !show;
    });
    const showFilters = view === "tree" || view === "generations";
    document.getElementById("filter-bar").hidden = !showFilters;
    document.getElementById("legend").hidden = !showFilters;
    document.getElementById("zoom-controls").hidden = view !== "tree";
    if (view === "tree") requestAnimationFrame(drawLinks);
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Filters & search
  function refreshDataViews() {
    renderTree();
    renderGenerations();
  }

  document.querySelectorAll("[data-branch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.branch = btn.dataset.branch;
      document.querySelectorAll("[data-branch]").forEach((b) => b.classList.toggle("active", b === btn));
      refreshDataViews();
    });
  });

  document.querySelectorAll("[data-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.status = btn.dataset.status;
      document.querySelectorAll("[data-status]").forEach((b) => b.classList.toggle("active", b === btn));
      refreshDataViews();
    });
  });

  // Extended family toggle (desktop filter bar + mobile FAB)
  function toggleExtendedFamily() {
    state.showExtended = !state.showExtended;
    const deskBtn = document.getElementById("toggle-extended");
    const mobBtn = document.getElementById("m-toggle-extended");
    if (deskBtn) {
      deskBtn.classList.toggle("active", state.showExtended);
      deskBtn.setAttribute("aria-pressed", state.showExtended ? "true" : "false");
      deskBtn.textContent = state.showExtended ? "✓ Familia extendida" : "+ Familia extendida";
    }
    if (mobBtn) {
      mobBtn.classList.toggle("active", state.showExtended);
      mobBtn.setAttribute("aria-pressed", state.showExtended ? "true" : "false");
      mobBtn.textContent = state.showExtended ? "✓ Ext." : "+ Ext.";
    }
    refreshDataViews();
  }
  const deskExtBtn = document.getElementById("toggle-extended");
  const mobExtBtn = document.getElementById("m-toggle-extended");
  if (deskExtBtn) deskExtBtn.addEventListener("click", toggleExtendedFamily);
  if (mobExtBtn) mobExtBtn.addEventListener("click", toggleExtendedFamily);

  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    if (state.view === "audit" || state.view === "requests") switchView("generations");
    refreshDataViews();
  });

  // Keyboard shortcut "/" focuses search
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !dialog.open && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (state.view === "tree") drawLinks();
  });

  // Init
  document.getElementById("last-updated").textContent = `Actualizado: ${DATA.lastUpdated}`;
  renderStats();
  renderTree();
  renderGenerations();
  renderAudit();
  renderRequests();
})();
