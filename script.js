const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* tema: na primeira visita vale o sistema; o clique fica guardado */
const themeKey = "natal-magico-tema";
const themeRoot = document.documentElement;

const readStoredTheme = () => {
  try {
    const value = localStorage.getItem(themeKey);
    return value === "claro" || value === "escuro" ? value : null;
  } catch (error) {
    return null;
  }
};

const systemTheme = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");

const themeActionLabel = (theme) => (theme === "escuro" ? "Modo claro" : "Modo escuro");

const applyTheme = (theme) => {
  themeRoot.setAttribute("data-tema", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "escuro" ? "#0c1c16" : "#14392b");
  const label = themeActionLabel(theme);
  document.querySelectorAll(".theme-switch").forEach((button) => {
    button.setAttribute("aria-label", label);
    const text = button.querySelector(".theme-switch-label-text");
    if (text) text.textContent = label;
  });
};

applyTheme(themeRoot.getAttribute("data-tema") === "escuro" || themeRoot.getAttribute("data-tema") === "claro"
  ? themeRoot.getAttribute("data-tema")
  : systemTheme());

document.querySelectorAll(".theme-switch").forEach((button) => {
  button.addEventListener("click", () => {
    const next = themeRoot.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
    try {
      localStorage.setItem(themeKey, next);
    } catch (error) {
      /* a escolha vale nesta visita mesmo se o navegador recusar o armazenamento */
    }
    applyTheme(next);
  });
});

const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
const onSystemTheme = () => {
  if (readStoredTheme()) return;
  applyTheme(systemTheme());
};
if (typeof themeMedia.addEventListener === "function") themeMedia.addEventListener("change", onSystemTheme);

requestAnimationFrame(() => themeRoot.classList.add("theme-ready"));

const yearEl = document.querySelector("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* stagger: distribui o atraso dos itens dentro de um grupo */
document.querySelectorAll("[data-stagger]").forEach((group) => {
  [...group.querySelectorAll(".reveal")].forEach((el, index) => {
    el.style.setProperty("--d", `${index * 90}ms`);
  });
});

/* reveal ao rolar */
const revealItems = document.querySelectorAll(".reveal");
const inkIn = (root) => {
  root.querySelectorAll(".ink").forEach((el) => el.classList.add("is-inked"));
  if (root.classList.contains("ink")) root.classList.add("is-inked");
};

if (reducedMotion) {
  revealItems.forEach((el) => {
    el.classList.add("is-visible");
    inkIn(el);
  });
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        inkIn(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
  revealItems.forEach((el) => revealObserver.observe(el));
}

/* contadores */
const counters = document.querySelectorAll("[data-count]");
const runCounter = (el) => {
  const target = Number(el.dataset.count) || 0;
  const duration = 1100;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

if (reducedMotion) {
  counters.forEach((el) => { el.textContent = el.dataset.count; });
} else {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => counterObserver.observe(el));
}

/* header compacto ao rolar */
const header = document.querySelector(".site-header");
if (header) {
  const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

/* parallax leve */
const parallaxItems = [...document.querySelectorAll("[data-parallax]")];
if (!reducedMotion && parallaxItems.length) {
  let ticking = false;
  const updateParallax = () => {
    const y = window.scrollY;
    parallaxItems.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0;
      el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
    });
    ticking = false;
  };
  const requestTick = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  };
  updateParallax();
  window.addEventListener("scroll", requestTick, { passive: true });
}

/* menu mobile */
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  nav.classList.toggle("is-open", !isOpen);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (!menuButton) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
  });
});

if (nav) {
  const here = location.pathname.split("/").pop() || "index.html";
  [...nav.querySelectorAll("a")].forEach((link) => {
    const file = (link.getAttribute("href") || "").split("#")[0];
    if (file && file === here) link.setAttribute("aria-current", "page");
  });

  const spyLinks = [...nav.querySelectorAll("a[href^='#']")];
  const sections = spyLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if (sections.length) {
    const markSection = () => {
      const line = (document.querySelector(".site-header")?.offsetHeight ?? 86) + 48;
      let current = null;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= line) current = section;
      });
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      if (atEnd) current = sections[sections.length - 1];
      spyLinks.forEach((link) => {
        const on = current && link.getAttribute("href") === `#${current.id}`;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    markSection();
    window.addEventListener("scroll", markSection, { passive: true });
    window.addEventListener("hashchange", () => requestAnimationFrame(markSection));
  }
}

