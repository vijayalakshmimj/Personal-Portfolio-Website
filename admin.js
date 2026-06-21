const API_BASE = "[localhost](http://localhost:5000/api)";

document.addEventListener("DOMContentLoaded", () => {
  setupLogin();
  setupProjectForm();
  setupSkillForm();
  setupCertForm();
  loadMessages();
});

function getToken() {
  return localStorage.getItem("adminToken");
}

function setupLogin() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    };

    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("adminToken", data.token);
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("loginMessage").textContent = data.message;
    }
  });
}

function setupProjectForm() {
  const form = document.getElementById("projectForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      title: document.getElementById("projectTitle").value,
      description: document.getElementById("projectDescription").value,
      technologies: document.getElementById("projectTechnologies").value.split(",").map(item => item.trim()),
      features: document.getElementById("projectFeatures").value.split(",").map(item => item.trim()),
      githubLink: document.getElementById("projectGithub").value,
      liveLink: document.getElementById("projectLive").value
    };

    const res = await fetch(`${API_BASE}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    alert(data.message || "Project added successfully");
    form.reset();
  });
}

function setupSkillForm() {
  const form = document.getElementById("skillForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      category: document.getElementById("skillCategory").value,
      items: document.getElementById("skillItems").value.split(",").map(item => item.trim())
    };

    const res = await fetch(`${API_BASE}/skills`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    alert(data.message || "Skill added successfully");
    form.reset();
  });
}

function setupCertForm() {
  const form = document.getElementById("certForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      title: document.getElementById("certTitle").value,
      provider: document.getElementById("certProvider").value,
      certificateLink: document.getElementById("certLink").value
    };

    const res = await fetch(`${API_BASE}/certifications`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    alert(data.message || "Certification added successfully");
    form.reset();
  });
}

async function loadMessages() {
  const container = document.getElementById("messagesContainer");
  if (!container) return;

  const res = await fetch(`${API_BASE}/messages`, {
    headers: {
      "Authorization": `Bearer ${getToken()}`
    }
  });

  const messages = await res.json();

  if (!Array.isArray(messages)) {
    container.innerHTML = "<p>Unable to load messages.</p>";
    return;
  }

  container.innerHTML = messages.map(msg => `
    <div class="admin-card">
      <h3>${msg.subject}</h3>
      <p><strong>Name:</strong> ${msg.name}</p>
      <p><strong>Email:</strong> ${msg.email}</p>
      <p>${msg.message}</p>
    </div>
  `).join("");
}

function logout() {
  localStorage.removeItem("adminToken");
  window.location.href = "login.html";
}
