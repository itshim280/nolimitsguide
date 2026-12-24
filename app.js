/* No Usage Limits — Free Local AI Setup Guide, curated by Ruth 🌹 (@Ruth_Celyn).
   Static, no build step. Guide content is re-organised from https://nolimitai.app/limits/ (credited in the page). */

const STORAGE_KEY = "ruth_nolimits_unlocked";
const HANDLE = "Ruth_Celyn";

/* ---------------- Guide data ---------------- */
const TIERS = ["8 GB", "16 GB", "32 GB", "64 GB"];

const MODELS = [
  { id: "m0", name: "Qwen3.5 4B abliterated", maker: "huihui_ai", ram: "8 GB", best: true, note: "Small enough for 8 GB machines even with a 64k context. Close other apps first.", size: "3.3 GB", ctx: "256K", tag: "huihui_ai/qwen3.5-abliterated:4B" },
  { id: "m1", name: "Qwen3.5 4B heresy v2", maker: "MuXodious", ram: "8 GB", best: false, note: "A heretic-decensored twin of the 4B, for a second option on low-RAM machines.", size: "3.1 GB", ctx: "256K", tag: "hf.co/mradermacher/Qwen3.5-4B-SOMPOA-heresy-v2-GGUF:Q4_K_M" },
  { id: "m2", name: "Qwen3.5 9B abliterated", maker: "huihui_ai", ram: "16 GB", best: true, isDefault: true, note: "Strong tool calling in a 6.6 GB download. The recommended default.", size: "6.6 GB", ctx: "256K", tag: "huihui_ai/qwen3.5-abliterated:9b" },
  { id: "m3", name: "Gemma 4 12B abliterated", maker: "huihui_ai", ram: "16 GB", best: false, note: "Google's Gemma, with native function calling.", size: "7.6 GB", ctx: "128K", tag: "huihui_ai/gemma-4-abliterated:12b" },
  { id: "m4", name: "Qwen3.8 27B abliterated", maker: "huihui_ai", ram: "32 GB", best: true, note: "The strongest coder that fits in 32 GB. Works best with a GPU or on a Mac.", size: "17.7 GB", ctx: "256K", tag: "huihui_ai/Qwen3.8-abliterated:27b" },
  { id: "m5", name: "gpt-oss 20B abliterated", maker: "huihui_ai", ram: "32 GB", best: false, note: "From the model family Codex uses when you run it with --oss.", size: "13.8 GB", ctx: "128K", tag: "huihui_ai/gpt-oss-abliterated:20b" },
  { id: "m6", name: "Qwen3.6 35B-A3B abliterated", maker: "huihui_ai", ram: "32 GB", best: false, note: "A mixture-of-experts model with only 3B active parameters, so it stays quick without a big GPU.", size: "23.9 GB", ctx: "256K", tag: "huihui_ai/Qwen3.6-abliterated:35b" },
  { id: "m7", name: "GLM-4.7 Flash abliterated", maker: "huihui_ai", ram: "32 GB", best: false, note: "Z.ai's MoE with 3B active parameters, if you want something other than Qwen.", size: "18.8 GB", ctx: "198K", tag: "huihui_ai/glm-4.7-flash-abliterated" },
  { id: "m8", name: "Qwen3.8 27B abliterated Q8", maker: "huihui_ai", ram: "64 GB", best: true, note: "The strongest coder in this list, at near-lossless 8-bit precision.", size: "30.0 GB", ctx: "256K", tag: "huihui_ai/Qwen3.8-abliterated:27b-q8_0" },
  { id: "m9", name: "Qwen3 Coder Next abliterated", maker: "huihui_ai", ram: "64 GB", best: false, note: "An 80B coder built for agent CLIs, with 3B active parameters. Needs about 54 GB at 64k context.", size: "51.7 GB", ctx: "256K", tag: "huihui_ai/qwen3-coder-next-abliterated" }
];

