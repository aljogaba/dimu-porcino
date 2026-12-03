/* =====================================================
   TOOL SHELL · Header compacto al hacer scroll v2
   Laboratorio de Sistemas Porcícolas
   ===================================================== */

(() => {
  const init = () => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const root = document.documentElement;
    const compactAt = Number(header.dataset.compactAt || 80);
    const expandAt = Number(header.dataset.expandAt || 28);

    let compact = header.classList.contains("is-compact");
    let ticking = false;

    const getScrollY = () =>
      window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    const setCompact = (next) => {
      if (next === compact) return;
      compact = next;
      header.classList.toggle("is-compact", compact);
      header.dataset.compact = compact ? "true" : "false";
      root.classList.toggle("tool-shell-header-compact", compact);
    };

    const update = () => {
      const y = getScrollY();
      const nextCompact = compact ? y > expandAt : y > compactAt;
      setCompact(nextCompact);
      ticking = false;
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    header.dataset.shellReady = "true";
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("load", requestUpdate, { passive: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

/* Licencia integrada: LICENSE es la fuente única; no se inserta HTML remoto. */
(() => {
  const initLicense = () => {
    const dialog = document.getElementById("tool-license-dialog");
    const link = document.querySelector("[data-tool-license]");
    if (!dialog || !link || typeof dialog.showModal !== "function") return;
    const status = dialog.querySelector(".tool-license-status");
    const content = dialog.querySelector(".tool-license-text");
    let loading = false;
    let loaded = false;
    let previousFocus = null;
    const renderLicense = (source) => {
      content.replaceChildren();
      const lines = source.replace(/\r\n?/g, "\n").split("\n");
      let paragraph = [];
      const flush = () => {
        if (!paragraph.length) return;
        const p = document.createElement("p");
        p.textContent = paragraph.join("\n");
        content.append(p);
        paragraph = [];
      };
      for (const line of lines) {
        if (!line.trim()) { flush(); continue; }
        if (/^\d+\.\s+/.test(line) || (content.childElementCount === 0 && paragraph.length === 0)) {
          flush();
          const heading = document.createElement("h3");
          heading.textContent = line;
          content.append(heading);
        } else { paragraph.push(line); }
      }
      flush();
    };
    const loadLicense = async () => {
      if (loading || loaded) return;
      loading = true;
      status.hidden = false;
      status.textContent = "Cargando licencia…";
      try {
        const response = await fetch(link.href, { cache: "no-cache", credentials: "same-origin" });
        if (!response.ok || /text\/html/i.test(response.headers.get("content-type") || "")) throw new Error("LICENSE no disponible");
        const source = await response.text();
        if (!source.trim() || /^\s*<(?:!doctype|html)/i.test(source)) throw new Error("LICENSE vacío o inesperado");
        renderLicense(source);
        loaded = true;
        status.hidden = true;
      } catch {
        status.textContent = "No fue posible cargar la licencia. ";
        const fallback = document.createElement("a");
        fallback.href = link.href;
        fallback.target = "_blank";
        fallback.rel = "noopener";
        fallback.textContent = "Consultar el archivo del sitio";
        status.append(fallback);
        status.append(" o cierre esta ventana e inténtelo de nuevo.");
      } finally { loading = false; }
    };
    const openLicense = (event) => {
      if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
      if (event) event.preventDefault();
      if (dialog.open) return;
      previousFocus = document.activeElement;
      dialog.showModal();
      dialog.querySelector(".tool-license-content").scrollTop = 0;
      loadLicense();
    };
    link.addEventListener("click", openLicense);
    dialog.querySelectorAll("[data-license-close]").forEach(button =>
      button.addEventListener("click", () => dialog.close())
    );
    dialog.addEventListener("close", () => {
      if (location.hash === "#licencia") history.replaceState(history.state, "", location.pathname + location.search);
      if (previousFocus && previousFocus !== document.body && typeof previousFocus.focus === "function") previousFocus.focus({ preventScroll: true });
      else link.focus({ preventScroll: true });
    });
    const openFromHash = () => { if (location.hash === "#licencia") openLicense(); };
    window.addEventListener("hashchange", openFromHash);
    openFromHash();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initLicense, { once: true });
  else initLicense();
})();