/* carrossel de páginas */
const reel = document.querySelector(".reel-track");
if (reel) {
  const prevBtn = document.querySelector("[data-reel-prev]");
  const nextBtn = document.querySelector("[data-reel-next]");
  const progress = document.querySelector(".reel-progress span");
  const behavior = reducedMotion ? "auto" : "smooth";

  const stepSize = () => {
    const card = reel.querySelector(".page-card");
    if (!card) return 300;
    const gap = parseFloat(getComputedStyle(reel).columnGap || "26") || 26;
    return card.getBoundingClientRect().width + gap;
  };

  const syncReel = () => {
    const max = reel.scrollWidth - reel.clientWidth;
    const ratio = max > 0 ? reel.scrollLeft / max : 0;
    const width = Math.min(100, Math.max(16, (reel.clientWidth / reel.scrollWidth) * 100));
    if (progress) {
      progress.style.width = width + "%";
      progress.style.left = ratio * (100 - width) + "%";
    }
    if (prevBtn) prevBtn.disabled = reel.scrollLeft < 6;
    if (nextBtn) nextBtn.disabled = max > 0 && reel.scrollLeft > max - 6;
  };

  prevBtn?.addEventListener("click", () => reel.scrollBy({ left: -stepSize(), behavior }));
  nextBtn?.addEventListener("click", () => reel.scrollBy({ left: stepSize(), behavior }));
  reel.addEventListener("scroll", syncReel, { passive: true });
  window.addEventListener("resize", syncReel);

  reel.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    reel.scrollBy({ left: direction * stepSize(), behavior });
  });

  /* arrastar com o mouse (no toque, o próprio navegador rola) */
  let dragging = false;
  let startX = 0;
  let startScroll = 0;
  let moved = false;

  reel.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragging = true;
    moved = false;
    startX = event.clientX;
    startScroll = reel.scrollLeft;
    reel.classList.add("is-dragging");
    reel.setPointerCapture(event.pointerId);
  });

  reel.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 4) moved = true;
    reel.scrollLeft = startScroll - delta;
  });

  const endDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    reel.classList.remove("is-dragging");
    if (reel.hasPointerCapture(event.pointerId)) reel.releasePointerCapture(event.pointerId);
  };

  reel.addEventListener("pointerup", endDrag);
  reel.addEventListener("pointercancel", endDrag);
  reel.addEventListener("click", (event) => {
    if (!moved) return;
    event.preventDefault();
    event.stopPropagation();
    moved = false;
  }, true);

  syncReel();
}

