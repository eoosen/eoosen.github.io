/* ericoosenbrug.com: small enhancements. Everything still shows without JavaScript. */
(function () {
  var TZ = "America/Vancouver";

  /* Live strip: local time in Victoria and the season */
  function partsInVictoria(d) {
    var f = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
    var p = {}; f.formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day };
  }
  function season(p) {
    // Follows the solstices and equinoxes (approximate dates)
    var md = p.m * 100 + p.d;
    if (md >= 1221 || md < 320) return "Winter";
    if (md < 621) return "Spring";
    if (md < 922) return "Summer";
    return "Autumn";
  }
  var clock = document.querySelector("[data-clock]");
  var seasonEl = document.querySelector("[data-season]");
  function tick() {
    var now = new Date();
    if (clock) clock.textContent = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true }).format(now);
    if (seasonEl) seasonEl.textContent = season(partsInVictoria(now));
  }
  if (clock || seasonEl) { tick(); setInterval(tick, 20000); }

  /* Now card: "updated N days ago" */
  var upd = document.querySelector("[data-updated]");
  if (upd) {
    var a = upd.getAttribute("data-updated").split("-").map(Number);
    var t = partsInVictoria(new Date());
    var days = Math.round((Date.UTC(t.y, t.m - 1, t.d) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
    if (days >= 0) upd.textContent = days === 0 ? "Updated today" : days === 1 ? "Updated yesterday" : "Updated " + days + " days ago";
  }

  /* Stream filters: type (All, Notes, Work, Talks), mode tag, topic tag */
  var stream = document.querySelector("[data-stream]");
  if (stream) {
    var items = Array.prototype.slice.call(stream.querySelectorAll(".item"));
    var months = Array.prototype.slice.call(stream.querySelectorAll(".month"));
    var status = document.querySelector(".filter-status");
    var statusText = document.querySelector("[data-filter-text]");
    var state = { type: "all", mode: null, topic: null };

    function apply() {
      items.forEach(function (el) {
        var ok = true;
        if (state.type !== "all") ok = el.getAttribute("data-type") === state.type;
        if (state.mode) ok = el.getAttribute("data-mode") === state.mode;
        if (state.topic) ok = (" " + (el.getAttribute("data-topics") || "") + " ").indexOf(" " + state.topic + " ") > -1;
        el.hidden = !ok;
      });
      months.forEach(function (m) { m.hidden = !m.querySelector(".item:not([hidden])"); });
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(!state.mode && !state.topic && b.getAttribute("data-filter") === state.type));
      });
      document.querySelectorAll("[data-mode-filter]").forEach(function (b) {
        if (b.hasAttribute("aria-pressed") || b.classList.contains("chip")) b.setAttribute("aria-pressed", String(b.getAttribute("data-mode-filter") === state.mode));
      });
      document.querySelectorAll("[data-topic-filter]").forEach(function (b) {
        if (b.closest(".filters")) b.setAttribute("aria-pressed", String(b.getAttribute("data-topic-filter") === state.topic));
      });
      if (status) {
        var label = state.mode ? "Showing #" + state.mode + " notes." : state.topic ? "Showing notes about #" + state.topic + "." : "";
        status.hidden = !label;
        if (statusText) statusText.textContent = label;
      }
    }
    function set(next, scroll) {
      state = { type: next.type || "all", mode: next.mode || null, topic: next.topic || null };
      apply();
      var h = state.mode || (state.topic ? "topic-" + state.topic : "");
      if (history.replaceState) history.replaceState(null, "", h ? "#" + h : location.pathname);
      if (scroll && (state.mode || state.topic)) {
        var head = document.querySelector(".lately-head, .notes-filters");
        if (head && head.getBoundingClientRect().top < 0) head.scrollIntoView({ block: "start" });
      }
    }
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter],[data-mode-filter],[data-topic-filter],[data-clear]");
      if (!b) return;
      if (b.hasAttribute("data-clear")) return set({});
      if (b.hasAttribute("data-filter")) return set({ type: b.getAttribute("data-filter") });
      if (b.hasAttribute("data-mode-filter")) {
        var m = b.getAttribute("data-mode-filter");
        return set(state.mode === m ? {} : { mode: m }, true);
      }
      var t = b.getAttribute("data-topic-filter");
      set(state.topic === t ? {} : { topic: t }, true);
    });
    var h = location.hash.slice(1);
    if (/^(reading|making|wondering)$/.test(h)) set({ mode: h });
    else if (h.indexOf("topic-") === 0) set({ topic: h.slice(6) });
  }

  /* Say hello: topic buttons, changing hint, sending through Web3Forms */
  var form = document.querySelector("[data-hello]");
  if (form) {
    var hints = {
      "a talk or event": "What's the event, and roughly when?",
      "a project or contract": "What's the project, and what would you need from me?",
      "data or dataviz": "What are you working with, or curious about?",
      "research": "What question are you chasing?",
      "something unusual": "Go on. I'm listening.",
      "nothing, just saying hi": "Hello back. Anything else on your mind?"
    };
    var topicField = form.querySelector("[data-topic]");
    var more = form.querySelector("[data-more]");
    var err = form.querySelector("[data-error]");
    var thanks = document.querySelector("[data-thanks]");
    form.querySelectorAll("[data-topic-choice]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-topic-choice");
        var on = topicField.value !== v;
        topicField.value = on ? v : "";
        form.querySelectorAll("[data-topic-choice]").forEach(function (x) { x.setAttribute("aria-pressed", String(on && x === b)); });
        more.placeholder = on ? hints[v] : "A sentence or two.";
      });
    });
    form.addEventListener("submit", function (e) {
      if (!window.fetch || !window.FormData) return; // falls back to a normal form post
      e.preventDefault();
      var send = form.querySelector(".send");
      err.hidden = true; send.disabled = true;
      var data = Object.fromEntries(new FormData(form));
      fetch(form.action, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.success, j: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error((res.j && res.j.message) || "not sent");
          form.hidden = true; thanks.hidden = false; thanks.focus();
        })
        .catch(function () {
          send.disabled = false;
          err.textContent = "That didn't send. Please try again in a minute.";
          err.hidden = false;
        });
    });
  }
})();
