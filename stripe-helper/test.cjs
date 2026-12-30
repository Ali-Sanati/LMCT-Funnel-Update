// Run with Playwright Core and Chromium for Testing. All requests are intercepted.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const path = require("node:path");
const dir = path.join(__dirname, "extension");
const plans = require("node:vm").runInNewContext(
  require("node:fs").readFileSync(path.join(dir,"plans.js"),"utf8") + "\njanuaryPlans"
);
const ids = plans.flatMap(([, ...values]) => values);
assert.equal(plans.length,12);
assert.equal(new Set(ids).size,27);
(async () => {
  const ctx = await chromium.launchPersistentContext("", {
    executablePath:process.env.TEST_CHROMIUM, channel:"chromium", headless:true,
    args:["--disable-extensions-except="+dir,"--load-extension="+dir]
  });
  try {
    const page = await ctx.newPage();
    page.setDefaultTimeout(3500);
    await ctx.route("**/*", route => route.fulfill({contentType:"text/html",body:`
      <form onsubmit="event.preventDefault(); window.submitted=true">
      <div class="ui dropdown"><select id="product_stripe_plan" name="plan">
      <option value="other">Unknown</option>
      ${ids.map(id=>'<option value="'+id+'">Duplicate label</option>').join("")}
      </select><div class="menu" hidden></div></div></form>
      <script>
      const select=document.querySelector("select");
      for(const o of select.options){
        const item=document.createElement("div");
        item.className="item"; item.dataset.value=o.value;
        item.onclick=()=>{select.value=o.value;select.dispatchEvent(new Event("change",{bubbles:true}))};
        document.querySelector(".menu").append(item);
      }
      </script>`}));
    await page.goto("https://adrianjportelli-app.clickfunnels.com/funnel_steps/1/products/2/details/edit");
    const button = page.locator("#lmct-plan-helper button");
    const select = page.locator("select");
    await page.getByText("Unmapped Stripe plan").waitFor();
    assert.equal(await button.isVisible(),false);
    for(const [,target,...old] of plans) for(const value of old){
      await select.selectOption(value);
      await page.getByText(value,{exact:true}).waitFor();
      await button.click();
      assert.equal(await select.inputValue(),target);
      await page.getByText("Undo selection").click();
      assert.equal(await select.inputValue(),value);
    }
    await select.selectOption(ids[0]);
    await page.getByText("The January ID is already selected.").waitFor();
    assert.equal(await button.isVisible(),false);
    await select.selectOption(ids[1]);
    await select.evaluate(s=>s.options[1].remove());
    await page.getByText(/Plan missing/).waitFor();
    assert.equal(await button.isVisible(),false);
    assert.ok(!await page.evaluate(()=>window.submitted));
    console.log("Passed 15 replacements and undos, unknown, already updated, missing target and no submit.");
  } finally {await ctx.close()}
})();