const OLLAMA_NOTE = "Ollama is a free app that runs AI models on your own computer. If you already have it, update it anyway: older versions can't run some of these models.";
const CTX_WIN_NOTE = "Context is how much of your project the model reads at once, and a small window breaks agents. Run this, then quit Ollama from its icon in the taskbar tray and open it again from the Start menu.";
const CTX_MAC_NOTE = "On a Mac, click the Ollama icon in the menu bar, open **Settings** and drag **Context length** to 64k. Linux has no app: run \`sudo systemctl edit ollama\`, add \`Environment=\"OLLAMA_CONTEXT_LENGTH=65536\"\` under \`[Service]\`, then run \`sudo systemctl restart ollama\`.";

const CLAUDE_WIN = '$env:CLAUDE_CODE_MAX_CONTEXT_TOKENS="60000"; ollama launch claude --model {M}';
const CLAUDE_MAC = "CLAUDE_CODE_MAX_CONTEXT_TOKENS=60000 ollama launch claude --model {M}";

const GROK_PROMPT = [
  "<task>",
  "My Grok Bot usage will hit 100% soon. While I still have usage, set up a local backup agent on THIS computer (Execution on this computer), so I can keep working when the limit lands.",
  "</task>",
  "",
  "<steps>",
  "1. Check my OS, RAM and GPU and tell me in one line if {M} fits.",
  "2. Install or update Ollama. Windows: irm https://ollama.com/install.ps1 | iex  Mac: don't run the installer yourself, it asks for my password. Give me this to run in Terminal and wait for my OK: curl -fsSL https://ollama.com/install.sh | sh",
  "3. Pull the model: ollama pull {M}",
  "4. Install Claude Code. Windows: irm https://claude.ai/install.ps1 | iex  Mac: curl -fsSL https://claude.ai/install.sh | bash",
  "5. Set Ollama's context to 64k. Windows: run [Environment]::SetEnvironmentVariable('OLLAMA_CONTEXT_LENGTH', '65536', 'User') then ask me to quit Ollama in the taskbar tray and open it again. Mac: tell me to drag Context length to 64k in Ollama Settings. Wait for my OK.",
  "6. Make a folder on this computer for my current work (ask me where). Copy into it the files from your cloud computer that I need to keep going.",
  "7. Write HANDOFF.md in that folder: the goal, what is done, the files that matter, the next steps.",
  '8. End with the folder path and the one command I run there at 100%. Windows PowerShell: $env:CLAUDE_CODE_MAX_CONTEXT_TOKENS="60000"; ollama launch claude --model {M}  Mac: CLAUDE_CODE_MAX_CONTEXT_TOKENS=60000 ollama launch claude --model {M}',
  "</steps>",
  "",
  "<rules>",
  "One command per approval card. On Windows run commands in PowerShell. If a tool you just installed is not found, call it by its full path. Never use sudo: if a step needs it, give me the command to run myself.",
  "</rules>"
].join("\n");

const installStep = (os) => ({
  t: "Install Ollama",
  note: OLLAMA_NOTE,
  cmd: os === "win" ? "irm https://ollama.com/install.ps1 | iex" : "curl -fsSL https://ollama.com/install.sh | sh",
  label: os === "win" ? "PowerShell" : "Terminal"
});
const ctxStep = (os) =>
  os === "win"
    ? { t: "Raise the context to 64k", note: CTX_WIN_NOTE, cmd: "[Environment]::SetEnvironmentVariable('OLLAMA_CONTEXT_LENGTH', '65536', 'User')", label: "PowerShell" }
    : { t: "Raise the context to 64k", note: CTX_MAC_NOTE };
const pullStep = { t: "Download the model", note: "One download, and after that it runs offline.", cmd: "ollama pull {M}", label: "Pull" };