/* montar a página: demo em loop até a pessoa arrastar ou tocar */
const assemble = document.querySelector("[data-assemble]");
if (assemble) {
  const pieces = [...assemble.querySelectorAll(".piece")];
  const slots = [...assemble.querySelectorAll(".slot")];
  const status = assemble.querySelector("[data-assemble-status]");
  const order = ["estrela", "rena", "arvore", "presente"];
  const ease = "transform .7s cubic-bezier(.22,1,.36,1)";
  let userOn = false;
  let demoTimer = 0;
  let demoIndex = 0;
  let drag = null;
  let ignoreClick = false;

  const homeOf = (piece) => assemble.querySelector(`[data-home="${piece.dataset.piece}"]`);
  const slotOf = (piece) => assemble.querySelector(`[data-slot="${piece.dataset.piece}"]`);

  const syncStatus = () => {
    const done = pieces.every((piece) => piece.classList.contains("is-placed"));
    assemble.classList.toggle("is-complete", done);
    if (userOn && status) status.textContent = done ? "História montada." : "";
  };

  const clearMotion = (piece) => {
    piece.style.transition = "";
    piece.style.transform = "";
    piece.classList.remove("is-flying");
  };

  const place = (piece) => {
    clearMotion(piece);
    piece.classList.add("is-placed");
    piece.setAttribute("aria-pressed", "true");
    slotOf(piece).appendChild(piece);
    syncStatus();
  };

  const unplace = (piece) => {
    clearMotion(piece);
    piece.classList.remove("is-placed");
    piece.setAttribute("aria-pressed", "false");
    homeOf(piece).appendChild(piece);
    syncStatus();
  };

  const stopDemo = (keep) => {
    if (userOn) return;
    userOn = true;
    window.clearTimeout(demoTimer);
    assemble.classList.remove("is-demo");
    pieces.forEach((piece) => {
      if (piece === keep || piece.classList.contains("is-placed")) return;
      clearMotion(piece);
    });
  };

  const fly = (piece) => {
    const from = piece.getBoundingClientRect();
    const to = slotOf(piece).getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const scale = Math.min(to.width / from.width, to.height / from.height);
    piece.style.transition = ease;
    piece.classList.add("is-flying");
    piece.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
  };

  const demoStep = () => {
    if (userOn || reducedMotion) return;
    if (demoIndex < order.length) {
      const piece = assemble.querySelector(`[data-piece="${order[demoIndex]}"]`);
      if (piece) fly(piece);
      demoIndex += 1;
      demoTimer = window.setTimeout(demoStep, 820);
      return;
    }
    demoTimer = window.setTimeout(() => {
      if (userOn) return;
      pieces.forEach((piece) => {
        piece.style.transition = "transform .45s cubic-bezier(.22,1,.36,1)";
        piece.style.transform = "translate3d(0,0,0)";
      });
      demoTimer = window.setTimeout(() => {
        if (userOn) return;
        pieces.forEach(clearMotion);
        demoIndex = 0;
        demoTimer = window.setTimeout(demoStep, 360);
      }, 480);
    }, 1100);
  };

  const slotNear = (x, y, name) => {
    const slot = assemble.querySelector(`[data-slot="${name}"]`);
    if (!slot) return false;
    const rect = slot.getBoundingClientRect();
    const cx = Math.max(rect.left, Math.min(x, rect.right));
    const cy = Math.max(rect.top, Math.min(y, rect.bottom));
    return Math.hypot(x - cx, y - cy) < 56;
  };

  pieces.forEach((piece) => {
    piece.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const rect = piece.getBoundingClientRect();
      stopDemo(piece);
      drag = {
        piece,
        id: event.pointerId,
        dx: event.clientX - rect.left,
        dy: event.clientY - rect.top,
        x: event.clientX,
        y: event.clientY,
        moved: false,
        wasPlaced: piece.classList.contains("is-placed"),
      };
      piece.setPointerCapture(event.pointerId);
      piece.classList.add("is-dragging");
      piece.style.width = `${rect.width}px`;
      piece.style.height = `${rect.height}px`;
      piece.style.position = "fixed";
      piece.style.left = "0";
      piece.style.top = "0";
      piece.style.margin = "0";
      piece.style.zIndex = "80";
      piece.style.transition = "none";
      piece.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
    });

    piece.addEventListener("pointermove", (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const x = event.clientX - drag.dx;
      const y = event.clientY - drag.dy;
      if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6) drag.moved = true;
      drag.piece.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const hot = drag.moved && slotNear(event.clientX, event.clientY, drag.piece.dataset.piece);
      slots.forEach((slot) => slot.classList.toggle("is-hot", hot && slot.dataset.slot === drag.piece.dataset.piece));
    });

    const endDrag = (event, canceled) => {
      if (!drag || drag.id !== event.pointerId) return;
      const current = drag;
      drag = null;
      ignoreClick = true;
      slots.forEach((slot) => slot.classList.remove("is-hot"));
      current.piece.classList.remove("is-dragging");
      current.piece.style.cssText = "";
      const drop = !canceled && current.moved && slotNear(event.clientX, event.clientY, current.piece.dataset.piece);
      if (!canceled && !current.moved) {
        if (current.wasPlaced) unplace(current.piece);
        else place(current.piece);
        return;
      }
      if (drop) place(current.piece);
      else if (current.wasPlaced) place(current.piece);
      else unplace(current.piece);
    };

    piece.addEventListener("pointerup", (event) => endDrag(event, false));
    piece.addEventListener("pointercancel", (event) => endDrag(event, true));
    piece.addEventListener("click", (event) => {
      if (ignoreClick) {
        ignoreClick = false;
        event.preventDefault();
        return;
      }
      stopDemo();
      if (piece.classList.contains("is-placed")) unplace(piece);
      else place(piece);
    });
  });

  if (!reducedMotion) {
    const demoObserver = new IntersectionObserver((entries) => {
      if (userOn || !entries.some((entry) => entry.isIntersecting)) return;
      demoObserver.disconnect();
      assemble.classList.add("is-demo");
      demoTimer = window.setTimeout(demoStep, 500);
    }, { threshold: 0.45 });
    demoObserver.observe(assemble);
  }

  window.addEventListener("resize", () => {
    if (userOn) return;
    window.clearTimeout(demoTimer);
    pieces.forEach(clearMotion);
    demoIndex = 0;
    if (assemble.classList.contains("is-demo")) demoTimer = window.setTimeout(demoStep, 400);
  });
}
