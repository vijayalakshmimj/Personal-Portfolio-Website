const API_BASE = "[localhost](http://localhost:5000/api)";

const typingWords = [
  "Java",
  "Spring Boot",
  "MongoDB",
  "Node.js",
  "Express.js",
  "SQL",
  "Full-Stack Development"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
  const typingText = document.getElementById("typingText");
  if (!typingText) return;

  currentWord = typingWords[wordIndex];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex--);
  } else {
    typingText.textContent = currentWord.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentWord.length + 1) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 120);
}

document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
  loadProjects();
  loadSkills();
  loadCertifications();
  loadGitHubRepos();
  setupContactForm();
  setupThemeToggle();
  setupScrollTop();
  setupMobileMenu();
});

async function loadProjects() {
  try {
    const res = await fetch(`${API_BASE}/projects`);
    const projects = await res.json();
    const container = document.getElementById("projectsContainer");

    container.innerHTML = projects.map(project => `
      <div class="card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <p><strong>Technologies:</strong> ${project.technologies.join(", ")}</p>
        <p><strong>Features:</strong> ${project.features.join(", ")}</p>
        <div class="hero-buttons">
          <a href="${project.githubLink || "#"}" target="_blank" class="btn">GitHub</a>
          <a href="${project.liveLink || "#"}" target="_blank" class="btn btn-outline">View More</a>
        </div>
      </div>
    `).join("");

    document.getElementById("statProjects").textContent = projects.length;
  } catch (error) {
    console.error("Error loading projects:", error);
  }
}

async function loadSkills() {
  try {
    const res = await fetch(`${API_BASE}/skills`);
    const skills = await res.json();
    const container = document.getElementById("skillsContainer");

    let techCount = 0;

    container.innerHTML = skills.map(skill => {
      techCount += skill.items.length;
      return `
        <div class="card">
          <h3>${skill.category}</h3>
          <p>${skill.items.join(", ")}</p>
        </div>
      `;
    }).join("");

    document.getElementById("statTech").textContent = techCount;
  } catch (error) {
    console.error("Error loading skills:", error);
  }
}

async function loadCertifications() {
  try {
    const res = await fetch(`${API_BASE}/certifications`);
    const certifications = await res.json();
    const container = document.getElementById("certificationsContainer");

    container.innerHTML = certifications.map(cert => `
      <div class="card">
        <h3>${cert.title}</h3>
        <p>${cert.provider}</p>
        <a href="${cert.certificateLink || "#"}" target="_blank" class="btn">View Certificate</a>
      </div>
    `).join("");

    document.getElementById("statCerts").textContent = certifications.length;
  } catch (error) {
    console.error("Error loading certifications:", error);
  }
}

async function loadGitHubRepos() {
  try {
    const res = await fetch("[api.github.com](https://api.github.com/users/vijayalakshmimj/repos)");
    const repos = await res.json();
    const container = document.getElementById("githubRepos");

    if (!Array.isArray(repos)) {
      container.innerHTML = `<div class="card"><p>Unable to load GitHub repositories.</p></div>`;
      return;
    }

    container.innerHTML = repos.slice(0, 6).map(repo => `
      <div class="card">
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description available."}</p>
        <p><strong>Language:</strong> ${repo.language || "N/A"}</p>
        <p><strong>Stars:</strong> ${repo.stargazers_count}</p>
        <a href="${repo.html_url}" target="_blank" class="btn">View Repository</a>
      </div>
    `).join("");
  } catch (error) {
    console.error("Error loading GitHub repos:", error);
  }
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value
    };

    const formMessage = document.getElementById("formMessage");

    try {
      const res = await fetch(`${API_BASE}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok) {
        formMessage.textContent = data.message;
        form.reset();
      } else {
        formMessage.textContent = data.message || "Something went wrong";
      }
    } catch (error) {
      formMessage.textContent = "Server error";
    }
  });
}

function setupThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

function setupScrollTop() {
  const btn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    btn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupMobileMenu() {
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}
