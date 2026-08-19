(() => {
  "use strict";

  const STORAGE_KEY = "classicforge-doc-v1";
  const CATS = ["Layout", "Chrome", "eMule", "HexChat", "Controls"];

  const PALETTE = [
    { type: "hbox", cat: "Layout", label: "Horizontal box" },
    { type: "vbox", cat: "Layout", label: "Vertical box" },
    { type: "panel", cat: "Layout", label: "Panel" },
    { type: "splitter", cat: "Layout", label: "Splitter" },
    { type: "tabs", cat: "Layout", label: "Tabs" },
    { type: "groupbox", cat: "Layout", label: "Group box" },
    { type: "menubar", cat: "Chrome", label: "Menu bar" },
    { type: "toolbar", cat: "Chrome", label: "Toolbar" },
    { type: "statusbar", cat: "Chrome", label: "Status bar" },
    { type: "catbar", cat: "eMule", label: "Category bar" },
    { type: "listview", cat: "eMule", label: "List view" },
    { type: "transferlist", cat: "eMule", label: "Transfer list" },
    { type: "serverlist", cat: "eMule", label: "Server list" },
    { type: "searchpanel", cat: "eMule", label: "Search panel" },
    { type: "treeview", cat: "HexChat", label: "Channel tree" },
    { type: "chatlog", cat: "HexChat", label: "Chat log" },
    { type: "nicklist", cat: "HexChat", label: "Nick list" },
    { type: "topicbar", cat: "HexChat", label: "Topic bar" },
    { type: "ircinput", cat: "HexChat", label: "IRC input" },
    { type: "button", cat: "Controls", label: "Button" },
    { type: "edit", cat: "Controls", label: "Text box" },
    { type: "label", cat: "Controls", label: "Label" },
    { type: "checkbox", cat: "Controls", label: "Check box" },
    { type: "combo", cat: "Controls", label: "Combo box" },
    { type: "progress", cat: "Controls", label: "Progress bar" },
  ];

  const CONTAINERS = new Set(["hbox", "vbox", "panel", "splitter", "tabs", "tabpage", "groupbox"]);

  let uid = 1;
  const nextId = () => "n" + uid++;

  function bumpIds(n) {
    const m = String(n.id || "").match(/^n(\d+)$/);
    if (m) uid = Math.max(uid, Number(m[1]) + 1);
    (n.children || []).forEach(bumpIds);
  }

  function node(type, props = {}, children = []) {
    return { id: nextId(), type, props: { name: type, flex: CONTAINERS.has(type) ? 1 : 0, ...props }, children };
  }

  function defaults(type) {
    const map = {
      menubar: { items: "File, View, Tools, Help", flex: 0 },
      toolbar: { buttons: 8, flex: 0 },
      statusbar: { panes: "Connected|↑ 12.4 KB/s|↓ 86.1 KB/s|Ready", flex: 0 },
      hbox: { flex: 1 },
      vbox: { flex: 1 },
      panel: { flex: 1 },
      splitter: { flex: 1, orient: "horizontal", ratio: 0.28 },
      tabs: { flex: 1, active: 0 },
      tabpage: { title: "Tab", flex: 1 },
      groupbox: { title: "Group", flex: 1 },
      catbar: { items: "Servers, Transfers, Search, Shared, Messages, IRC, Stats", active: 1, flex: 0, width: 92 },
      listview: {
        flex: 1,
        columns: "Name, Size, Status, Sources",
        rows: "ubuntu-24.04.iso|4.7 GB|Downloading|42\nHexChat-2.16.exe|12 MB|Complete|8\nWinamp5.full.zip|9.1 MB|Queued|3",
      },
      transferlist: {
        flex: 1,
        columns: "File Name, Size, Transferred, Speed, Progress, Sources",
        rows: "debian-live.iso|3.2 GB|1.1 GB|210 KB/s|34%|18\nqt-designer.msi|48 MB|48 MB|0|100%|2\nclassic-skins.rar|22 MB|4 MB|44 KB/s|18%|7",
      },
      serverlist: {
        flex: 1,
        columns: "Server Name, IP, Users, Files, Ping",
        rows: "Nostrum|212.63.x.x|4200|12M|42\neMule Security|91.200.x.x|1800|4M|61\nRazorman|80.23.x.x|900|1.2M|88",
      },
      searchpanel: { flex: 0, query: "winamp skins" },
      treeview: {
        flex: 1,
        width: 180,
        items: "Libera.Chat\n  #classicforge\n  #hexchat\n  #emule\nOFTC\n  #debian",
      },
      chatlog: {
        flex: 1,
        lines: "<12:01> * mira joined #classicforge\n<12:01> <hex> drag a nick list onto the right pane\n<12:02> <mira> splitter ratio feels right\n<12:03> <mod> topic set to: classic Win32 mockups\n<12:04> <hex> export HTML when you like the chrome",
      },
      nicklist: { flex: 0, width: 140, nicks: "@mod\n+hex\nmira\nalice\nbob\nvoid" },
      topicbar: { flex: 0, topic: "ClassicForge | drag widgets like it's 2004" },
      ircinput: { flex: 0, nick: "you" },
      button: { text: "OK", flex: 0 },
      edit: { text: "", placeholder: "", flex: 0 },
      label: { text: "Label", flex: 0 },
      checkbox: { text: "Enable", checked: true, flex: 0 },
      combo: { items: "Option A, Option B, Option C", flex: 0 },
      progress: { value: 45, flex: 1 },
    };
    return { name: type, ...(map[type] || { flex: 0 }) };
  }

  function emptyDoc() {
    uid = 1;
    return {
      version: 1,
      theme: "emule",
      title: "Untitled",
      root: node("vbox", { name: "root", flex: 1 }, [
        node("menubar", defaults("menubar")),
        node("panel", { name: "body", flex: 1 }),
        node("statusbar", defaults("statusbar")),
      ]),
    };
  }

  function emuleDoc() {
    uid = 1;
    const servers = node("tabpage", { title: "Servers", flex: 1 }, [node("serverlist", defaults("serverlist"))]);
    const transfers = node("tabpage", { title: "Transfers", flex: 1 }, [node("transferlist", defaults("transferlist"))]);
    const search = node("tabpage", { title: "Search", flex: 1 }, [
      node("searchpanel", defaults("searchpanel")),
      node("listview", defaults("listview")),
    ]);
    const shared = node("tabpage", { title: "Shared Files", flex: 1 }, [
      node("listview", {
        columns: "File, Size, Type, Priority",
        rows: "music/album.bin|92 MB|Archive|Normal\ndocs/rfc1459.txt|48 KB|Text|High\nsetup/classicforge.exe|80 MB|App|Normal",
      }),
    ]);
    const irc = node("tabpage", { title: "IRC", flex: 1 }, [
      node("splitter", { orient: "horizontal", ratio: 0.72, flex: 1 }, [
        node("chatlog", defaults("chatlog")),
        node("nicklist", defaults("nicklist")),
      ]),
    ]);
    const stats = node("tabpage", { title: "Statistics", flex: 1 }, [
      node("groupbox", { title: "Transfer", flex: 1 }, [
        node("label", { text: "Session downloaded: 1.42 GB" }),
        node("progress", { value: 62 }),
        node("label", { text: "Session uploaded: 310 MB" }),
        node("progress", { value: 28 }),
      ]),
    ]);
    const tabs = node("tabs", { active: 1, flex: 1 }, [servers, transfers, search, shared, irc, stats]);
    return {
      version: 1,
      theme: "emule",
      title: "eMule 0.50a",
      root: node("vbox", { name: "root", flex: 1 }, [
        node("menubar", { items: "File, View, Tools, Connection, Help" }),
        node("toolbar", { buttons: 10 }),
        node("hbox", { flex: 1 }, [
          node("catbar", defaults("catbar")),
          node("vbox", { flex: 1 }, [
            tabs,
            node("chatlog", {
              flex: 0,
              height: 90,
              lines: "Connected to Nostrum\nDownloading debian-live.iso\nServer list refreshed",
            }),
          ]),
        ]),
        node("statusbar", { panes: "High ID|↑ 18.2 KB/s|↓ 142 KB/s|3 downloads" }),
      ]),
    };
  }

  function hexchatDoc() {
    uid = 1;
    return {
      version: 1,
      theme: "hexchat",
      title: "HexChat — #classicforge",
      root: node("vbox", { name: "root", flex: 1 }, [
        node("menubar", { items: "File, View, Server, Settings, Window, Help" }),
        node("toolbar", { buttons: 6 }),
        node("topicbar", defaults("topicbar")),
        node("splitter", { orient: "horizontal", ratio: 0.2, flex: 1 }, [
          node("treeview", defaults("treeview")),
          node("splitter", { orient: "horizontal", ratio: 0.78, flex: 1 }, [
            node("chatlog", defaults("chatlog")),
            node("nicklist", defaults("nicklist")),
          ]),
        ]),
        node("ircinput", defaults("ircinput")),
        node("statusbar", { panes: "Lag: 42ms|#classicforge|utf-8|16 users" }),
      ]),
    };
  }

  const state = {
    doc: emptyDoc(),
    selected: null,
    past: [],
    future: [],
    preview: false,
    dragType: null,
  };

  const $ = (id) => document.getElementById(id);

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function findNode(id, n = state.doc.root) {
    if (n.id === id) return n;
    for (const c of n.children || []) {
      const f = findNode(id, c);
      if (f) return f;
    }
    return null;
  }

  function findParent(id, n = state.doc.root, p = null) {
    if (n.id === id) return p;
    for (const c of n.children || []) {
      const found = findParent(id, c, n);
      if (found !== undefined) return found;
    }
    return undefined;
  }

  function walk(n, fn, depth = 0) {
    fn(n, depth);
    (n.children || []).forEach((c) => walk(c, fn, depth + 1));
  }

  function pushHistory() {
    state.past.push(clone(state.doc));
    if (state.past.length > 60) state.past.shift();
    state.future = [];
  }

  function status(msg) {
    $("status-msg").textContent = msg;
  }

  function parseList(s) {
    return String(s || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);
  }

  function parseRows(s) {
    return String(s || "")
      .split("\n")
      .map((line) => line.split("|").map((c) => c.trim()))
      .filter((r) => r.some(Boolean));
  }

  function applySize(el, props) {
    if (props.flex) el.style.flex = String(props.flex);
    else el.style.flex = "0 0 auto";
    if (props.width) el.style.width = Number(props.width) ? props.width + "px" : props.width;
    if (props.height) el.style.height = Number(props.height) ? props.height + "px" : props.height;
  }

  function renderList(n, extraClass) {
    const cols = parseList(n.props.columns);
    const rows = parseRows(n.props.rows);
    const grid = `grid-template-columns: repeat(${Math.max(cols.length, 1)}, minmax(0, 1fr))`;
    const head = cols.map((c) => `<span>${esc(c)}</span>`).join("");
    const body = rows
      .map(
        (r, i) =>
          `<div class="lv-row${i === 0 ? " active" : ""}" style="${grid}">${r
            .map((c) => `<span>${esc(c)}</span>`)
            .join("")}</div>`
      )
      .join("");
    return `<div class="${extraClass} listview" data-id="${n.id}">
      <div class="lv-head" style="${grid}">${head}</div>
      <div class="lv-body">${body}</div>
    </div>`;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function innerHtml(n) {
    const p = n.props;
    switch (n.type) {
      case "menubar":
        return parseList(p.items).map((i) => `<span>${esc(i)}</span>`).join("");
      case "toolbar":
        return Array.from({ length: Number(p.buttons) || 6 }, () => `<span class="tb-btn"></span>`).join("");
      case "statusbar":
        return String(p.panes || "")
          .split("|")
          .map((x) => `<div class="sb-pane">${esc(x)}</div>`)
          .join("");
      case "catbar":
        return parseList(p.items)
          .map((i, idx) => `<div class="cat${idx === Number(p.active) ? " on" : ""}">${esc(i)}</div>`)
          .join("");
      case "listview":
      case "transferlist":
      case "serverlist":
        return "";
      case "searchpanel":
        return `<div class="row"><label>Search:</label><input value="${esc(p.query || "")}" readonly /><button class="win-btn" type="button">Start</button></div>
          <div class="row"><label>Type</label><select class="combo"><option>Any</option><option>Audio</option><option>Archive</option></select>
          <label class="checkbox"><input type="checkbox" checked disabled /> Related search</label></div>`;
      case "treeview":
        return String(p.items || "")
          .split("\n")
          .map((line) => {
            const root = !/^\s/.test(line);
            return `<div class="tree-item${root ? " root" : ""}">${esc(line.trim())}</div>`;
          })
          .join("");
      case "chatlog":
        return String(p.lines || "")
          .split("\n")
          .map((line) =>
            esc(line)
              .replace(/^(&lt;[\d:]+&gt;)/, '<span class="ts">$1</span>')
              .replace(/(&lt;[^&]+&gt;)/, '<span class="nick">$1</span>')
              .replace(/\* \w+/g, '<span class="act">$&</span>')
          )
          .join("<br />");
      case "nicklist":
        return String(p.nicks || "")
          .split("\n")
          .map((nck) => `<div>${esc(nck)}</div>`)
          .join("");
      case "topicbar":
        return `<span>Topic:</span><div class="topic">${esc(p.topic || "")}</div>`;
      case "ircinput":
        return `<span class="nick win3d-out">${esc(p.nick || "you")}</span><input value="" placeholder="Type a message…" readonly />`;
      case "button":
        return `<button class="win-btn" type="button">${esc(p.text || "OK")}</button>`;
      case "edit":
        return `<input class="edit" value="${esc(p.text || "")}" placeholder="${esc(p.placeholder || "")}" readonly />`;
      case "label":
        return `<span class="label">${esc(p.text || "")}</span>`;
      case "checkbox":
        return `<label class="checkbox"><input type="checkbox" ${p.checked ? "checked" : ""} disabled /> ${esc(p.text || "")}</label>`;
      case "combo":
        return `<select class="combo">${parseList(p.items)
          .map((i) => `<option>${esc(i)}</option>`)
          .join("")}</select>`;
      case "progress":
        return `<i style="width:${Number(p.value) || 0}%"></i>`;
      case "groupbox":
        return `<legend>${esc(p.title || "Group")}</legend>`;
      default:
        return "";
    }
  }

  function renderNode(n) {
    const el = document.createElement("div");
    el.className = `cf-node ${n.type}`;
    el.dataset.id = n.id;
    if (n.type === "splitter" && n.props.orient === "vertical") el.classList.add("vertical");
    if (n.id === state.selected) el.classList.add("selected");
    applySize(el, n.props);

    if (n.type === "listview" || n.type === "transferlist" || n.type === "serverlist") {
      const wrap = document.createElement("div");
      wrap.innerHTML = renderList(n, n.type);
      const inner = wrap.firstElementChild;
      inner.classList.add("cf-node");
      inner.dataset.id = n.id;
      if (n.id === state.selected) inner.classList.add("selected");
      applySize(inner, n.props);
      return inner;
    }

    if (n.type === "tabs") {
      const strip = document.createElement("div");
      strip.className = "tab-strip";
      (n.children || []).forEach((page, i) => {
        const t = document.createElement("div");
        t.className = "tab" + (i === Number(n.props.active || 0) ? " active" : "");
        t.textContent = page.props.title || "Tab";
        t.dataset.tabIndex = String(i);
        t.addEventListener("click", (ev) => {
          ev.stopPropagation();
          pushHistory();
          n.props.active = i;
          state.selected = page.id;
          render();
        });
        strip.appendChild(t);
      });
      const body = document.createElement("div");
      body.className = "tab-body";
      const active = n.children[Number(n.props.active) || 0];
      if (active) body.appendChild(renderNode(active));
      else body.appendChild(dropHint());
      el.append(strip, body);
      return el;
    }

    if (n.type === "splitter") {
      const kids = n.children || [];
      const ratio = Math.min(0.85, Math.max(0.12, Number(n.props.ratio) || 0.3));
      const a = kids[0] ? renderNode(kids[0]) : dropHint();
      const b = kids[1] ? renderNode(kids[1]) : dropHint();
      const sash = document.createElement("div");
      sash.className = "sash";
      const vertical = n.props.orient === "vertical";
      if (kids[0]) a.style.flex = `0 0 ${ratio * 100}%`;
      if (kids[1]) b.style.flex = "1";
      el.append(a, sash, b);
      sash.addEventListener("mousedown", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const rect = el.getBoundingClientRect();
        const move = (e) => {
          const t = vertical ? (e.clientY - rect.top) / rect.height : (e.clientX - rect.left) / rect.width;
          n.props.ratio = Math.min(0.85, Math.max(0.12, t));
          render();
        };
        const up = () => {
          window.removeEventListener("mousemove", move);
          window.removeEventListener("mouseup", up);
        };
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", up);
      });
      return el;
    }

    const html = innerHtml(n);
    if (html) el.insertAdjacentHTML("afterbegin", html);

    if (CONTAINERS.has(n.type) && n.type !== "tabs" && n.type !== "splitter") {
      const kids = n.children || [];
      if (!kids.length) el.appendChild(dropHint());
      kids.forEach((c) => el.appendChild(renderNode(c)));
    }

    if (n.type === "button" || n.type === "edit" || n.type === "label" || n.type === "checkbox" || n.type === "combo" || n.type === "progress") {
      el.classList.add("ctrl-row");
    }

    return el;
  }

  function dropHint() {
    const d = document.createElement("div");
    d.className = "drop-hint";
    d.textContent = "Drop a widget here";
    return d;
  }

  function bindCanvas(rootEl) {
    rootEl.addEventListener("click", (ev) => {
      const t = ev.target.closest("[data-id]");
      if (!t) return;
      state.selected = t.dataset.id;
      render();
    });

    rootEl.addEventListener("dragover", (ev) => {
      ev.preventDefault();
      rootEl.querySelectorAll(".drop-ok").forEach((x) => x.classList.remove("drop-ok"));
      const t = ev.target.closest("[data-id]");
      if (t) t.classList.add("drop-ok");
    });

    rootEl.addEventListener("drop", (ev) => {
      ev.preventDefault();
      rootEl.querySelectorAll(".drop-ok").forEach((x) => x.classList.remove("drop-ok"));
      const type = ev.dataTransfer.getData("text/widget") || state.dragType;
      const t = ev.target.closest("[data-id]");
      if (!type) return;
      addWidget(type, t ? t.dataset.id : state.doc.root.id);
    });
  }

  function addWidget(type, targetId) {
    const target = findNode(targetId);
    if (!target) return;
    pushHistory();
    const child = node(type, defaults(type));
    if (type === "tabs" && !child.children.length) {
      child.children = [
        node("tabpage", { title: "Page 1", flex: 1 }),
        node("tabpage", { title: "Page 2", flex: 1 }),
      ];
    }
    if (type === "splitter" && !child.children.length) {
      child.children = [node("panel", { flex: 1 }), node("panel", { flex: 1 })];
    }

    let host = target;
    if (!CONTAINERS.has(host.type)) {
      host = findParent(host.id) || state.doc.root;
    }
    if (host.type === "tabs") {
      const page = node("tabpage", { title: child.props.name || type, flex: 1 }, [child]);
      host.children.push(page);
      host.props.active = host.children.length - 1;
      state.selected = child.id;
    } else if (host.type === "splitter") {
      if (host.children.length < 2) host.children.push(child);
      else host.children[1].children ? host.children[1].children.push(child) : (host.children[1] = child);
      state.selected = child.id;
    } else {
      host.children = host.children || [];
      host.children.push(child);
      state.selected = child.id;
    }
    status("Added " + type);
    persist();
    render();
  }

  function renderOutline() {
    const box = $("outline");
    box.innerHTML = "";
    walk(state.doc.root, (n, depth) => {
      const d = document.createElement("div");
      d.className = "ol-item" + (n.id === state.selected ? " on" : "");
      d.style.paddingLeft = 6 + depth * 12 + "px";
      d.textContent = (n.props.name || n.type) + " · " + n.type;
      d.addEventListener("click", () => {
        state.selected = n.id;
        render();
      });
      box.appendChild(d);
    });
  }

  function fieldsFor(n) {
    const common = [
      ["name", "Name", "text"],
      ["flex", "Flex (0 = hug, 1 = fill)", "number"],
      ["width", "Width px", "number"],
      ["height", "Height px", "number"],
    ];
    const extra = {
      menubar: [["items", "Menus (comma)", "text"]],
      toolbar: [["buttons", "Button count", "number"]],
      statusbar: [["panes", "Panes (pipe-separated)", "text"]],
      splitter: [
        ["orient", "Orientation (horizontal|vertical)", "text"],
        ["ratio", "Split ratio 0-1", "number"],
      ],
      groupbox: [["title", "Title", "text"]],
      tabpage: [["title", "Title", "text"]],
      catbar: [
        ["items", "Categories (comma)", "text"],
        ["active", "Active index", "number"],
      ],
      listview: [
        ["columns", "Columns (comma)", "text"],
        ["rows", "Rows (pipe cols, newline rows)", "textarea"],
      ],
      transferlist: [
        ["columns", "Columns (comma)", "text"],
        ["rows", "Rows", "textarea"],
      ],
      serverlist: [
        ["columns", "Columns (comma)", "text"],
        ["rows", "Rows", "textarea"],
      ],
      searchpanel: [["query", "Query", "text"]],
      treeview: [["items", "Tree lines", "textarea"]],
      chatlog: [["lines", "Log lines", "textarea"]],
      nicklist: [["nicks", "Nicks", "textarea"]],
      topicbar: [["topic", "Topic", "text"]],
      ircinput: [["nick", "Nick", "text"]],
      button: [["text", "Caption", "text"]],
      edit: [
        ["text", "Value", "text"],
        ["placeholder", "Placeholder", "text"],
      ],
      label: [["text", "Text", "text"]],
      checkbox: [
        ["text", "Caption", "text"],
        ["checked", "Checked (true/false)", "text"],
      ],
      combo: [["items", "Items (comma)", "text"]],
      progress: [["value", "Value %", "number"]],
    };
    return common.concat(extra[n.type] || []);
  }

  function renderProps() {
    const form = $("props-form");
    const empty = $("props-empty");
    const n = state.selected ? findNode(state.selected) : null;
    $("status-sel").textContent = n ? n.type + " [" + n.id + "]" : "";
    if (!n) {
      form.hidden = true;
      empty.hidden = false;
      form.innerHTML = "";
      return;
    }
    empty.hidden = true;
    form.hidden = false;
    form.innerHTML = "";
    fieldsFor(n).forEach(([key, label, kind]) => {
      const lab = document.createElement("label");
      lab.textContent = label;
      const input = document.createElement(kind === "textarea" ? "textarea" : "input");
      if (kind !== "textarea") input.type = kind === "number" ? "number" : "text";
      if (kind === "number") input.step = "any";
      input.value = n.props[key] == null ? "" : n.props[key];
      input.addEventListener("change", () => {
        pushHistory();
        let v = input.value;
        if (kind === "number") v = v === "" ? "" : Number(v);
        if (key === "checked") v = String(v).toLowerCase() === "true";
        n.props[key] = v;
        if (n === state.doc.root && key === "name") {
          /* keep */
        }
        persist();
        render();
      });
      form.append(lab, input);
    });
  }

  function applyTheme() {
    const frame = $("win-frame");
    frame.className = "theme-" + state.doc.theme;
    $("theme-select").value = state.doc.theme;
    $("sys-title-text").textContent = state.doc.title || "Untitled";
    const titleInput = $("title-input");
    if (titleInput && document.activeElement !== titleInput) titleInput.value = state.doc.title || "Untitled";
    document.title = (state.doc.title || "ClassicForge") + " — ClassicForge";
  }

  function render() {
    applyTheme();
    const canvas = $("canvas");
    canvas.innerHTML = "";
    const tree = renderNode(state.doc.root);
    canvas.appendChild(tree);
    renderOutline();
    renderProps();
    if (state.preview) {
      const host = $("preview-host");
      host.innerHTML = "";
      const cloneFrame = $("win-frame").cloneNode(true);
      cloneFrame.id = "";
      host.appendChild(cloneFrame);
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.doc));
    } catch (_) {}
  }

  function loadStored() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const doc = JSON.parse(raw);
      if (!doc || !doc.root) return false;
      state.doc = doc;
      bumpIds(doc.root);
      return true;
    } catch (_) {
      return false;
    }
  }

  function undo() {
    if (!state.past.length) return;
    state.future.push(clone(state.doc));
    state.doc = state.past.pop();
    persist();
    render();
    status("Undo");
  }

  function redo() {
    if (!state.future.length) return;
    state.past.push(clone(state.doc));
    state.doc = state.future.pop();
    persist();
    render();
    status("Redo");
  }

  function deleteSelected() {
    if (!state.selected) return;
    if (state.selected === state.doc.root.id) {
      status("Cannot delete the root box");
      return;
    }
    const parent = findParent(state.selected);
    if (!parent) return;
    pushHistory();
    parent.children = (parent.children || []).filter((c) => c.id !== state.selected);
    state.selected = parent.id;
    persist();
    render();
    status("Deleted");
  }

  function duplicateSelected() {
    const n = state.selected ? findNode(state.selected) : null;
    const parent = n ? findParent(n.id) : null;
    if (!n || !parent) return;
    pushHistory();
    const copy = clone(n);
    const retag = (x) => {
      x.id = nextId();
      (x.children || []).forEach(retag);
    };
    retag(copy);
    const i = parent.children.indexOf(n);
    parent.children.splice(i + 1, 0, copy);
    state.selected = copy.id;
    persist();
    render();
    status("Duplicated");
  }

  function exportHtml() {
    const theme = state.doc.theme;
    const css = Array.from(document.querySelectorAll("link[rel=stylesheet]"));
    fetch("css/app.css")
      .then((r) => r.text())
      .then((appCss) => {
        const canvas = $("canvas").innerHTML;
        const title = state.doc.title || "ClassicForge UI";
        const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>
body{margin:0;background:#008080;font-family:"Segoe UI",Tahoma,sans-serif}
#desktop{padding:32px}
${appCss}
.cf-node.selected,.cf-node.drop-ok{outline:none}
.drop-hint{display:none}
</style></head>
<body><div id="desktop"><div id="win-frame" class="theme-${esc(theme)}">
<div class="sys-title"><span>${esc(title)}</span><span class="sys-btns"><i></i><i></i><i class="x"></i></span></div>
<div id="canvas">${canvas}</div>
</div></div></body></html>`;
        download(title.replace(/\s+/g, "-") + ".html", html, "text/html");
        status("Exported HTML");
      })
      .catch(() => status("Export failed — serve over http"));
  }

  function download(name, text, mime) {
    const blob = new Blob([text], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function saveJson() {
    download((state.doc.title || "classicforge") + ".json", JSON.stringify(state.doc, null, 2), "application/json");
    status("Saved JSON");
  }

  function loadJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const doc = JSON.parse(reader.result);
        if (!doc.root) throw new Error("bad");
        pushHistory();
        state.doc = doc;
        bumpIds(doc.root);
        persist();
        render();
        status("Loaded project");
      } catch {
        status("Could not load that file");
      }
    };
    reader.readAsText(file);
  }

  function togglePreview() {
    state.preview = !state.preview;
    $("preview-overlay").hidden = !state.preview;
    render();
  }

  function fillPalette() {
    const box = $("palette");
    let last = "";
    PALETTE.forEach((w) => {
      if (w.cat !== last) {
        const h = document.createElement("div");
        h.className = "pal-cat";
        h.textContent = w.cat;
        box.appendChild(h);
        last = w.cat;
      }
      const el = document.createElement("div");
      el.className = "pal-item";
      el.draggable = true;
      el.innerHTML = `<span class="ico"></span>${esc(w.label)}`;
      el.addEventListener("dragstart", (ev) => {
        state.dragType = w.type;
        ev.dataTransfer.setData("text/widget", w.type);
        ev.dataTransfer.effectAllowed = "copy";
      });
      el.addEventListener("dragend", () => {
        state.dragType = null;
      });
      box.appendChild(el);
    });
  }

  function loadTemplate(kind) {
    pushHistory();
    state.doc = kind === "hexchat" ? hexchatDoc() : emuleDoc();
    state.selected = state.doc.root.id;
    persist();
    render();
    status(kind === "hexchat" ? "Loaded HexChat template" : "Loaded eMule template");
  }

  function commands(cmd) {
    const map = {
      new: () => {
        pushHistory();
        state.doc = emptyDoc();
        state.selected = state.doc.root.id;
        persist();
        render();
        status("New window");
      },
      "template-emule": () => loadTemplate("emule"),
      "template-hexchat": () => loadTemplate("hexchat"),
      undo,
      redo,
      delete: deleteSelected,
      duplicate: duplicateSelected,
      export: exportHtml,
      save: saveJson,
      load: () => $("file-input").click(),
      preview: togglePreview,
    };
    map[cmd]?.();
  }

  document.querySelectorAll("[data-cmd]").forEach((b) => {
    b.addEventListener("click", () => commands(b.dataset.cmd));
  });

  $("theme-select").addEventListener("change", (e) => {
    pushHistory();
    state.doc.theme = e.target.value;
    persist();
    render();
  });

  $("title-input").addEventListener("change", (e) => {
    pushHistory();
    state.doc.title = e.target.value;
    persist();
    render();
  });

  $("file-input").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (f) loadJson(f);
    e.target.value = "";
  });

  $("sys-title-text").addEventListener("dblclick", () => {
    const t = prompt("Window title", state.doc.title);
    if (t == null) return;
    pushHistory();
    state.doc.title = t;
    persist();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.preview) {
      togglePreview();
      return;
    }
    if (e.target.matches("input, textarea, select")) return;
    if (e.key === "Delete") {
      e.preventDefault();
      deleteSelected();
    }
    if (e.ctrlKey && e.key.toLowerCase() === "z") {
      e.preventDefault();
      undo();
    }
    if (e.ctrlKey && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redo();
    }
    if (e.ctrlKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      duplicateSelected();
    }
    if (e.ctrlKey && e.key.toLowerCase() === "s") {
      e.preventDefault();
      saveJson();
    }
    if (e.ctrlKey && e.key.toLowerCase() === "e") {
      e.preventDefault();
      exportHtml();
    }
  });

  fillPalette();
  bindCanvas($("canvas"));
  if (!loadStored()) state.doc = emuleDoc();
  state.selected = state.doc.root.id;
  render();
  status("Drop widgets on the window. Try the eMule or HexChat template.");
})();
