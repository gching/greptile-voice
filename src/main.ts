import "./style.css";
import heroImg from "./assets/hero.png";

const voiceModes = [
  {
    name: "Warm",
    tempo: "112 wpm",
    label: "Support voice",
    copy: "Soft pauses, lower intensity, and reassuring replies for high-stakes conversations.",
  },
  {
    name: "Sharp",
    tempo: "168 wpm",
    label: "Operator voice",
    copy: "Fast intent capture, crisp summaries, and short answers built for busy teams.",
  },
  {
    name: "Bright",
    tempo: "136 wpm",
    label: "Demo voice",
    copy: "Upbeat phrasing, expressive emphasis, and clean handoffs for product walkthroughs.",
  },
];

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<main class="landing-shell">
  <section class="hero-section" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">Greptile Voice Studio</p>
      <h1 id="hero-title">Make every product voice sound intentional.</h1>
      <p class="hero-description">
        Design how your agent listens, speaks, and hands off context before a real customer ever says hello.
      </p>
      <div class="hero-actions" aria-label="Voice studio calls to action">
        <a href="#voice-lab" class="primary-action">Open signal lab</a>
        <a href="#recipes" class="secondary-action">Browse voice recipes</a>
      </div>
    </div>

    <div class="voice-lab" id="voice-lab" aria-label="Interactive voice signal lab">
      <div class="lab-header">
        <img src="${heroImg}" width="52" height="55" alt="" />
        <div>
          <p>Now tuning</p>
          <strong data-mode-label>${voiceModes[0].label}</strong>
        </div>
      </div>

      <div class="waveform" aria-hidden="true">
        ${Array.from({ length: 28 }, (_, index) => `<span style="--i:${index}"></span>`).join("")}
      </div>

      <div class="transcript-card">
        <span class="status-dot" aria-hidden="true"></span>
        <p data-mode-copy>${voiceModes[0].copy}</p>
      </div>

      <div class="mode-tabs" role="tablist" aria-label="Voice mode">
        ${voiceModes
          .map(
            (mode, index) => `
              <button class="mode-tab${index === 0 ? " active" : ""}" type="button" role="tab" aria-selected="${index === 0}" data-mode-index="${index}">
                <span>${mode.name}</span>
                <small>${mode.tempo}</small>
              </button>
            `,
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="signal-strip" aria-label="Voice quality metrics">
    <div>
      <strong>92%</strong>
      <span>intent confidence</span>
    </div>
    <div>
      <strong>1.8s</strong>
      <span>average handoff</span>
    </div>
    <div>
      <strong>24/7</strong>
      <span>voice coverage</span>
    </div>
  </section>

  <section class="recipes-section" id="recipes" aria-labelledby="recipes-title">
    <div>
      <p class="eyebrow">Voice recipes</p>
      <h2 id="recipes-title">Pick a personality, then let the agent adapt.</h2>
    </div>
    <div class="recipe-grid">
      <article>
        <span>01</span>
        <h3>Discovery Calls</h3>
        <p>Catch intent, objections, sentiment, and next steps without turning the call into a form.</p>
      </article>
      <article>
        <span>02</span>
        <h3>Support Triage</h3>
        <p>Detect urgency, summarize context, and route customers with the right human-readable handoff.</p>
      </article>
      <article>
        <span>03</span>
        <h3>Product Guides</h3>
        <p>Keep explanations concise, paced, and grounded in what the listener has already asked.</p>
      </article>
    </div>
  </section>
</main>
`;

const modeTabs = document.querySelectorAll<HTMLButtonElement>(".mode-tab");
const modeLabel = document.querySelector<HTMLElement>("[data-mode-label]");
const modeCopy = document.querySelector<HTMLElement>("[data-mode-copy]");

modeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedMode = voiceModes[Number(tab.dataset.modeIndex)];

    modeTabs.forEach((modeTab) => {
      modeTab.classList.toggle("active", modeTab === tab);
      modeTab.setAttribute("aria-selected", String(modeTab === tab));
    });

    if (modeLabel && modeCopy && selectedMode) {
      modeLabel.textContent = selectedMode.label;
      modeCopy.textContent = selectedMode.copy;
    }
  });
});
