/* =====================================================================
   PIPELINE DASHBOARD — SIMULATION LOGIC
   No backend. Everything below is fake/simulated in the browser.
   ===================================================================== */

// ---------------------------------------------------------------------
// 1. DATA: the stages of our pipeline, in order.
//    Each stage knows its own log lines and a chance of failing,
//    just like real steps have different reliability.
// ---------------------------------------------------------------------
const STAGES = [
  {
    id: "checkout",
    name: "Checkout",
    duration: 700,
    failChance: 0.02,
    logs: {
      start: ["$ git checkout main", "Fetching repository..."],
      success: ["✓ Checkout complete"],
      fail: ["✕ fatal: could not resolve HEAD"],
    },
  },
  {
    id: "install",
    name: "Install Deps",
    duration: 1200,
    failChance: 0.08,
    logs: {
      start: ["$ pip install -r requirements.txt", "Installing fastapi, uvicorn, pytest, httpx..."],
      success: ["✓ Successfully installed all dependencies"],
      fail: ["✕ ERROR: could not find a version that satisfies the requirement"],
    },
  },
  {
    id: "test",
    name: "Run Tests",
    duration: 1400,
    failChance: 0.18,
    logs: {
      start: ["$ pytest", "collecting tests..."],
      success: ["test_app.py::test_home PASSED", "test_app.py::test_about PASSED", "test_app.py::test_contact PASSED", "✓ 3 passed in 0.42s"],
      fail: ["test_app.py::test_contact FAILED", "AssertionError: assert 404 == 200", "✕ 1 failed, 2 passed"],
    },
  },
  {
    id: "build",
    name: "Build",
    duration: 900,
    failChance: 0.05,
    logs: {
      start: ["$ docker build -t fastapi-pipeline .", "Building image layers..."],
      success: ["✓ Image built successfully"],
      fail: ["✕ build failed: layer cache error"],
    },
  },
  {
    id: "deploy",
    name: "Deploy",
    duration: 1000,
    failChance: 0.04,
    logs: {
      start: ["$ vercel --prod", "Uploading build output..."],
      success: ["✓ Deployed to production"],
      fail: ["✕ deployment rejected: build size exceeded"],
    },
  },
];

const MAX_HISTORY = 5;

// ---------------------------------------------------------------------
// 2. STATE: data that changes while the app runs.
//    Kept in memory only — refreshing the page resets it.
// ---------------------------------------------------------------------
let runHistory = [];
let isRunning = false;

// ---------------------------------------------------------------------
// 3. DOM REFERENCES: grab elements once, reuse everywhere.
// ---------------------------------------------------------------------
const stageStrip = document.getElementById("stage-strip");
const triggerBtn = document.getElementById("trigger-btn");
const runSubtitle = document.getElementById("run-subtitle");
const terminal = document.getElementById("terminal");
const logStatusDot = document.getElementById("log-status-dot");
const historyBody = document.getElementById("history-body");
const historyEmpty = document.getElementById("history-empty");

// ---------------------------------------------------------------------
// 4. RENDER: build the stage nodes from the STAGES data array.
//    Called once on page load. Each node starts "pending".
// ---------------------------------------------------------------------
function renderStages() {
  stageStrip.innerHTML = STAGES.map(
    (stage) => `
      <div class="stage-node" id="stage-${stage.id}">
        <div class="stage-icon-row">
          <span class="stage-icon">●</span>
        </div>
        <span class="stage-name">${stage.name}</span>
        <span class="stage-status-label">Pending</span>
      </div>`
  ).join("");
}

// Update a single stage node's visual state: "pending" | "running" | "success" | "failed"
function setStageState(stageId, state) {
  const node = document.getElementById(`stage-${stageId}`);
  node.classList.remove("state-running", "state-success", "state-failed", "connector-active");

  const icon = node.querySelector(".stage-icon");
  const label = node.querySelector(".stage-status-label");

  if (state === "running") {
    node.classList.add("state-running");
    icon.textContent = "↻";
    label.textContent = "Running";
  } else if (state === "success") {
    node.classList.add("state-success", "connector-active");
    icon.textContent = "✓";
    label.textContent = "Success";
  } else if (state === "failed") {
    node.classList.add("state-failed");
    icon.textContent = "✕";
    label.textContent = "Failed";
  } else {
    icon.textContent = "●";
    label.textContent = "Pending";
  }
}

// Reset every stage node back to pending before a new run starts
function resetStages() {
  STAGES.forEach((stage) => setStageState(stage.id, "pending"));
}