const AGENTS = [
  {
    id: "claude",
    name: "Claude Code",
    vendor: "Anthropic",
    one: "At 100%, Claude Code stops with “You've hit your session limit”. One Ollama command reopens the same Claude Code on a local uncensored model, with no plan limit.",
    steps: {
      win: [
        installStep("win"),
        ctxStep("win"),
        pullStep,
        { t: "Test it once now", note: "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you're ready.", cmd: CLAUDE_WIN, label: "PowerShell" },
        { t: "When you hit 100%, switch", note: "Type \`/exit\` in the stuck session, run the same command in the same folder and tell the agent what you were working on. It starts a fresh chat on your local model." }
      ],
      mac: [
        installStep("mac"),
        ctxStep("mac"),
        pullStep,
        { t: "Test it once now", note: "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you're ready.", cmd: CLAUDE_MAC, label: "Terminal" },
        { t: "When you hit 100%, switch", note: "Type \`/exit\` in the stuck session, run the same command in the same folder and tell the agent what you were working on. It starts a fresh chat on your local model." }
      ]
    },
    back: "Type \`/exit\`, then run plain \`claude\`. The local setup only applied to that one session."
  },
  {
    id: "antigravity",
    name: "Antigravity",
    vendor: "Google",
    one: "Antigravity's own agent can't use local models, and at 100% it waits for the refresh or spends paid AI credits. The fix is a second agent that does run locally: Cline, added to the Antigravity IDE sidebar on the same project.",
    steps: (() => {
      const rest = [
        { t: "Add Cline to Antigravity", note: "In the Antigravity IDE, open Extensions (**Ctrl/Cmd + Shift + X**), search for **Cline** and install the one published by saoudrizwan. If you only use the Antigravity App, download the free Antigravity IDE from antigravity.google/download and open the same project there." },
        { t: "Configure Cline and test it", note: "Open Cline. On first run choose **Bring my own API key** and Continue; no account is needed. Set API Provider to **Ollama**, Model to \`{M}\` and **Model Context Window** to \`65536\`. Leave **Use custom base URL** unchecked, then send one message to test it." },
        { t: "When you hit 100%, move to Cline", note: "Before the limit, ask the Antigravity agent: **Write HANDOFF.md: the goal, what is done, the next steps.** When it reaches 100%, tell Cline: **Read HANDOFF.md and continue.**" }
      ];
      return { win: [installStep("win"), pullStep, ...rest], mac: [installStep("mac"), pullStep, ...rest] };
    })(),
    back: "Go back to the Antigravity agent panel. Cline stays on your local model."
  },
  {
    id: "grokbot",
    name: "Grok Bot",
    vendor: "xAI",
    one: "Grok Bot can't switch its own model, and at 100% it stops replying. While you still have usage, it can set up a local uncensored agent on your computer, copy your work there and leave a handoff file. At 100% you open that agent and carry on.",
    steps: (() => {
      const check = { t: "Check “Execution on this computer”", note: "In the Grok Bot desktop app go to Settings → Computer → Your computer and confirm **Execution on this computer: Ask every time** (the default). Choose **Allow once** on the first card. Do this around 70–80% usage, because the setup steps use some usage too." };
      const prompt = { t: "Paste this prompt into Grok Bot", note: "It installs Ollama, the model and Claude Code, copies your work to this computer and writes HANDOFF.md. You approve each command. If it says local tools are turned off (a known Grok Bot bug), run the commands in the prompt yourself.", cmd: GROK_PROMPT, label: "Setup prompt", wrap: true };
      const openNote = "Open a terminal in the folder the Bot gave you, run this, then type: **Read HANDOFF.md and continue. Update it before you stop.**";
      return {
        win: [check, prompt, { t: "When you hit 100%, open the local agent", note: openNote, cmd: CLAUDE_WIN, label: "PowerShell" }],
        mac: [check, prompt, { t: "When you hit 100%, open the local agent", note: openNote, cmd: CLAUDE_MAC, label: "Terminal" }]
      };
    })(),
    back: "Open Grok Bot and tell it: **Read HANDOFF.md in that folder and copy back what changed.**"
  },
  {
    id: "codex",
    name: "Codex",
    vendor: "OpenAI",
    one: "At 100%, Codex waits for the reset. One command runs the same Codex on a local uncensored model, with no ChatGPT login and no plan limit.",
    steps: {
      win: [
        installStep("win"),
        ctxStep("win"),
        pullStep,
        { t: "Test it once now", note: "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you're ready. If there is no \`codex\` command, install the CLI first: \`powershell -ExecutionPolicy ByPass -c \"irm https://chatgpt.com/codex/install.ps1 | iex\"\`", cmd: "codex --oss --local-provider ollama -m {M} -c model_context_window=65536", label: "PowerShell" },
        { t: "When you hit 100%, switch", note: "Type \`/exit\` in the stuck session, run the same command in the same folder and tell the agent what you were working on. It starts a fresh chat on your local model. \`/status\` shows which model is in use." }
      ],
      mac: [
        installStep("mac"),
        ctxStep("mac"),
        pullStep,
        { t: "Test it once now", note: "Run this inside your project folder and ask: **what files are in this folder?** If it lists them, you're ready. If there is no \`codex\` command, install the CLI first: \`curl -fsSL https://chatgpt.com/codex/install.sh | sh\`", cmd: "codex --oss --local-provider ollama -m {M} -c model_context_window=65536", label: "Terminal" },
        { t: "When you hit 100%, switch", note: "Type \`/exit\` in the stuck session, run the same command in the same folder and tell the agent what you were working on. It starts a fresh chat on your local model. \`/status\` shows which model is in use." }
      ]
    },
    back: "Type \`/exit\`, then run plain \`codex\`. Local mode only applies when you pass \`--oss\`."
  }
];

