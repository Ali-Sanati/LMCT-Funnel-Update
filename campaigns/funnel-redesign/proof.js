(() => {
  "use strict";

  const section = document.querySelector("#winners.pw");
  const stats = section.querySelector("#pw-stats");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const touch = matchMedia("(hover: none)");

  if (!motion.matches) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const started = performance.now();
      const numbers = [...stats.querySelectorAll("[data-to]")];
      function update(now) {
        const progress = motion.matches ? 1 : Math.min(1, (now - started) / 1600);
        const eased = 1 - (1 - progress) ** 4;
        for (const number of numbers) {
          const value = Math.round(Number(number.dataset.to) * eased).toLocaleString("en-AU");
          number.textContent = (number.dataset.pre || "") + value + (number.dataset.suf || "");
        }
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    }, {threshold:0.5});
    observer.observe(stats);
  }

  function marquee(track) {
    const originals = track.firstElementChild;
    const duplicate = originals.cloneNode();
    duplicate.setAttribute("aria-hidden", "true");
    track.append(duplicate);

    function refresh() {
      originals.querySelectorAll('[aria-hidden="true"]').forEach(tile => tile.remove());
      duplicate.replaceChildren();
      track.removeAttribute("data-running");
      if (motion.matches || touch.matches) return;

      const tiles = [...originals.children];
      if (!tiles.length) return;
      const minimum = track.id === "pw-partners" ? 12 : tiles.length;
      while (originals.children.length < minimum) {
        const copy = tiles[originals.children.length % tiles.length].cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        originals.append(copy);
      }
      duplicate.append(...[...originals.children].map(tile=>tile.cloneNode(true)));
      track.style.setProperty("--dur", (originals.offsetWidth / 55).toFixed(1) + "s");
      track.setAttribute("data-running", "");
    }

    motion.addEventListener("change", refresh);
    touch.addEventListener("change", refresh);
    track.addEventListener("error", event => {
      if (!(event.target instanceof HTMLImageElement)) return;
      const tile = [...originals.children].find(item =>
        !item.hasAttribute("aria-hidden") && item.firstElementChild.src === event.target.src
      );
      if (!tile) return;
      tile.remove();
      refresh();
    }, true);
    new ResizeObserver(() => {
      if (track.hasAttribute("data-running")) {
        track.style.setProperty("--dur", (originals.offsetWidth / 55).toFixed(1) + "s");
      }
    }).observe(originals);
    refresh();
    return {originals, refresh};
  }

  marquee(section.querySelector("#pw-winners"));
  const partners = marquee(section.querySelector("#pw-partners"));
  const cacheKey = "lmct-partner-logos-v1";
  const usableLogo = logo => typeof logo?.name === "string" && logo.name.trim() &&
    typeof logo.image === "string" && /^https:\/\//i.test(logo.image);

  async function loadPartners() {
    try {
      const saved = JSON.parse(localStorage.getItem(cacheKey));
      if (Array.isArray(saved) && saved.length && saved.every(usableLogo)) return saved;

      const response = await fetch("https://api.lmctplus.com/api/v1/partners?offset=0&limit=48", {method:"GET"});
      if (!response.ok) return;
      const {data} = await response.json();
      if (!Array.isArray(data)) return;

      const unique = new Map();
      for (const logo of data) {
        if (logo?.status !== "published" || !usableLogo(logo)) continue;
        const name = logo.name.trim();
        unique.set(name.toLowerCase(), {name, image:logo.image});
      }
      const logos = [...unique.values()].slice(0, 24);
      if (logos.length < 6) return;
      localStorage.setItem(cacheKey, JSON.stringify(logos));
      return logos;
    } catch {
      return;
    }
  }

  loadPartners().then(logos => {
    if (!logos) return;
    partners.originals.replaceChildren(...logos.map(({name, image}) => {
      const tile = document.createElement("div");
      tile.className = "pw-logo";
      const logo = document.createElement("img");
      logo.src = image;
      logo.alt = name;
      logo.loading = "lazy";
      logo.decoding = "async";
      tile.append(logo);
      return tile;
    }));
    partners.refresh();
  });
})();