// ---------------------------------------------------------------------
// 5. TERMINAL: append a line of fake log output.
//    `type` controls the color via CSS class (info/ok/error/muted).
// ---------------------------------------------------------------------
function printLog(text, type = "muted") {
  const line = document.createElement("p");
  line.className = `terminal-line ${type}`;
  line.textContent = text;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight; // auto-scroll to newest line
}

function clearTerminal() {
  terminal.innerHTML = "";
}

// ---------------------------------------------------------------------
// 6. SMALL HELPERS
// ---------------------------------------------------------------------

// Wait for a given number of milliseconds (used to fake "work happening")
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Generate a fake short commit hash, e.g. "a3f9c21"
function fakeCommitHash() {
  return Math.random().toString(16).slice(2, 9);
}

// Format "2 minutes ago" style text from a timestamp
function timeAgo(timestamp) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours} hr ago`;
}

// ---------------------------------------------------------------------
// 7. HISTORY TABLE
// ---------------------------------------------------------------------
function addToHistory(entry) {
  runHistory.unshift(entry); // newest run goes to the top
  if (runHistory.length > MAX_HISTORY) {
    runHistory = runHistory.slice(0, MAX_HISTORY);
  }
  renderHistory();
}

function renderHistory() {
  if (runHistory.length === 0) {
    historyEmpty.style.display = "block";
    historyBody.innerHTML = "";
    return;
  }

  historyEmpty.style.display = "none";

  historyBody.innerHTML = runHistory
    .map((entry) => {
      const badgeClass = entry.status === "success" ? "success" : "failed";
      const badgeIcon = entry.status === "success" ? "✓" : "✕";
      const badgeText = entry.status === "success" ? "Success" : "Failed";

      return `
        <tr>
          <td><span class="status-badge ${badgeClass}">${badgeIcon} ${badgeText}</span></td>
          <td>${entry.commit}</td>
          <td>${entry.duration}s</td>
          <td>${timeAgo(entry.timestamp)}</td>
        </tr>`;
    })
    .join("");
}

// ---------------------------------------------------------------------
// 8. THE MAIN PIPELINE RUN — this is the heart of the simulation.
//    `async` lets us use `await wait(...)` to pause between stages
//    without freezing the rest of the page.
// ---------------------------------------------------------------------
async function runPipeline() {
  if (isRunning) return; // guard against double-clicks
  isRunning = true;

  const runStartTime = Date.now();
  const commit = fakeCommitHash();

  // --- Reset UI for a fresh run ---
  triggerBtn.disabled = true;
  triggerBtn.innerHTML = `<span class="trigger-icon">↻</span> Running…`;
  runSubtitle.textContent = `Running — commit ${commit}`;
  logStatusDot.className = "panel-dot dot-running";
  resetStages();
  clearTerminal();
  printLog(`Starting pipeline for commit ${commit}`, "muted");

  let pipelineFailed = false;

  // --- Walk through each stage in order ---
  for (const stage of STAGES) {
    setStageState(stage.id, "running");
    stage.logs.start.forEach((line) => printLog(line, "info"));

    await wait(stage.duration); // simulate the stage taking time

    const didFail = Math.random() < stage.failChance;

    if (didFail) {
      setStageState(stage.id, "failed");
      stage.logs.fail.forEach((line) => printLog(line, "error"));
      pipelineFailed = true;
      break; // stop the pipeline — just like a real CI run would
    } else {
      setStageState(stage.id, "success");
      stage.logs.success.forEach((line) => printLog(line, "ok"));
    }
  }

  // --- Wrap up: update header, log dot, history ---
  const durationSeconds = ((Date.now() - runStartTime) / 1000).toFixed(1);

  if (pipelineFailed) {
    printLog(`Pipeline failed after ${durationSeconds}s`, "error");
    runSubtitle.textContent = `Failed — commit ${commit}`;
    logStatusDot.className = "panel-dot dot-failed";
  } else {
    printLog(`Pipeline succeeded in ${durationSeconds}s`, "ok");
    runSubtitle.textContent = `Last run succeeded — commit ${commit}`;
    logStatusDot.className = "panel-dot dot-success";
  }

  addToHistory({
    status: pipelineFailed ? "failed" : "success",
    commit,
    duration: durationSeconds,
    timestamp: Date.now(),
  });

  // --- Re-enable the button for the next run ---
  triggerBtn.disabled = false;
  triggerBtn.innerHTML = `<span class="trigger-icon">▶</span> Run Pipeline`;
  isRunning = false;
}

// ---------------------------------------------------------------------
// 9. WIRE UP EVENTS + INITIAL RENDER
// ---------------------------------------------------------------------
triggerBtn.addEventListener("click", runPipeline);

renderStages();
renderHistory();