/* PERSONALIZE HERE. Empty values intentionally keep unverified links inactive.
   Use your real email, complete https:// profile URLs, and a résumé URL or relative PDF path.
   Example resumePath after adding a file: "assets/resume.pdf". */
const PORTFOLIO = {
  name: "Evan Ward",
  email: "Evanc.ward@outlook.com",
  linkedin: "https://www.linkedin.com/in/evan-ward-a74489250/",
  github: "https://github.com/Evan-Ward28",
  resumePath: "https://canva.link/o2mm9c27pirqjzd"
};

const PROJECTS = {
  baja: {
    title: "Baja SAE drivetrain DAQ PCB",
    category: "PCB design / Data acquisition",
    image: "assets/baja-board.svg",
    overview: "A drivetrain data acquisition PCB project for Baja SAE. This portfolio entry is ready for your actual design decisions, documentation, and test results.",
    prompts: ["Your role and the drivetrain measurements the board was designed to collect.", "The sensor interfaces, controller, power architecture, and PCB constraints you actually used.", "Photos, schematics, and verified bench or vehicle test results."],
    tags: ["PCB design", "Data acquisition", "Baja SAE"]
  },
  esp32: {
    title: "ESP32 business card PCB",
    category: "PCB design / Embedded hardware",
    image: "assets/esp32-card.svg",
    overview: "An ESP32-based business card PCB. Use this entry to show how the physical design and embedded hardware fit together in a compact format.",
    prompts: ["The exact ESP32 variant, board dimensions, and your intended functionality.", "Your own schematic, layout decisions, firmware, and power approach.", "A photo of the actual board and a verified demonstration of what it does."],
    tags: ["ESP32", "Business card PCB", "Embedded"]
  },
   esp32test: {
  title: "ESP32 test project",
  category: "PCB design / Embedded hardware",
  image: "assets/esp32-card.svg",
  overview: "Replace this with your full project description.",
  prompts: [
    "Describe your role in the project.",
    "Explain your hardware and design decisions.",
    "Describe your testing and results."
  ],
  tags: ["ESP32", "PCB layout", "Embedded"]
  },

  baja1: {
    title: "Baja SAE drivetrain DAQ PCB",
    category: "PCB design / Data acquisition",
    image: "assets/baja-board.svg",
    overview: "A drivetrain data acquisition PCB project for Baja SAE. This portfolio entry is ready for your actual design decisions, documentation, and test results.",
    prompts: ["Your role and the drivetrain measurements the board was designed to collect.", "The sensor interfaces, controller, power architecture, and PCB constraints you actually used.", "Photos, schematics, and verified bench or vehicle test results."],
    tags: ["PCB design", "Data acquisition", "Baja SAE"]
  },
};

const dialog = document.querySelector("#detail-dialog");
const content = document.querySelector("#dialog-content");
let returnFocus;
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const safeURL = value => {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim(), document.baseURI);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
};
const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(PORTFOLIO.email);

document.querySelectorAll("[data-name]").forEach(node => { node.textContent = PORTFOLIO.name; });
document.title = `${PORTFOLIO.name} — Electrical Engineering`;

function showDialog(html) {
  returnFocus = document.activeElement;
  content.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
  dialog.scrollTop = 0;
  dialog.querySelector(".dialog-close").focus();
}
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener("close", () => { document.body.classList.remove("dialog-open"); returnFocus?.focus(); });

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
function closeMenu() { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
toggle.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") !== "true"; toggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); });
nav.querySelectorAll("a,button").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { closeMenu(); toggle.focus(); } });
document.addEventListener("click", event => { if (!event.target.closest(".site-header")) closeMenu(); });
window.matchMedia("(min-width: 801px)").addEventListener("change", closeMenu);

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(item => { const active = item === button; item.classList.toggle("active", active); item.setAttribute("aria-pressed", String(active)); });
    let visible = 0;
    document.querySelectorAll(".project-card").forEach(card => { const show = filter === "all" || card.dataset.categories.split(" ").includes(filter); card.hidden = !show; if (show) visible++; });
    document.querySelector("#filter-status").textContent = `${visible} project${visible === 1 ? "" : "s"} shown.`;
  });
});


document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.project;
    const project = PROJECTS[key];
  showDialog(`
  <p class="dialog-eyebrow">${escapeHTML(project.category)}</p>
  <h2 id="dialog-title">${escapeHTML(project.title)}</h2>

  <img class="dialog-image" src="${project.image}"
       alt="Illustrative project placeholder">

  <p>${escapeHTML(project.overview)}</p>

  <div class="tags">
    ${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}
  </div>

  <h3>Project details</h3>
  <ul>
    ${project.prompts.map(prompt => `<li>${escapeHTML(prompt)}</li>`).join("")}
  </ul>
`);
  });
});

document.querySelectorAll("[data-resume]").forEach(button => button.addEventListener("click", () => {
  const url = PORTFOLIO.resumePath && safeURL(PORTFOLIO.resumePath);
  if (url) { window.open(url, "_blank", "noopener,noreferrer"); return; }
  showDialog('<p class="dialog-eyebrow">Résumé</p><h2 id="dialog-title">Your résumé goes here.</h2><p>Add your résumé PDF to the assets folder, then set <strong>resumePath</strong> in script.js to its relative path. Both résumé buttons will open that file.</p><p class="dialog-note">No résumé has been provided yet.</p>');
}));

document.querySelectorAll("[data-contact]").forEach(button => {
  const key = button.dataset.contact;
  const label = document.querySelector(`[data-${key}-label]`);
  if (key === "email" && hasEmail) label.textContent = PORTFOLIO.email;
  if (key !== "email" && PORTFOLIO[key] && safeURL(PORTFOLIO[key])) label.textContent = "View profile";
  button.addEventListener("click", () => {
    if (key === "email" && hasEmail) { location.href = `mailto:${encodeURIComponent(PORTFOLIO.email)}`; return; }
    if (key !== "email" && PORTFOLIO[key] && safeURL(PORTFOLIO[key])) { window.open(safeURL(PORTFOLIO[key]), "_blank", "noopener,noreferrer"); return; }
    const title = key === "email" ? "Contact email" : key === "linkedin" ? "LinkedIn profile" : "GitHub profile";
    showDialog(`<p class="dialog-eyebrow">Contact placeholder</p><h2 id="dialog-title">${title} to add.</h2><p>Add your real ${key === "email" ? "email address" : "profile URL"} to the <strong>${key}</strong> field in script.js. This button becomes active once a valid value is present.</p><p class="dialog-note">No contact details or profile links have been invented.</p>`);
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        nav.querySelectorAll('a[href^="#"]').forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    });
  }, {
    rootMargin: "-15% 0px -60% 0px"
  });

  document.querySelectorAll("main section[id]").forEach(section => {
    observer.observe(section);
  });
}