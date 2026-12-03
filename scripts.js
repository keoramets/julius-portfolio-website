function toggleMenu() {
  const menu = document.getElementById('menu');
  const open = menu.classList.toggle('active');
  document.getElementById('mobile-toggle').setAttribute('aria-expanded', String(open));
}


const PROJECTS = {
  "keytracking": {
    title: "Key Tracking System",
    company: "Indianapolis Airport Authority",
    description:
      "Developed a full-stack key-management application with employee assignments, status, history and reporting. Indianapolis Airport Authority reported an efficiency improvement of up to 90%.",
    tech: ["ASP.NET MVC", "SQL Server", "SSMS", "HTML", "CSS", "JavaScript"],
    images: [
      "./images/projects/keytracking/1.png",
      "./images/projects/keytracking/2.png",
      "./images/projects/keytracking/3.png"
    ]
  },
  "ngroup-ui": {
    title: "Simulation Dashboard UI",
    company: "nGroup",
    description:
      "Built the frontend and Node/Express server for labor-management process simulation and digital twin workflows. Designed interfaces for interacting with simulation workflows, visualizing outputs and supporting operational analysis, alongside exploration of Python-based data processing.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js"],
    images: [
      "./images/projects/ngroup/1.png",
      "./images/projects/ngroup/2.png",
      "./images/projects/ngroup/3.png"
    ]
  },
  "a-trophy-business": {
    title: "A Trophy Business Website",
    company: "A Trophy Business",
    description:
      "Designed and developed a responsive website for the company in collaboration with another intern. I mainly focused on the Home, About, and Contact pages.",
    tech: ["HTML", "CSS", "JavaScript"],
    images: [
      "./images/projects/trophy/1.png",
      "./images/projects/trophy/2.png"
    ]
  }
};

const modal = document.getElementById("projectModal");
const backdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("modalClose");

const titleEl = document.getElementById("modalTitle");
const companyEl = document.getElementById("modalCompany");
const descEl = document.getElementById("modalDescription");
const tagsEl = document.getElementById("modalTags");

const slideImg = document.getElementById("slideImage");
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const dotsWrap = document.getElementById("slideDots");

let currentProject = null;
let currentIndex = 0;
let lastFocused = null;

function openModal(projectKey) {
  currentProject = PROJECTS[projectKey];
  if (!currentProject) return;
  lastFocused = document.activeElement;
  currentIndex = 0;

  titleEl.textContent = currentProject.title;
  companyEl.textContent = currentProject.company;
  descEl.textContent = currentProject.description;

  tagsEl.innerHTML = currentProject.tech
    .map(t => `<span class="tag">${t}</span>`)
    .join("");

  renderSlides();
  setSlide(0);

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  currentProject = null;
  if (lastFocused instanceof HTMLElement) lastFocused.focus();
  lastFocused = null;
}

function setSlide(index) {
  if (!currentProject) return;
  const max = currentProject.images.length;
  currentIndex = (index + max) % max;

  slideImg.src = currentProject.images[currentIndex];
  updateDots();
}

function renderSlides() {
  dotsWrap.innerHTML = "";
  currentProject.images.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.className = "dot";
    btn.type = "button";
    btn.setAttribute("aria-label", `Show screenshot ${i + 1}`);
    btn.addEventListener("click", () => setSlide(i));
    dotsWrap.appendChild(btn);
  });
}

function updateDots() {
  [...dotsWrap.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
    dot.setAttribute("aria-current", i === currentIndex ? "true" : "false");
  });
}

// Click cards
document.getElementById("projectsGrid").addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (!card) return;
  openModal(card.dataset.project);
});

// Enter key for accessibility
document.getElementById("projectsGrid").addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const card = e.target.closest(".project-card");
  if (!card) return;
  e.preventDefault();
  openModal(card.dataset.project);
});

prevBtn.addEventListener("click", () => setSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => setSlide(currentIndex + 1));

backdrop.addEventListener("click", closeModal);
closeBtn.addEventListener("click", closeModal);

// Esc to close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Project categories: all content remains visible if JavaScript is disabled.
const filters = [...document.querySelectorAll(".project-filter button")];
const projectCards = [...document.querySelectorAll("#projectsGrid [data-category]")];
filters.forEach(button => button.addEventListener("click", () => {
  const selected = button.dataset.filter;
  filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  projectCards.forEach(card => {
    card.hidden = selected !== "all" && !card.dataset.category.split(" ").includes(selected);
  });
}));
document.querySelectorAll("#menu a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("menu").classList.remove("active");
  document.getElementById("mobile-toggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("mobile-toggle").addEventListener("keydown", e => {
  if (e.key === " ") { e.preventDefault(); toggleMenu(); }
});
document.addEventListener("keydown", e => {
  if (e.key !== "Tab" || !modal.classList.contains("is-open")) return;
  const focusable = [...modal.querySelectorAll("button:not([disabled]), a[href], [tabindex='0']")].filter(el => el.getClientRects().length);
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (!first) return;
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
