/* ==================== 1. 3D ROLE SLOT-FLIPPER ==================== */
const roles = [
  "Frontend Developer",
  "React.js Developer",
  "Full-Stack Dev Intern",
  "JavaScript (ES6+) Builder",
];

let currentRoleIndex = 0;
const roleCard = document.getElementById("roleCard");
const roleText = document.getElementById("roleText");

setInterval(() => {
  roleCard.classList.add("flipping");
  setTimeout(() => {
    currentRoleIndex = (currentRoleIndex + 1) % roles.length;
    roleText.textContent = roles[currentRoleIndex];
  }, 260);
  setTimeout(() => {
    roleCard.classList.remove("flipping");
  }, 560);
}, 2500);

/* ==================== 2. RESUME PROJECTS DATA & 3D DOORS ==================== */
const PROJECTS = [
  {
    doorNum: "DOOR 01",
    shortName: "SpendWise",
    category: "Finance Tracker",
    title: "SpendWise - Income & Expense Tracker",
    subtitle: "React.js • JavaScript (ES6+) • CSS3",
    spotlight:
      "radial-gradient(circle at 50% 25%, rgba(16, 185, 129, 0.38), transparent 72%)",
    previewText:
      "Real-time income & expense tracking with live Balance, Income & Expense calculations.",
    stack: ["React.js", "JavaScript (ES6+)", "CSS3", "useState"],
    liveUrl: "https://spend-wise-expense-tracker-six.vercel.app/",
    githubUrl: "https://github.com/ShahLucky-Dev",
    bullets: [
      "Built a personal finance tracker using React (useState) and controlled form inputs to log income and expense transactions in real time.",
      "Dynamically computed live Total Balance, Total Income, and Total Expenses using .filter() and .reduce(), alongside .map() list rendering and transaction deletion.",
    ],
  },
  {
    doorNum: "DOOR 02",
    shortName: "FocusFlow",
    category: "Pomodoro & Tasks",
    title: "FocusFlow - Pomodoro Timer & Task Tracker",
    subtitle: "React.js • JavaScript (ES6+) • CSS3",
    spotlight:
      "radial-gradient(circle at 50% 25%, rgba(255, 77, 45, 0.38), transparent 72%)",
    previewText:
      "25/5 Pomodoro focus timer paired with a persistent task tracker and status filters.",
    stack: ["React.js", "useEffect", "LocalStorage", "CSS3"],
    liveUrl: "https://focus-flow-timer-task-tracker.vercel.app/",
    githubUrl: "https://github.com/ShahLucky-Dev",
    bullets: [
      "Built a productivity web app combining a 25/5 Pomodoro timer with a task manager using useState and useEffect (with setInterval cleanup).",
      "Implemented task creation, status toggling, deletion, All/Active/Completed filtering, and localStorage persistence for tasks and focus sessions.",
    ],
  },
  {
    doorNum: "DOOR 03",
    shortName: "Quote Vault",
    category: "REST API & Favorites",
    title: "Quote Vault - Quote Discovery & Favorites App",
    subtitle: "React.js • JavaScript (ES6+) • DummyJSON REST API",
    spotlight:
      "radial-gradient(circle at 50% 25%, rgba(96, 181, 255, 0.38), transparent 72%)",
    previewText:
      "Async quote discovery via DummyJSON API with duplicate-free favorites & live search.",
    stack: ["React.js", "REST API", "Async/Await", "LocalStorage"],
    liveUrl: "https://quote-vault-gamma.vercel.app/",
    githubUrl: "https://github.com/ShahLucky-Dev",
    bullets: [
      "Developed a quote discovery application fetching random quotes via DummyJSON API using async/await, complete with loading, error, and retry states.",
      "Added duplicate-free favorite saving, real-time search filtering by quote or author, and persistent storage using localStorage.",
    ],
  },
  {
    doorNum: "DOOR 04",
    shortName: "Movie Search App",
    category: "OMDb API Explorer",
    title: "Movie Search App",
    subtitle: "HTML5 • CSS3 • JavaScript (ES6+) • OMDb API",
    spotlight:
      "radial-gradient(circle at 50% 25%, rgba(245, 158, 11, 0.38), transparent 72%)",
    previewText:
      "Dynamic movie search fetching posters, IMDb ratings & plot details from OMDb API.",
    stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "OMDb API"],
    liveUrl: "https://movie-search-app-ruby-chi.vercel.app/",
    githubUrl: "https://github.com/ShahLucky-Dev",
    bullets: [
      "Built a movie search application using the OMDb API to fetch posters, ratings, and plot details dynamically.",
      "Engineered responsive movie cards with clean loading states and graceful error handling for invalid queries.",
    ],
  },
];

