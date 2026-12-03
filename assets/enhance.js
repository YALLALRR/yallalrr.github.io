/* Shared touches for every page: a scroll progress line, a header that steps
   aside while you read down and returns when you scroll up, a soft light that
   follows the pointer in the hero, and the hint on the before/after handle. */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".header");
  const nav = document.getElementById("nav");

  /* YALLA's inbox: the Google script files each request in its own Drive folder (date, name, type)
     and emails the owner a link to it. The line below is written by tools/build_site.py from content/site.json. */
  const INBOX = {"url": "https://script.google.com/macros/s/AKfycbyDx82YThVwaICmQjgrBrzEuiyxmIWABElhmd87SWssH0zk421qlqsriQHho9tB4Lfy7g/exec", "key": "hXreUG4ywu92ZjFWowNPXh8Z"};
  const toBase64 = (file) => new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = reject;
    r.readAsDataURL(file);
  });
  const post = (body) => {
    const ctl = window.AbortController ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, 180000);
    return fetch(INBOX.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({ token: INBOX.key }, body)), signal: ctl ? ctl.signal : undefined })
      .then((r) => r.json())
      .then((j) => { clearTimeout(timer); if (!j || !j.ok) throw new Error((j && j.error) || "failed"); return j; },
        (err) => { clearTimeout(timer); throw err; });
  };
  /* type: what goes in the folder name ("Kitchen remodel"); name: the customer's name;
     summary: the whole request as text; files: [{kind: "photos" | "inspiration" | "sketch", file: File}] */
  window.yallaSend = (type, name, summary, files, email) => {
    if (!INBOX.url) return Promise.reject(new Error("off"));
    let missed = 0;                                    /* files that did not arrive; the request itself still goes */
    return post({ action: "start", data: { name, type, email: email || "", page: location.pathname.split("/").pop() }, summary }).then((box) =>
      (files || []).reduce((chain, f) => chain.then(() => toBase64(f.file).then((data) =>
        post({ action: "file", id: box.id, key: box.key, kind: f.kind, name: f.file.name, type: f.file.type || "application/octet-stream", data }))
          .catch(() => { missed += 1; })), Promise.resolve())
        .then(() => post({ action: "finish", id: box.id, key: box.key }))
        .then((end) => ({ missed, receipt: !!end.receipt })));     /* receipt: the script emailed the customer a confirmation */
  };
  /* The panel shown after a form is sent: its heading and the [data-sent-text] line say how it went.
     If sending fails, the panel's email link and phone number are the way to reach us. */
  const SENT = {
    wait: ["Sending your request…", "One moment."],
    ok: ["Thank you. We received your request.", "We will contact you as soon as possible. Most service calls are scheduled or done the same day."],
    no: ["That did not go through", "Please email it to us, or call or text us. Your request is below."]
  };
  const showSent = (panel, state) => {
    const h = panel.querySelector("h3"), p = panel.querySelector("[data-sent-text]");
    if (h) h.textContent = SENT[state][0];
    if (p) p.textContent = SENT[state][1];
    panel.classList.toggle("is-failed", state === "no");
  };
  window.yallaSubmit = (panel, type, name, summary, files, email) => {
    showSent(panel, "wait");
    return window.yallaSend(type, name, summary, files, email).then((r) => {
      showSent(panel, "ok");
      const p = panel.querySelector("[data-sent-text]");
      if (p && r.receipt) p.textContent += " We also emailed you a confirmation.";
      if (p && r.missed) p.textContent += " " + (r.missed === 1 ? "One file" : r.missed + " files") + " did not come through. Please email " + (r.missed === 1 ? "it" : "them") + " to us.";
      return true;
    }, () => { showSent(panel, "no"); return false; });
  };

  /* Services menu: closes on a click outside it, on Escape, and after a link is chosen */
  const drop = document.querySelector(".nav__drop");
  if (drop) {
    document.addEventListener("click", (e) => {
      if (drop.open && (!drop.contains(e.target) || e.target.closest("a"))) drop.open = false;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drop.open) { drop.open = false; drop.querySelector("summary").focus(); }
    });
  }

  /* The moving list of services: a button stops it and starts it again (touch and keyboard have no hover) */
  const ticker = document.querySelector(".ticker");
  if (ticker) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ticker__pause";
    const label = () => {
      const off = ticker.classList.contains("is-paused");
      b.setAttribute("aria-label", off ? "Start the moving list of services" : "Pause the moving list of services");
      b.setAttribute("aria-pressed", String(off));
    };
    b.addEventListener("click", () => { ticker.classList.toggle("is-paused"); label(); });
    label();
    const track = ticker.querySelector(".ticker__track");      /* the list is decoration for screen readers; the button is not */
    if (track && ticker.getAttribute("aria-hidden")) { ticker.removeAttribute("aria-hidden"); track.setAttribute("aria-hidden", "true"); }
    ticker.append(b);
  }

  /* Scroll progress + header */
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);

  const HIDE_AFTER = 420; /* px scrolled before the header may step aside */
  let lastY = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    if (!header) return;
    const down = y > lastY + 4;
    const up = y < lastY - 4;
    const busy = (nav && nav.classList.contains("is-open")) || (drop && drop.open) || header.contains(document.activeElement);
    /* The header stays in view: he wants the menu and phone number always at the top. */
    if (up || down || y <= HIDE_AFTER || busy) header.classList.remove("is-away");
    if (down || up) lastY = y;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
  if (header) header.addEventListener("focusin", () => header.classList.remove("is-away"));

  /* Pointer light in the hero (devices with a mouse only) */
  const hero = document.querySelector(".hero");
  if (hero && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    let frame = 0;
    hero.addEventListener("pointermove", (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", ((e.clientX - box.left) / box.width * 100).toFixed(1) + "%");
        hero.style.setProperty("--my", ((e.clientY - box.top) / box.height * 100).toFixed(1) + "%");
      });
    });
  }

  /* The before/after handle pulses until someone uses the slider */
  const slider = document.querySelector(".ba");
  if (slider) {
    const used = () => slider.classList.add("is-touched");
    slider.addEventListener("pointerdown", used, { once: true, passive: true });
    slider.addEventListener("keydown", used, { once: true });
  }

  /* ---------- Deck designer: one click away wherever a deck comes up ----------
     A blue banner sits next to every deck choice and deck mention. It opens the designer in a panel
     at the side of the page, so the visitor keeps their place. Inside that panel this script stays quiet. */
  const DECK_URL = "deck-builder.html#designer";
  const ROOM_URL = "room-preview.html#preview";
  const inPanel = window.name === "yalla-deck" && window.parent !== window;
  const onDeckPage = /(^|\/)deck-builder(\.html)?\/?$/.test(location.pathname);
  const DECK_WORD = /^deck\b/i;
  const DECK_ICON = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 11h19M2.5 14h19"/><path d="M4.5 14v6.5M12 14v6.5M19.5 14v6.5"/><path d="M2.5 5.5h19M4.5 5.5V11M9.5 5.5V11M14.5 5.5V11M19.5 5.5V11"/></svg>';
  const ROOM_ICON = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="m3.5 16 4.5-4.5 4 4 3-3 5.5 5.5"/><circle cx="15.5" cy="9" r="1.4"/></svg>';
  const BANNER = '<span class="dbanner__icon" aria-hidden="true">' + DECK_ICON + "</span>" +
    '<span class="dbanner__text"><b>Design your deck right here</b><small>Draw it, see it on a photo of your house, and get a ballpark price.</small></span>' +
    '<a class="dbanner__go" href="' + DECK_URL + '" data-deck-tool>Design my deck</a>';
  const newBanner = () => {
    const b = document.createElement("aside");
    b.className = "dbanner";
    b.setAttribute("aria-label", "Deck designer");
    b.innerHTML = BANNER;
    return b;
  };

  let panel = null, frame = null, lastFocus = null, loaded = false, giveUp = 0, inHistory = false, hushed = [];
  /* while the panel is open, the page behind it is out of reach for the keyboard and for screen readers */
  const hush = (on) => {
    if (on) {
      hushed = [...document.body.children].filter((n) => n !== panel && !n.inert);
      hushed.forEach((n) => { n.inert = true; });
    } else {
      hushed.forEach((n) => { n.inert = false; });
      hushed = [];
    }
  };
  const closeDeck = (keepHistory) => {
    if (!panel || panel.hidden || !panel.classList.contains("is-open")) return;
    panel.classList.remove("is-open");
    document.documentElement.classList.remove("has-dtool");
    hush(false);
    setTimeout(() => { if (!panel.classList.contains("is-open")) panel.hidden = true; }, reduceMotion ? 0 : 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    const back = inHistory && keepHistory !== true;
    inHistory = false;
    if (back) history.back();      /* give back the step that the Back button would have used */
  };
  const openDeck = () => {
    if (inPanel) return false;
    if (onDeckPage) {
      const d = document.getElementById("designer");
      if (d) d.scrollIntoView();
      return true;
    }
    if (panel && panel.classList.contains("is-open")) return true;
    lastFocus = document.activeElement;
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "dtool";
      panel.hidden = true;
      panel.innerHTML = '<div class="dtool__shade" data-close></div>' +
        '<aside class="dtool__panel" role="dialog" aria-modal="true" aria-label="Deck designer">' +
        '<div class="dtool__bar"><b>Deck designer</b><a class="dtool__full" href="' + DECK_URL + '" data-full>Open the full page</a>' +
        '<button class="dtool__x" type="button" data-close aria-label="Close the deck designer">×</button></div>' +
        '<div class="dtool__body"><p class="dtool__wait">Opening the deck designer…</p>' +
        '<iframe class="dtool__frame" name="yalla-deck" title="Deck designer" src="' + DECK_URL + '"></iframe></div></aside>';
      document.body.append(panel);
      frame = panel.querySelector("iframe");
      panel.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeDeck(); });
      /* if the designer cannot run inside the panel, offer its page; never move the visitor off the page they are filling in */
      const fallBack = () => {
        if (!loaded) panel.querySelector(".dtool__wait").innerHTML = 'The designer did not open here. <a href="' + DECK_URL + '" data-full>Open the deck designer page</a>';
      };
      frame.addEventListener("load", () => { clearTimeout(giveUp); giveUp = setTimeout(fallBack, 2500); });
      giveUp = setTimeout(fallBack, 12000);
    }
    panel.hidden = false;
    document.documentElement.classList.add("has-dtool");
    hush(true);
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("is-open")));
    panel.querySelector(".dtool__x").focus();
    try { history.pushState({ yallaDeck: 1 }, ""); inHistory = true; } catch (err) { inHistory = false; }      /* on a phone, Back closes the panel */
    return true;
  };

  /* a deck chosen in a form or a set of chips: the banner appears right under it.
     Only a choice the visitor made brings it up (and the project planner, which starts from the choice). */
  const touched = new Set();
  const keyOf = (el) => (el.tagName === "SELECT" ? el : "radio:" + el.name);
  const deckChosen = (el) => {
    if (el.tagName === "SELECT") {
      const o = el.options[el.selectedIndex];
      return !!o && DECK_WORD.test(o.value || o.textContent);
    }
    const on = (el.form || document).querySelector('input[type="radio"][name="' + el.name + '"]:checked');
    return !!on && DECK_WORD.test(on.value);
  };
  const syncBanner = (el) => {
    const group = el.tagName === "SELECT" ? (el.closest(".field") || el) : (el.closest('[role="radiogroup"], .chips') || el.parentNode);
    let b = group.nextElementSibling;
    if (!b || !b.classList.contains("dbanner")) b = null;
    const want = deckChosen(el);
    if (want && !b && (touched.has(keyOf(el)) || el.closest("#pl"))) { b = newBanner(); group.after(b); }
    if (b) b.hidden = !want;
  };
  const refreshBanners = () => {
    if (inPanel) return;
    const seen = new Set();
    document.querySelectorAll("select").forEach((s) => {
      if ([...s.options].some((o) => DECK_WORD.test(o.value || o.textContent))) syncBanner(s);
    });
    document.querySelectorAll('input[type="radio"]').forEach((r) => {
      if (!DECK_WORD.test(r.value) || seen.has(r.name) || r.name === "bg-kind") return;      /* the instant budget keeps its banner inside the deck card */
      seen.add(r.name);
      syncBanner(r);
    });
  };

  window.YALLA_deck = { open: openDeck, close: closeDeck, refresh: refreshBanners };
  if (!inPanel) {
    document.querySelectorAll("[data-deck-banner]").forEach((spot) => spot.replaceWith(newBanner()));
    refreshBanners();
    document.addEventListener("change", (e) => {
      const el = e.target;
      if (el && (el.tagName === "SELECT" || el.type === "radio")) { touched.add(keyOf(el)); refreshBanners(); }
    });
    /* a page script can change a choice without a change event (a shortcut button, "Start over"): look again afterwards */
    document.addEventListener("click", () => setTimeout(refreshBanners, 0));
    document.addEventListener("reset", () => setTimeout(refreshBanners, 0));
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('[data-deck-tool], a[href$="' + DECK_URL + '"]');
      if (!a || a.hasAttribute("data-full") || onDeckPage || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      openDeck();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDeck(); });
    window.addEventListener("popstate", () => { if (inHistory) { inHistory = false; closeDeck(true); } });
    window.addEventListener("message", (e) => {
      if (!frame || e.source !== frame.contentWindow || !e.data) return;
      if (e.data.yalla === "deck-ready") {
        loaded = true;
        clearTimeout(giveUp);
        panel.classList.add("is-ready");
        panel.querySelector(".dtool__wait").hidden = true;
      }
      if (e.data.yalla === "deck-close") closeDeck();
      if (e.data.yalla === "deck-design") {      /* the visitor sent the design: it goes into the project planner */
        if (window.YALLA_takeDesign && window.YALLA_takeDesign()) {
          closeDeck();
          refreshBanners();
          const idea = document.getElementById("pl-idea");
          if (idea) idea.scrollIntoView({ block: "center" });
        } else {
          closeDeck(true);
          location.href = "project-planner.html#planner";
        }
      }
    });

    /* ---------- Two tools that follow the page, right under the Chat button ---------- */
    /* a tool does not offer itself on its own page, where the button would only cover it */
    const onRoomPage = /(^|\/)room-preview(\.html)?\/?$/.test(location.pathname);
    const tools = (onDeckPage ? "" : '<a class="fab" href="' + DECK_URL + '" data-deck-tool>' + DECK_ICON + "<span>Deck design</span></a>") +
      (onRoomPage ? "" : '<a class="fab" href="' + ROOM_URL + '">' + ROOM_ICON + "<span>Design your space</span></a>");
    const fabs = document.createElement("div");
    fabs.className = "fabs" + (document.getElementById("dock") ? " fabs--up" : "");
    fabs.innerHTML = tools;
    document.body.append(fabs);
    document.documentElement.classList.add("has-fabs");
    document.documentElement.style.setProperty("--fab-n", fabs.children.length);
  }
})();