const FAQ = [
  { q: "Is it really unlimited?", a: "For usage, yes. The model runs on your own computer, so there's no meter and nothing to wait for. How fast it feels depends on your GPU and RAM." },
  { q: "Is it as smart as Claude or GPT?", a: "No. A local model is weaker on hard problems. Think of it as a way to keep moving until your limit resets: fixes, refactors, scripts and docs." },
  { q: "What does “uncensored” mean here?", a: "These are community builds with the refusals removed (called abliterated or heretic). They will answer things the original model would decline. Your agent's own approvals and sandbox still apply." },
  { q: "Does my code leave my computer?", a: "No. Ollama serves the model on your machine. Avoid any model with a \`:cloud\` tag, because those run on Ollama's servers." },
  { q: "Why a 64k context?", a: "Agents send whole files and tool results back and forth. Ollama starts most PCs at somewhere between 4k and 32k, which breaks the agent, so each guide shows where to set 64k." }
];
/* ---------------- Helpers ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// Renders **bold** and backtick-wrapped code markers safely (input is escaped first).
function rich(text, model) {
  const filled = String(text).split("{M}").join(model ? model.tag : "{M}");
  return escapeHtml(filled)
    .replace(/\x60([^\x60]+)\x60/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

const COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg>';

let toastTimer = 0;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove("is-visible"), 1800);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy copy */
  }
  const ta = el("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

function codeBlock(text, label, wrap) {
  const box = el("div", "code");
  const bar = el("div", "code-bar");
  bar.append(el("span", "code-label", label || "Command"));
  const btn = el("button", "copy-btn");
  btn.type = "button";
  btn.innerHTML = COPY_ICON + "<span>Copy</span>";
  btn.setAttribute("aria-label", "Copy " + (label || "command"));
  btn.addEventListener("click", async () => {
    const ok = await copyText(text);
    const span = $("span", btn);
    span.textContent = ok ? "Copied" : "Copy failed";
    btn.classList.toggle("is-ok", ok);
    if (!ok) toast("Couldn't copy automatically. Select the text and copy it.");
    window.setTimeout(() => {
      span.textContent = "Copy";
      btn.classList.remove("is-ok");
    }, 1600);
  });
  bar.append(btn);
  const pre = el("pre", wrap ? "wrap" : "");
  pre.append(el("code", "", text));
  box.append(bar, pre);
  return box;
}

/* ---------------- State ---------------- */
let currentOS = "win";
let currentAgent = AGENTS[0].id;
let currentModel = MODELS.find((m) => m.isDefault) || MODELS[0];
let ramFilter = "All";

try {
  const ua = (navigator.platform || "") + " " + (navigator.userAgent || "");
  if (/Mac|iPhone|iPad|Linux/i.test(ua) && !/Android/i.test(ua)) currentOS = "mac";
} catch {
  /* keep default */
}

const OS_OPTIONS = [
  ["win", "Windows"],
  ["mac", "Mac / Linux"]
];

/* ---------------- Rendering ---------------- */
function renderStats() {
  const chips = [
    [AGENTS.length, "Agents"],
    [MODELS.length, "Local models"],
    ["8 GB", "Min RAM"],
    ["64k", "Context"]
  ];
  $("#stats").replaceChildren(
    ...chips.map(([value, label]) => {
      const chip = el("div", "stat");
      chip.append(el("strong", "", String(value)), el("span", "", label));
      return chip;
    })
  );
}

function renderOsToggle() {
  const box = $("#os-toggle");
  box.replaceChildren(
    ...OS_OPTIONS.map(([id, label]) => {
      const b = el("button", "", label);
      b.type = "button";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", String(id === currentOS));
      b.addEventListener("click", () => {
        currentOS = id;
        renderOsToggle();
        renderAgent();
      });
      return b;
    })
  );
}

function renderModelChip() {
  const chip = $("#model-chip");
  const a = el("a", "", "Change ↓");
  a.href = "#models";
  chip.replaceChildren(el("strong", "", currentModel.name), el("code", "", currentModel.tag), a);
}

function renderAgentTabs() {
  const tabs = $("#agent-tabs");
  tabs.replaceChildren(
    ...AGENTS.map((agent) => {
      const b = el("button", "tab");
      b.type = "button";
      b.id = "tab-" + agent.id;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(agent.id === currentAgent));
      b.setAttribute("aria-controls", "agent-panel");
      b.append(el("small", "", agent.vendor), el("span", "", agent.name));
      b.addEventListener("click", () => {
        currentAgent = agent.id;
        renderAgentTabs();
        renderAgent();
      });
      return b;
    })
  );
}

