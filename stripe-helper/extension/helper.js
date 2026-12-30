(() => {
  const host = document.createElement("div");
  host.id = "lmct-plan-helper";
  const root = host.attachShadow({mode: "open"});
  root.innerHTML = `
    <style>
      :host{display:block;clear:both;margin:14px 0;text-align:left}
      section{font:14px/1.5 system-ui;color:#18263c;background:#f5f8ff;border:1px solid #cbd9ee;border-radius:12px;padding:16px}
      small{font-weight:700;color:#465e85;letter-spacing:1px}
      strong{display:block;font-size:17px;margin:4px 0 10px}
      main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:8px}
      article{background:white;border:1px solid #dce4ef;border-radius:7px;padding:10px}
      article+article{background:#e3f7ef;color:#08543e}
      code{display:block;font:13px/1.7 Consolas,monospace;overflow-wrap:anywhere;user-select:all}
      p{margin:10px 0 0}
      button{background:#184bb5;color:white;border:0;border-radius:7px;font:600 14px system-ui;padding:10px 16px;cursor:pointer;margin-top:12px}
      button:hover{background:#123884}
    </style>
    <section aria-label="Stripe plan helper">
      <small>LMCT+ &nbsp; / &nbsp; JANUARY 2027</small>
      <strong></strong><main></main><p role="status"></p>
      <button type="button"></button>
    </section>`;
  const $ = selector => root.querySelector(selector);
  const button = $("button");
  let field, undo, action, signature, message = "";
  function option(id) {
    const matches = Array.from(field.options).filter(o => o.value === id);
    return matches.length === 1 && !matches[0].matches(":disabled") ? matches[0] : null;
  }
  function card(title, id) {
    const box = document.createElement("article");
    const code = document.createElement("code");
    code.textContent = id || "No selection";
    box.append(title, code, option(id)?.text || "");
    $("main").append(box);
  }
  function refresh() {
    const fields = document.querySelectorAll("select#product_stripe_plan");
    const next = fields.length === 1 && !fields[0].multiple ? fields[0] : null;
    if (field !== next) {
      host.remove();
      field = next;
      undo = signature = null;
      message = "";
    }
    if (!field) return;
    const anchor = field.closest(".ui.dropdown") || field;
    if (anchor.nextElementSibling !== host) anchor.after(host);
    const current = field.value;
    const plan = januaryPlans.find(([,id,...old]) => current === id || old.includes(current));
    const [name, target] = plan || [];
    if (undo && current !== undo.to) undo = null;
    const updated = current === target;
    const destination = updated ? undo?.from : target;
    const allowed = !!(destination && option(destination) && option(current) && !field.matches(":disabled") && !anchor.classList.contains("disabled"));
    const state = JSON.stringify([current, destination, allowed, location.href, option(current)?.text, option(target)?.text]);
    if (signature === state) return;
    signature = state;
    action = allowed ? {current, destination, updated, field, url: location.href} : null;
    $("strong").textContent = name || "Unmapped Stripe plan";
    $("main").replaceChildren();
    if (undo) card("Previous selection", undo.from);
    card(updated ? "January plan selected" : "Current selection", current);
    if (plan && !updated) card("January replacement", target);
    $("p").textContent = message || (!plan ? "No exact match. Check the plan manually."
      : updated ? "The January ID is already selected."
      : allowed ? "For use from 1 January 2027. Review before saving in ClickFunnels."
      : "Plan missing, duplicated or disabled. Check the dropdown before saving.");
    message = "";
    button.hidden = !action;
    button.textContent = updated ? "Undo selection" : "Select January plan";
  }
  button.addEventListener("click", event => {
    if (!event.isTrusted || !action) return;
    const pending = action;
    refresh();
    if (pending !== action || pending.field !== field || pending.url !== location.href) return;
    const {current, destination, updated} = pending;
    const menu = field.closest(".ui.dropdown");
    const item = menu?.querySelector('.menu .item[data-value="' + destination + '"]');
    if (item && !item.classList.contains("disabled")) {
      item.click();
    } else if (!menu) {
      field.value = destination;
      field.dispatchEvent(new Event("input", {bubbles:true}));
      field.dispatchEvent(new Event("change", {bubbles:true}));
    }
    if (field.value === destination) {
      undo = updated ? null : {from:current, to:destination};
      message = updated ? "Previous selection restored." : "Selected, unsaved. Review and click Save and Close in ClickFunnels.";
    } else {
      message = "Could not verify the change. Check the Stripe Plan field before saving.";
    }
    signature = null;
    refresh();
  });
  refresh();
  // ClickFunnels can rebuild the menu or change the select value without a DOM event.
  setInterval(refresh, 500);
})();
