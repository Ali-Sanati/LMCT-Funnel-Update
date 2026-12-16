(() => {
  "use strict";
  /* ===== CONFIG: change this object to reuse the section for another vehicle ===== */
  const CONFIG = {
    headline: "Three ways to win.",
    headline2: "One is a Lamborghini.",
    short: "Urus",
    intro: "First prize is Adrian’s MY24 Urus Performante in Grigio Keres Matt, or A$300,000 cash if you’d rather. Second and third prizes are partner credit.",
    quote: "“Whenever I’m back in Australia, this is my daily driver.”",
    by: "Adrian Portelli",
    car: "https://images.clickfunnels.com/bf/74026fddf246929e47df4aec3f5ce3/right-side-angle.png",
    cardCar: "https://images.clickfunnels.com/85/9719d74781483a874caeacdd5d1c4b/Matte-Gray-Lamborghini-Urus-Performante-1-.png",
    carAlt: "Right-side profile of Adrian’s matte grey Lamborghini Urus Performante",
    takeCar: "Keep the Urus",
    takeCash: "Or take A$300,000",
    carLine: "490 kW, matte carbon fibre and 23-inch Pelope wheels, ready to drive.",
    // STORY: placeholder copy for the Urus, built only from facts already on this page. Replace per vehicle.
    // 'preview' = how many paragraphs are visible before "Read the full story". Keep the strongest lines first.
    story: {
      title: "Why Adrian loves it",
      preview: 2,
      paragraphs: [
        "This is Adrian’s MY24 Urus Performante in Grigio Keres Matt, and it’s what he drives whenever he’s back in Australia.",
        "Matte carbon fibre, 23-inch black Pelope wheels and yellow calipers give it a stance that means business. You’ll be looking back at it every time you park it.",
        "Inside, it’s four Alcantara seats with ventilation and massage up front, heated rear seats, and the titanium Akrapovič exhaust finishes it off.",
        "One of you gets the choice. Good luck!",
      ],
    },
    dtitle: "Urus Performante specs",
    stats: [
      ["Power", 490, 0, "kW"],
      ["0–100 km/h", 3.3, 1, "sec"],
      ["Top speed", 306, 0, "km/h"],
    ],
    // x/y are percentages of the car image
    features: [
      { t: "Carbon fibre bonnet", x: 88, y: 44, img: "https://images.clickfunnels.com/ae/6e3e7d0c1842a8a42255a902ffcac5/Full-Matt-CARBON-FIBRE-PACKAGE-Carbon-bonnet-roof-and-exterior-.jpg", d: "Visible carbon fibre on the bonnet, with a matte carbon fibre roof and exterior accents." },
      { t: "Alcantara cabin", x: 53, y: 31, img: "https://images.clickfunnels.com/db/2b3d57081a425bbcfbf7382d60f40b/4-Seats-EXCLUSIVE-LUXURY-INTERIOR-Alcantara-massage-seats-and-B-O-audio-.jpg", d: "Nero Alcantara with Giallo Taurus stitching, ventilated massage seats up front, and heated rear seats." },
      { t: "Pelope wheels", x: 81, y: 66, img: "https://images.clickfunnels.com/6f/a47cd9e400411897d01061ce865e4a/23-Inch-Pelope-Wheels-DIAMOND-FINISHED-BLACK-WHEELS-.jpg", d: "23-inch diamond-finished black alloys with titanium bolts, yellow brake calipers and Pirelli P Zero tyres." },
      { t: "Twin-turbo V8", x: 74, y: 40, img: "https://images.clickfunnels.com/c4/42d745e13e403b84549682843e1d4e/490kW-4.0L-TWIN-TURBO-V8-666-PS-850Nm-torque-.jpg", d: "The 4.0L petrol V8 delivers 490 kW and 850 Nm through an eight-speed automatic and all-wheel drive." },
      { t: "Titanium exhaust", x: 6, y: 68, img: "https://images.clickfunnels.com/03/851884f39240c1a3a81f6215e056b4/Urus-34-1-.jpg", d: "The Akrapovič titanium sports exhaust exits beneath the rear diffuser." },
      { t: "Rear view", x: 5, y: 41, img: "https://images.clickfunnels.com/03/851884f39240c1a3a81f6215e056b4/Urus-34-1-.jpg", d: "See the roof spoiler, slim tail lights and sculpted rear diffuser from behind." },
    ],
    groups: {
      Performance: [
        ["Model", "MY24 Lamborghini Urus Performante"],
        ["Engine", "4.0L twin-turbo petrol V8"],
        ["Power and torque", "490 kW (666 PS) and 850 Nm"],
        ["Acceleration and top speed", "0–100 km/h in 3.3 seconds and 306 km/h top speed"],
        ["Transmission and drive", "8-speed automatic and all-wheel drive"],
        ["Exhaust", "Titanium Akrapovič exhaust"],
      ],
      Exterior: [
        ["Paint", "Grigio Keres Matt"],
        ["Carbon fibre", "Full matte exterior package with a visible carbon fibre bonnet and matte carbon fibre roof"],
        ["Wheels", "23-inch diamond-finished black Pelope wheels with titanium bolts"],
        ["Tyres and brakes", "Pirelli P Zero tyres and yellow brake calipers"],
        ["Wipers", "Integrated washer nozzles"],
      ],
      Cabin: [
        ["Upholstery", "Nero Cosmus and Nero Ade Alcantara with Performante trim and Giallo Taurus stitching"],
        ["Seats", "Four seats with electric adjustment, ventilation and massage in front and heating in the rear"],
        ["Steering wheel", "Alcantara sport wheel with a dark chrome bezel, red centre marker and Giallo Taurus stitching"],
        ["Carbon fibre and trim", "Matte carbon package including kick plates and rear console, plus Rosso Efesto interior door handles"],
        ["Floor mats", "Nero Ade mats with leather piping and double stitching"],
        ["Comfort", "Soft-close doors, sunblinds and the Premium Air Quality System"],
      ],
      Technology: [
        ["Audio", "Bang & Olufsen Advanced 3D sound and DAB digital radio"],
        ["Entertainment", "Rear seat entertainment system"],
        ["Driver assistance", "Head-up display and night vision"],
        ["Convenience", "Ambient Light Package and garage door opener"],
      ],
    },
  };
  const $ = (q, p = document) => p.querySelector(q),
    $$ = (q, p = document) => [...p.querySelectorAll(q)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fill text and image slots
  $$("[data-k]").forEach((el) => {
    const v = CONFIG[el.dataset.k];
    if (el.tagName === "IMG") {
      if (el.getAttribute("src") !== v) el.src = v;
      if (el.dataset.k === "car") el.alt = CONFIG.carAlt;
    } else el.textContent = v;
  });
  // Story: first N paragraphs always visible, the rest expand inline
  const st = CONFIG.story,
    para = (a) => a.map((t) => `<p>${t}</p>`).join("");
  $("[data-k=storyTitle]").textContent = st.title;
  $("#pz-story-now").innerHTML = para(st.paragraphs.slice(0, st.preview));
  $("#pz-story-more").innerHTML = para(st.paragraphs.slice(st.preview));
  if (st.paragraphs.length > st.preview) {
    const btn = $("#pz-toggle"),
      more = $("#pz-more"),
      body = $("#pz-story-more");
    btn.hidden = false;
    btn.onclick = () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      more.dataset.open = String(open);
      body.inert = !open;
      btn.firstChild.textContent = open ? "Show less" : "Read the full story";
    };
  }
  // Specs, groups, pins, tabs
  $("#pz-specs").innerHTML = CONFIG.stats.map(([l, v, d, u]) => `<div><dt>${l}</dt><dd><span data-to="${v}" data-dec="${d}">${v.toFixed(d)}</span><small>${u}</small></dd></div>`).join("");
  $("#pz-groups").innerHTML = Object.entries(CONFIG.groups)
    .map(([g, rows]) => `<section><h3>${g}</h3><dl>${rows.map(([t, d]) => `<div><dt>${t}</dt><dd>${d.replace(/&/g, "&amp;")}</dd></div>`).join("")}</dl></section>`)
    .join("");
  const pins = $("#pz-pins"),
    tabs = $("#pz-tabs"),
    detail = $("#pz-detail");
  pins.innerHTML = CONFIG.features
    .map((f, i) => `<button class="pz-pin" style="--x:${f.x}%;--y:${f.y}%;--i:${i}" data-i="${i}" aria-pressed="false" aria-label="${i + 1}. ${f.t}"><span aria-hidden="true">${i + 1}</span></button>`)
    .join("");
  tabs.innerHTML = CONFIG.features.map((f, i) => `<button data-i="${i}" aria-pressed="false">${f.t}</button>`).join("");
  function pick(i) {
    const f = CONFIG.features[i];
    $$("[data-i]", pins)
      .concat($$("[data-i]", tabs))
      .forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.i === i)));
    // Photos live in the main site's /media folder; they hide gracefully if absent.
    detail.innerHTML = `<img src="${f.img}" alt="" loading="lazy" onerror="this.remove()"><div><h3>${f.t}</h3><p>${f.d}</p></div>`;
    if (!reduced)
      detail.animate(
        [
          { opacity: 0, transform: "translateY(6px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 320, easing: "ease-out" },
      );
  }
  [pins, tabs].forEach((g) =>
    g.addEventListener("click", (e) => {
      const b = e.target.closest("[data-i]");
      if (b) pick(+b.dataset.i);
    }),
  );
  pick(0);

  // Falling notes in the cash panel (only run while Cash is selected)
  const notes = ["https://images.clickfunnels.com/8f/ffe34f15754ddd96c0be6e7320108d/note1-optimized.png", "https://images.clickfunnels.com/73/8f8e23ec894d11b801714dfe1e2518/note2.png", "https://images.clickfunnels.com/b8/5fc0a4b0344e1ebcd8fe1f439624bf/note3.png"];
  $("#pz-cash").insertAdjacentHTML(
    "afterbegin",
    [8, 24, 44, 62, 78, 90]
      .map(
        (l, k) =>
          `<img class="pz-note" alt="" loading="lazy" src="${notes[k % 3]}" style="--l:${l}%;--w:${44 + (k % 3) * 10}px;--d:${4.2 + k * 0.4}s;--delay:${-k * 0.8}s;--dx:${k % 2 ? 26 : -26}px;--r:${k % 2 ? 200 : -200}deg">`,
      )
      .join(""),
  );

  // One orchestrated moment: car drives in, then pins appear in sequence
  const stage = $("[data-stage]");
  stage.classList.add("pz-motion");
  new IntersectionObserver(
    ([e], o) => {
      if (e.isIntersecting) {
        stage.classList.add("pz-in");
        o.disconnect();
      }
    },
    { threshold: 0.25 },
  ).observe(stage);

  // Count-up
  const specs = $("#pz-specs");
  new IntersectionObserver(
    ([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      if (reduced) return;
      $$("[data-to]", specs).forEach((el) => {
        const to = +el.dataset.to,
          dec = +el.dataset.dec,
          t0 = performance.now();
        (function step(now) {
          const p = Math.min(1, (now - t0) / 1400);
          el.textContent = (to * (1 - Math.pow(1 - p, 4))).toFixed(dec);
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    },
    { threshold: 0.6 },
  ).observe(specs);

  // Car or cash, synced with the hero .switch buttons if the page has them
  const split = $("#pz-split");
  function choose(prize, fromHero) {
    split.dataset.pick = prize;
    $$(".pz-opt", split).forEach((b) => {
      const on = b.dataset.prize === prize;
      b.setAttribute("aria-pressed", String(on));
      $("i", b).textContent = on ? "Selected" : "Preview";
    });
    if (fromHero) return;
    $(".visual")?.classList.toggle("show-cash", prize === "cash");
    $$(".switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.prize === prize)));
  }
  split.addEventListener("click", (e) => {
    const b = e.target.closest(".pz-opt");
    if (b) choose(b.dataset.prize);
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".switch button");
    if (b && !b.closest(".pz")) choose(b.dataset.prize, true);
  });

  // Falling confetti inside the Urus card. Self-contained (no library): each click runs it for 3 seconds, then it stops.
  (() => {
    const card = $(".pz-opt-car"),
      canvas = $(".pz-confetti", card),
      ctx = canvas.getContext("2d");
    if (!ctx || reduced) return;
    // Your TY-page palette: brand blues plus silvers and greys
    const colors = ["#0476c4", "#0C9FFD", "#3fb8ff", "#7dd3ff", "#1a4d80", "#c8ced4", "#8a9099", "#5a6068"];
    let W = 0,
      H = 0,
      parts = [],
      until = 0,
      visible = false,
      running = false,
      last = 0,
      acc = 0;
    const RUN_MS = 3000,
      live = () => performance.now() < until;
    const rnd = (a, b) => Math.random() * (b - a) + a;
    function size() {
      const r = card.getBoundingClientRect(),
        d = Math.min(devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = W * d;
      canvas.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    new ResizeObserver(size).observe(card);
    size();
    const spawn = (n) => {
      for (let i = 0; i < n; i++)
        parts.push({
          x: rnd(0, W),
          y: rnd(-30, -6),
          w: rnd(6, 11),
          h: rnd(10, 16),
          vy: rnd(1.3, 3),
          vx: rnd(-0.4, 0.4),
          rot: rnd(0, 6.28),
          vr: rnd(-0.12, 0.12),
          sw: rnd(0, 6.28),
          c: colors[(Math.random() * colors.length) | 0],
        });
    };
    function frame(t) {
      const dt = Math.min(t - (last || t), 50);
      last = t;
      ctx.clearRect(0, 0, W, H);
      if (live() && visible && !document.hidden) {
        acc += dt;
        while (acc > 150) {
          spawn(3);
          acc -= 150;
        }
      }
      parts = parts.filter((p) => p.y < H + 24);
      for (const p of parts) {
        p.y += (p.vy * dt) / 16;
        p.x += ((p.vx + Math.sin(p.sw) * 0.5) * dt) / 16;
        p.rot += p.vr;
        p.sw += 0.05;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.sw));
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if ((live() && visible) || parts.length) requestAnimationFrame(frame);
      else {
        running = false;
        last = 0;
      }
    }
    const kick = () => {
      if (!running && live() && visible) {
        running = true;
        requestAnimationFrame(frame);
      }
    };
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    }).observe(card);
    card.addEventListener("click", () => {
      until = performance.now() + RUN_MS;
      kick();
    });
    $(".pz-opt-cash").addEventListener("click", () => {
      until = 0;
    });
  })();

  // Specs dialog: native <dialog> gives focus trap and Esc for free
  const dlg = $("#pz-dialog");
  $("#pz-open").onclick = () => {
    dlg.showModal();
    dlg.scrollTop = 0;
  };
  $("#pz-close").onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => {
    const r = dlg.getBoundingClientRect();
    if (e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dlg.close();
  });
})();