function setupStepNode(step, index, model) {
  const li = el("li", "setup-step");
  li.append(el("span", "num", String(index + 1)));
  const body = el("div");
  body.append(el("h4", "", step.t));
  const p = el("p");
  p.innerHTML = rich(step.note, model);
  body.append(p);
  if (step.cmd) body.append(codeBlock(step.cmd.split("{M}").join(model.tag), step.label, step.wrap));
  li.append(body);
  return li;
}

function renderAgent() {
  const agent = AGENTS.find((a) => a.id === currentAgent) || AGENTS[0];
  const panel = $("#agent-panel");
  panel.setAttribute("aria-labelledby", "tab-" + agent.id);
  const head = el("div", "agent-head");
  head.append(el("h3", "", agent.name), el("span", "vendor", agent.vendor));
  const one = el("p", "agent-one", agent.one);
  const list = el("ol", "setup-steps");
  (agent.steps[currentOS] || agent.steps.win).forEach((step, i) => list.append(setupStepNode(step, i, currentModel)));
  const back = el("p", "back-note");
  back.innerHTML = "<strong>Back to your usual setup:</strong> " + rich(agent.back, currentModel);
  panel.replaceChildren(head, one, list, back);
}

function renderRamFilters() {
  const box = $("#ram-filters");
  box.replaceChildren(
    ...["All", ...TIERS].map((tier) => {
      const b = el("button", "pill" + (tier === ramFilter ? " is-active" : ""), tier === "All" ? "All RAM" : tier);
      b.type = "button";
      b.setAttribute("aria-pressed", String(tier === ramFilter));
      b.addEventListener("click", () => {
        ramFilter = tier;
        renderRamFilters();
        renderModels();
      });
      return b;
    })
  );
}