const doorsGrid = document.getElementById("doorsGrid");
let activeDoorCard = null;

function renderDoors() {
  doorsGrid.innerHTML = PROJECTS.map(
    (proj, index) => `
    <article class="door-card" id="doorCard-${index}">
      <div class="door-frame" onclick="swingAndOpen(${index})">
        <div class="door-interior">
          <div class="interior-spotlight" style="background: ${proj.spotlight};"></div>
          <div class="interior-content">
            <div class="interior-tag">${proj.subtitle}</div>
            <p class="interior-desc">${proj.previewText}</p>
            <div class="interior-mini-pills">
              ${proj.stack.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
          </div>
        </div>

        <div class="door-leaf">
          <span class="door-num">${proj.doorNum}</span>
          <div class="door-arch-inset">
            <h3>${proj.shortName}</h3>
            <span>${proj.category}</span>
          </div>
          <div class="door-knob"></div>
          <span class="door-tap-hint">CLICK TO ENTER →</span>
        </div>
      </div>

      <div class="door-card-footer">
        <div class="door-card-title">${proj.shortName}</div>
        <div class="door-quick-actions">
          <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="q-btn live">
            Live App ↗
          </a>
          <button class="q-btn details" onclick="swingAndOpen(${index})">
            Details
          </button>
        </div>
      </div>
    </article>
  `,
  ).join("");
}

function swingAndOpen(index) {
  const card = document.getElementById(`doorCard-${index}`);
  if (activeDoorCard) {
    activeDoorCard.classList.remove("swing-open");
  }
  activeDoorCard = card;
  card.classList.add("swing-open");

  setTimeout(() => {
    populateModal(index);
    document.getElementById("projectModal").classList.add("open");
  }, 380);
}

/* ==================== 3. PROJECT MODAL ==================== */
function populateModal(index) {
  const proj = PROJECTS[index];
  document.getElementById("modalBadge").textContent =
    `${proj.doorNum} • FEATURED PROJECT`;
  document.getElementById("modalTitle").textContent = proj.title;
  document.getElementById("modalSubtitle").textContent = proj.subtitle;

  document.getElementById("modalBullets").innerHTML = proj.bullets
    .map((b) => `<li>${b}</li>`)
    .join("");

  document.getElementById("modalStack").innerHTML = proj.stack
    .map((s) => `<span>${s}</span>`)
    .join("");

  document.getElementById("modalLiveLink").href = proj.liveUrl;
  document.getElementById("modalGitLink").href = proj.githubUrl;

  document.getElementById("modalSwitcher").innerHTML = PROJECTS.map(
    (p, i) => `
    <button class="switch-tab ${i === index ? "active" : ""}" onclick="populateModal(${i})">
      ${p.shortName}
    </button>
  `,
  ).join("");
}

function closeModal() {
  document.getElementById("projectModal").classList.remove("open");
  if (activeDoorCard) {
    activeDoorCard.classList.remove("swing-open");
    activeDoorCard = null;
  }
}

/* ==================== 4. SMOOTH SCROLL REVEAL & COPY EMAIL ==================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

function copyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  navigator.clipboard.writeText("shahlucky755@gmail.com").then(() => {
    const original = btn.textContent;
    btn.textContent = "✅ Email Copied!";
    setTimeout(() => {
      btn.textContent = original;
    }, 2000);
  });
}

// Initialize
renderDoors();
