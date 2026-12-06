// =========================================
// 1. Dynamic Year & Dark/Light Mode Toggle
// =========================================
document.getElementById("year").textContent = new Date().getFullYear();

const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
html.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
  themeIcon.textContent = nextTheme === "dark" ? "☀️" : "🌙";
});

// =========================================
// 2. Mouse-Following Blue Spotlight
// =========================================
const spotlight = document.getElementById("cursorSpotlight");
window.addEventListener("mousemove", (e) => {
  if (!spotlight) return;
  spotlight.style.left = `${e.clientX}px`;
  spotlight.style.top = `${e.clientY}px`;
});

// =========================================
// 3. Mobile Menu Toggle
// =========================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// =========================================
// 4. Typing Effect in Hero
// =========================================
const roles = [
  "AI & Data Science Engineer",
  "Machine Learning Builder",
  "UI/UX Design Enthusiast",
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typingText");

function typeLoop() {
  const current = roles[roleIndex];
  typingEl.textContent = current.slice(0, charIndex);

  if (!isDeleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeLoop, 75);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 40);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeLoop, isDeleting ? 1600 : 350);
  }
}
typeLoop();

// =========================================
// 5. Project Category Filter
// =========================================
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// =========================================
// 6. Project Case Study Modal
// =========================================
const caseStudies = {
  loan: {
    tag: "CLASSIFICATION · ML",
    title: "Loan Approval Prediction",
    problem:
      "Financial institutions need consistent, data-backed screening to evaluate loan eligibility while minimizing default risk.",
    approach:
      "Cleaned missing values and encoded categorical features using Pandas. Trained and compared Logistic Regression, Decision Tree, and Random Forest models in Scikit-learn, then plotted feature importance with Matplotlib and Seaborn.",
    outcome:
      "Identified credit history and income ratios as top predictors and produced a reproducible comparison pipeline ready for deployment.",
    github: "https://github.com/kmttharun-coder",
  },
  energy: {
    tag: "REGRESSION · ENERGY ANALYTICS",
    title: "Energy Consumption Prediction",
    problem:
      "Unpredictable power demand makes grid load balancing and energy cost planning inefficient.",
    approach:
      "Performed exploratory data analysis on historical usage patterns, engineered time-based features, and trained regression models to forecast consumption.",
    outcome:
      "Delivered clear demand forecasts and visual trend summaries to support smarter energy allocation.",
    github: "https://github.com/kmttharun-coder",
  },
  climate: {
    tag: "APPLIED AI · SMART AGRICULTURE",
    title: "AI-Based Smart Climate Analytics for Precision Farming",
    problem:
      "Erratic climate patterns create high uncertainty for farmers making sowing, irrigation, and crop-care decisions.",
    approach:
      "Designed an AI-driven climate analytics framework that processes weather telemetry and visualizes actionable risk trends for precision agriculture.",
    outcome:
      "Structured a clear decision-support architecture translating raw climate metrics into farmer-friendly insights.",
    github: "https://github.com/kmttharun-coder",
  },
  uiux: {
    tag: "UI / UX DESIGN",
    title: "Analytics Dashboards & Mobile UI",
    problem:
      "Complex data science outputs often fail to get adopted when presented in cluttered, hard-to-read interfaces.",
    approach:
      "Created wireframes, component systems, mobile app screens, and dashboard prototypes in Figma focused on strong visual hierarchy and readability.",
    outcome:
      "Bridges the gap between analytical models and intuitive user experiences.",
    github: "https://github.com/kmttharun-coder",
  },
};

const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = caseStudies[btn.dataset.project];
    if (!data) return;
    document.getElementById("modalTag").textContent = data.tag;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalProblem").textContent = data.problem;
    document.getElementById("modalApproach").textContent = data.approach;
    document.getElementById("modalOutcome").textContent = data.outcome;
    document.getElementById("modalGithub").href = data.github;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// =========================================
// 7. One-Click Email Copy + Contact Form
// =========================================
const toast = document.getElementById("toast");

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  const email = document.getElementById("emailText").textContent;
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email copied to clipboard!");
  } catch {
    showToast("Email: " + email);
  }
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
  window.location.href = `mailto:kmttharun@gmail.com?subject=${subject}&body=${body}`;
  showToast("Opening your email app...");
  e.target.reset();
});

// =========================================
// 8. Scroll Reveal Animation
// =========================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