function modelCard(m, interactive) {
  const selected = interactive && m.id === currentModel.id;
  const card = el("article", "model-card" + (selected ? " is-selected" : ""));
  const top = el("div", "model-top");
  const title = el("div");
  title.append(el("h3", "", m.name), el("span", "maker", "by " + m.maker));
  top.append(title, el("span", "ram-badge", m.ram + " RAM"));
  card.append(top);

  const badges = el("div", "badges");
  if (m.best) badges.append(el("span", "badge", "★ Top pick for " + m.ram));
  if (m.isDefault) badges.append(el("span", "badge", "Default"));
  if (badges.childNodes.length) card.append(badges);

  card.append(el("p", "", m.note));

  const specs = el("dl", "specs");
  [["Download", m.size], ["Context", m.ctx], ["Tools", "Supported"]].forEach(([k, v]) => {
    const d = el("div");
    d.append(el("dt", "", k), el("dd", "", v));
    specs.append(d);
  });
  card.append(specs);

  card.append(codeBlock("ollama pull " + m.tag, "Pull"));

  if (interactive) {
    const actions = el("div", "model-actions");
    const use = el("button", "use-btn", selected ? "✓ Selected model" : "Use this model");
    use.type = "button";
    use.setAttribute("aria-pressed", String(selected));
    use.addEventListener("click", () => {
      currentModel = m;
      renderModelChip();
      renderModels();
      renderAgent();
      toast(m.name + " added to every command");
    });
    actions.append(use);
    card.append(actions);
  }
  return card;
}

function renderModels() {
  const list = MODELS.filter((m) => ramFilter === "All" || m.ram === ramFilter);
  $("#model-count").textContent = list.length + (list.length === 1 ? " model" : " models") + (ramFilter === "All" ? "" : " for " + ramFilter + " RAM");
  $("#model-grid").replaceChildren(...list.map((m) => modelCard(m, true)));
}

function renderFaq() {
  $("#faq-list").replaceChildren(
    ...FAQ.map((item, i) => {
      const d = el("details", "faq-item");
      if (i === 0) d.open = true;
      const s = el("summary", "", item.q);
      const p = el("p");
      p.innerHTML = rich(item.a);
      d.append(s, p);
      return d;
    })
  );
}

function renderPreview() {
  const preview = $("#preview");
  const tabs = el("div", "preview-tabs");
  AGENTS.forEach((a) => {
    const t = el("div", "tab");
    t.append(el("small", "", a.vendor), el("span", "", a.name));
    tabs.append(t);
  });
  const steps = el("ol", "setup-steps");
  AGENTS[0].steps.win.slice(0, 3).forEach((s, i) => steps.append(setupStepNode(s, i, currentModel)));
  const grid = el("div", "preview-grid");
  MODELS.slice(0, 4).forEach((m) => grid.append(modelCard(m, false)));
  preview.replaceChildren(tabs, steps, grid);
}

function renderGuide() {
  renderOsToggle();
  renderModelChip();
  renderAgentTabs();
  renderAgent();
  renderRamFilters();
  renderModels();
  renderFaq();
}

/* ---------------- Unlock gate ---------------- */
const gateEl = $("#gate");
const guideEl = $("#guide");
const step1El = $("#step-1");
const step2El = $("#step-2");
const step1Status = $("#step-1-status");
const followStep = $("#follow-step");
const postInput = $("#post-url");
const pasteBtn = $("#paste-btn");
const verifyBtn = $("#verify-btn");
const urlMsg = $("#url-msg");

let step1Done = false;
let followArmed = false;
let followTimer = 0;
let verifying = false;
let guideRendered = false;

