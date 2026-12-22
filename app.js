const STRIPE_LINKS = {
  monthly: {
    Starter: "https://buy.stripe.com/6oU14mdwga9466q84CeUU00",
    Growth: "https://buy.stripe.com/3cI14mgIs3KG0M63OmeUU01",
    Pro: "https://buy.stripe.com/9B69AS2RC0yubqKdoWeUU03"
  },
  annual: {
    Starter: "https://buy.stripe.com/eVq3cu3VGchc9iC70yeUU05",
    Growth: "https://buy.stripe.com/eVqcN477SepkeCW1GeeUU04",
    Pro: "https://buy.stripe.com/eVq14m1NygxsfH084CeUU07"
  }
};

const PLANS = [
  { name:"Starter", monthly:29, annual:23, episodes:"4 episodes/month, up to 40 clips", features:["Viral Score + Sales Score","Captions in 1 language","Your logo, colors and font","Hook, title and post copy"] },
  { name:"Growth", monthly:59, annual:47, episodes:"10 episodes/month, up to 100 clips", features:["Everything in Starter","English, Spanish and Portuguese","Sales call to action on every clip","Priority rendering queue"], popular:true },
  { name:"Pro", monthly:99, annual:79, episodes:"25 episodes/month, up to 250 clips", features:["Everything in Growth","3 team users","Unlimited brand templates","Priority support"] }
];

let billingPeriod = "monthly";

function renderPricing() {
  const grid = document.getElementById("pricingGrid");
  if (!grid) return;
  grid.innerHTML = PLANS.map(plan => {
    const price = plan[billingPeriod];
    const link = STRIPE_LINKS[billingPeriod][plan.name];
    return `<article class="price-card ${plan.popular ? "popular" : ""}">
      ${plan.popular ? '<div class="popular-badge">MOST POPULAR</div>' : ""}
      <h3>${plan.name}</h3>
      <div class="price">$${price}<small> / month</small></div>
      <p class="price-caption">${billingPeriod === "annual" ? "Billed annually · " : ""}${plan.episodes}</p>
      <ul>${plan.features.map(item => `<li>${item}</li>`).join("")}</ul>
      <a class="button" href="${link}" target="_blank" rel="noopener noreferrer">Start with ${plan.name} →</a>
    </article>`;
  }).join("");
}

function setBilling(period) {
  billingPeriod = period;
  document.getElementById("monthlyToggle").classList.toggle("selected", period === "monthly");
  document.getElementById("annualToggle").classList.toggle("selected", period === "annual");
  renderPricing();
}

document.getElementById("monthlyToggle")?.addEventListener("click", () => setBilling("monthly"));
document.getElementById("annualToggle")?.addEventListener("click", () => setBilling("annual"));

const workflow = document.getElementById("workflowScreen");
const stepIds = ["step1","step2","step3","step4"];
function setStep(active) {
  stepIds.forEach((id, index) => document.getElementById(id)?.classList.toggle("active", index + 1 === active));
}
function showProcessing() {
  setStep(2);
  workflow.innerHTML = `<div class="workflow-intro"><span class="mini-kicker">DEMO PREVIEW</span><h3>Finding your best moments...</h3><p>This is a visual simulation. Connect a processing backend to analyze real videos.</p></div>
    <div class="progress-track"><span id="progressBar"></span></div>
    <div class="processing-list"><p>✓ Preparing video link</p><p>✓ Detecting potential highlights</p><p>○ Generating word-level captions</p><p>○ Preparing vertical previews</p></div>`;
  const bar = document.getElementById("progressBar");
  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(progress + 13, 100);
    if (bar) bar.style.width = progress + "%";
    if (progress >= 100) {
      clearInterval(timer);
      showEditor();
    }
  }, 160);
}
function showEditor() {
  setStep(3);
  workflow.innerHTML = `<div class="workflow-intro"><span class="mini-kicker">CLIP EDITOR · DEMO</span><h3>Your strongest moment</h3><p>Preview the style of a captioned vertical clip.</p></div>
    <div class="editor-preview"><div class="fake-phone"><span class="fake-subtitle">THE REAL REASON<br>CLIENTS DON'T BUY</span><span class="fake-caption">YOU NEED A SYSTEM</span></div>
    <div class="editor-details"><h3>Clip #02 · Sales insight</h3><p><b>Viral score</b> <span class="lime-text">91 / 100</span></p><p><b>Sales score</b> <span class="lime-text">94 / 100</span></p><p><b>Suggested hook</b><br>The real reason clients don't buy</p><button class="button" id="previewReady">See finished clips →</button></div></div>`;
  document.getElementById("previewReady")?.addEventListener("click", showReady);
}
function showReady() {
  setStep(4);
  workflow.innerHTML = `<div class="workflow-intro"><span class="mini-kicker">DEMO COMPLETE</span><h3>Your clips are ready to review.</h3><p>Example output only — no video file has been rendered.</p></div>
    <div class="ready-demo">${["Stop posting content nobody wants","The real reason clients don't buy","Here's what I do different"].map((title,i)=>`<div class="ready-item"><span>A${[93,91,89][i]}</span><b>${title}</b><small>Vertical clip · 0:${[17,15,16][i]}</small></div>`).join("")}</div>
    <button class="button" id="restartDemo">Try another preview →</button>`;
  document.getElementById("restartDemo")?.addEventListener("click", showStart);
}
function showStart() {
  setStep(1);
  workflow.innerHTML = `<div class="workflow-intro"><span class="mini-kicker">NEW PROJECT</span><h3>Turn your episode into clips</h3><p>Paste a public YouTube link to preview the workflow.</p></div>
    <form id="demoForm" class="demo-form"><label for="demoUrl">Video URL</label><input id="demoUrl" type="url" placeholder="https://youtube.com/watch?v=..." required><div class="demo-options"><label>Goal<select><option>Go viral &amp; sell</option><option>Go viral</option><option>Sell more</option></select></label><label>Language<select><option>Spanish</option><option>English</option><option>Portuguese</option></select></label></div><button class="button" type="submit">Create my clips →</button><p class="fine-print">Interactive product preview only — no video is uploaded or processed.</p></form>`;
  document.getElementById("demoForm")?.addEventListener("submit", event => { event.preventDefault(); showProcessing(); });
}
document.getElementById("demoForm")?.addEventListener("submit", event => { event.preventDefault(); showProcessing(); });

document.getElementById("heroForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const url = document.getElementById("videoUrl").value.trim();
  document.getElementById("demoUrl").value = url;
  document.getElementById("product").scrollIntoView({ behavior:"smooth" });
  showProcessing();
});

document.getElementById("copyReferral")?.addEventListener("click", async event => {
  const button = event.currentTarget;
  const referral = `${location.origin}${location.pathname}#start`;
  try {
    await navigator.clipboard.writeText(referral);
    button.textContent = "Link copied ✓";
  } catch {
    button.textContent = "Copy unavailable in this browser";
  }
});

document.getElementById("leadForm")?.addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formStatus").textContent = "The form is a front-end demo. Connect Formspree or your own API before launch; no information was sent.";
});

document.getElementById("mobileMenu")?.addEventListener("click", () => {
  document.querySelector(".main-nav")?.classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => document.querySelector(".main-nav")?.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

renderPricing();