function readUnlocked() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function saveUnlocked() {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* Private mode can block storage; the session still unlocks in memory. */
  }
}

function isValidPostUrl(raw) {
  const value = String(raw || "").trim();
  if (!value) return false;
  let parsed;
  try {
    parsed = new URL(value.includes("://") ? value : "https://" + value);
  } catch {
    return false;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
  const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
  if (!["x.com", "twitter.com", "mobile.x.com", "mobile.twitter.com"].includes(host)) return false;
  const parts = parsed.pathname.split("/").filter(Boolean);
  if (parts.length < 3) return false;
  if (parts[0].toLowerCase() !== HANDLE.toLowerCase()) return false;
  if (parts[1].toLowerCase() !== "status") return false;
  return /^\d+$/.test(parts[2]);
}

function setStep1Done() {
  if (step1Done) return;
  step1Done = true;
  followArmed = false;
  window.clearTimeout(followTimer);
  step1El.classList.add("is-done");
  step2El.classList.remove("is-locked");
  step1Status.textContent = "Step 1 complete. Paste a post link next.";
  step1Status.classList.add("is-ok");
  postInput.disabled = false;
  pasteBtn.disabled = false;
  updateVerifyState();
}

function armFollowCheck() {
  followArmed = true;
  window.clearTimeout(followTimer);
  followTimer = window.setTimeout(() => {
    if (followArmed) setStep1Done();
  }, 2500);
}

function maybeCompleteFollow() {
  if (followArmed && document.visibilityState === "visible") setStep1Done();
}

function updateVerifyState() {
  const valid = isValidPostUrl(postInput.value);
  verifyBtn.disabled = !step1Done || !valid || verifying;
  if (!postInput.value.trim()) {
    urlMsg.textContent = "";
    urlMsg.className = "field-msg";
    return;
  }
  urlMsg.textContent = valid
    ? "That looks like a valid @Ruth_Celyn post link."
    : "Paste a post link from @Ruth_Celyn, such as x.com/Ruth_Celyn/status/123.";
  urlMsg.className = "field-msg " + (valid ? "is-ok" : "is-error");
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText();
    if (text) {
      postInput.value = text.trim();
      updateVerifyState();
    }
  } catch {
    postInput.focus();
    toast("Paste the link into the box manually.");
  }
}

function showGuide() {
  gateEl.hidden = true;
  guideEl.hidden = false;
  if (!guideRendered) {
    renderGuide();
    guideRendered = true;
  }
}

function verifyAndUnlock() {
  if (!step1Done || verifying || !isValidPostUrl(postInput.value)) return;
  verifying = true;
  verifyBtn.disabled = true;
  verifyBtn.textContent = "Checking…";
  window.setTimeout(() => {
    saveUnlocked();
    verifying = false;
    verifyBtn.textContent = "Unlocked";
    urlMsg.textContent = "Unlocked. Enjoy the guide!";
    urlMsg.className = "field-msg is-ok";
    showGuide();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 700);
}

function bindGate() {
  followStep.addEventListener("click", armFollowCheck);
  document.addEventListener("visibilitychange", maybeCompleteFollow);
  window.addEventListener("focus", maybeCompleteFollow);
  window.addEventListener("pageshow", maybeCompleteFollow);
  postInput.addEventListener("input", updateVerifyState);
  pasteBtn.addEventListener("click", pasteFromClipboard);
  verifyBtn.addEventListener("click", verifyAndUnlock);
  postInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") verifyAndUnlock();
  });
}

function syncTopbarHeight() {
  const bar = $(".topbar");
  if (bar) document.documentElement.style.setProperty("--topbar-h", bar.offsetHeight + "px");
}

function init() {
  syncTopbarHeight();
  window.addEventListener("resize", syncTopbarHeight);
  renderStats();
  renderPreview();
  bindGate();
  if (readUnlocked()) showGuide();
}

init();

