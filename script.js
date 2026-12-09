// Bilingual dictionary (TH / EN)
const i18n = {
  th: {
    nav_about: "แนะนำตัว",
    nav_skills: "ทักษะ",
    nav_projects: "โปรเจกต์",
    nav_contact: "ติดต่อ",
    hero_status: "นักศึกษา IT • สนใจด้าน Web Development",
    hero_greeting: "สวัสดีครับ, ผมชื่อ",
    hero_name: "นนทวัฒน์ นาเวียง (ฟ้า)",
    hero_desc:
      "กำลังศึกษาด้านเทคโนโลยีสารสนเทศ (Information Technology) สนใจพัฒนาเว็บแอปพลิเคชันทั้งฝั่ง Frontend และ Backend ชอบทดลองสร้างโปรเจกต์ใหม่ๆ และเรียนรู้เทคโนโลยีอยู่เสมอ",
    btn_projects: "ดูโปรเจกต์ของผม",
    btn_contact: "ติดต่อผม",
    about_title: "About Me • แนะนำตัว",
    about_p1:
      'สวัสดีครับ! ผมชื่อ <strong>ฟ้า (นาย นนทวัฒน์ นาเวียง)</strong> ปัจจุบันกำลังศึกษาในสาขา <strong>เทคโนโลยีสารสนเทศ (Information Technology)</strong>',
    about_p2:
      "ผมมีความสนใจในสายงาน <strong>IT</strong> และ <strong>Web Development</strong> โดยเฉพาะการสร้างเว็บไซต์ด้วย HTML, CSS, JavaScript ควบคู่กับการพัฒนาฝั่ง Server ด้วย PHP และจัดการฐานข้อมูล MySQL ผ่าน XAMPP",
    stat_field: "สาขาที่เรียน",
    stat_focus: "สายที่สนใจ",
    stat_tools: "เครื่องมือที่ใช้",
    skills_title: "Skills & Tools • ทักษะและเครื่องมือ",
    skill_frontend: "Frontend Development",
    skill_frontend_desc: "ออกแบบโครงสร้างหน้าเว็บ จัดสไตล์ให้ Responsive และเพิ่มลูกเล่นโต้ตอบกับผู้ใช้",
    skill_backend: "Backend & Database",
    skill_backend_desc: "พัฒนาตรรกะฝั่งเซิร์ฟเวอร์ เชื่อมต่อระบบฐานข้อมูล และเขียนสคริปต์อัตโนมัติ",
    skill_tools: "Dev Environment & Tools",
    skill_tools_desc: "เครื่องมือที่ใช้พัฒนาเว็บ ทดสอบเซิร์ฟเวอร์จำลอง และจัดการเวอร์ชันของโค้ด",
    projects_title: "Projects • ผลงานและโค้ดบน GitHub",
    contact_title: "Get in Touch • ติดต่อพูดคุย",
    contact_desc:
      "ยินดีแลกเปลี่ยนความรู้ด้าน IT, Web Development หรือร่วมทำโปรเจกต์ใหม่ๆ สามารถติดต่อได้ทางอีเมลหรือ GitHub ด้านล่างเลยครับ",
    btn_copy_email: "คัดลอกอีเมล",
    copied_msg: "คัดลอกอีเมล 670401233130@udru.ac.th แล้ว!",
    footer_sub: "ออกแบบสไตล์ Cyber Dark Tech",
    view_repo: "เปิด Repo ↗",
  },
  en: {
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_status: "IT Student • Web Development Enthusiast",
    hero_greeting: "Hello World, I'm",
    hero_name: "Nontawat Nawiang (Fah)",
    hero_desc:
      "Information Technology student passionate about IT and full-stack Web Development. Always experimenting with new web technologies and building practical projects.",
    btn_projects: "View Projects",
    btn_contact: "Contact Me",
    about_title: "About Me",
    about_p1:
      'Hi! I\'m <strong>Fah (Nontawat Nawiang)</strong>, currently studying <strong>Information Technology</strong>.',
    about_p2:
      "I'm interested in <strong>IT</strong> and <strong>Web Development</strong>, building responsive websites with HTML, CSS, and JavaScript alongside backend systems in PHP and MySQL using XAMPP.",
    stat_field: "Major",
    stat_focus: "Focus",
    stat_tools: "Tech & Tools",
    skills_title: "Skills & Tools",
    skill_frontend: "Frontend Development",
    skill_frontend_desc: "Structuring clean pages, crafting responsive layouts, and adding interactive UI features.",
    skill_backend: "Backend & Database",
    skill_backend_desc: "Building server-side logic, relational database queries, and helpful Python scripts.",
    skill_tools: "Dev Environment & Tools",
    skill_tools_desc: "Version control, local server stacks, and daily development workflow tools.",
    projects_title: "GitHub Projects",
    contact_title: "Get in Touch",
    contact_desc:
      "Always open to discussing IT, web development, or collaborating on new projects. Feel free to reach out via email or GitHub!",
    btn_copy_email: "Copy Email",
    copied_msg: "Copied 670401233130@udru.ac.th to clipboard!",
    footer_sub: "Built with Cyber Dark Tech Aesthetic",
    view_repo: "Open Repo ↗",
  },
};

let currentLang = "th";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  document.getElementById("lang-label").textContent = lang === "th" ? "EN" : "TH";
  document.querySelectorAll(".project-link").forEach((el) => {
    el.textContent = dict.view_repo;
  });
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  applyLanguage(currentLang === "th" ? "en" : "th");
});

// Mobile menu toggle
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Typing effect
const typingPhrases = [
  "IT Student | Web Developer",
  "PHP • HTML • CSS • JavaScript",
  "MySQL • Python • Git • XAMPP",
  "Always Learning & Building ⚡",
];
const typingEl = document.getElementById("typing-text");
let phraseIdx = 0;
let charIdx = 0;
let deleting = false;

function tickTyping() {
  const current = typingPhrases[phraseIdx];
  if (!deleting) {
    charIdx++;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tickTyping, 1600);
      return;
    }
    setTimeout(tickTyping, 65);
  } else {
    charIdx--;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % typingPhrases.length;
      setTimeout(tickTyping, 350);
      return;
    }
    setTimeout(tickTyping, 35);
  }
}
tickTyping();

// Copy email button
document.getElementById("copy-email-btn").addEventListener("click", async () => {
  const email = "670401233130@udru.ac.th";
  const feedback = document.getElementById("copy-feedback");
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = i18n[currentLang].copied_msg;
    setTimeout(() => {
      feedback.textContent = "";
    }, 3000);
  } catch {
    feedback.textContent = email;
  }
});

// Load GitHub repositories with static fallback
const fallbackRepos = [
  {
    name: "sSkyEyeSs.github.io",
    description: "Personal Cyber / Dark Tech developer portfolio website hosted on GitHub Pages.",
    language: "HTML",
    html_url: "https://github.com/sSkyEyeSs/sSkyEyeSs.github.io",
    stargazers_count: 0,
  },
  {
    name: "67040233130IT",
    description: "Information Technology coursework and PHP web development practice repository.",
    language: "PHP",
    html_url: "https://github.com/sSkyEyeSs/67040233130IT",
    stargazers_count: 0,
  },
  {
    name: "Php-130",
    description: "PHP exercises, server-side scripting, and database connection practice.",
    language: "PHP",
    html_url: "https://github.com/sSkyEyeSs/Php-130",
    stargazers_count: 0,
  },
];

function renderRepos(repos) {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";
  repos.forEach((repo) => {
    const card = document.createElement("article");
    card.className = "card project-card";
    const desc = repo.description || "Web & IT development repository by sSkyEyeSs.";
    const lang = repo.language || "Code";
    card.innerHTML = `
      <div class="project-top">
        <a class="project-name" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a>
        <span class="project-lang">${lang}</span>
      </div>
      <p class="project-desc">${desc}</p>
      <div class="project-footer">
        <span>★ ${repo.stargazers_count ?? 0}</span>
        <a class="project-link" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${i18n[currentLang].view_repo}</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

async function loadGitHubRepos() {
  try {
    const res = await fetch("https://api.github.com/users/sSkyEyeSs/repos?sort=updated&per_page=6");
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    const filtered = data.filter((r) => r.name !== "sSkyEyeSs").slice(0, 6);
    renderRepos(filtered.length ? filtered : fallbackRepos);
  } catch {
    renderRepos(fallbackRepos);
  }
}
loadGitHubRepos();

// Animated Pixel-Grid Background (matching GitHub profile banner style)
const canvas = document.getElementById("pixel-bg");
const ctx = canvas.getContext("2d");
const CELL = 22;
const PIXEL_COLORS = ["#58A6FF", "#3FB950", "#00F5D4", "#A371F7", "#F778BA", "#D29922"];
let pixels = [];

function initCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const cols = Math.ceil(canvas.width / CELL);
  const rows = Math.ceil(canvas.height / CELL);
  pixels = [];
  const count = Math.min(55, Math.floor((cols * rows) / 36));
  for (let i = 0; i < count; i++) {
    pixels.push({
      col: Math.floor(Math.random() * cols),
      row: Math.floor(Math.random() * rows),
      color: PIXEL_COLORS[i % PIXEL_COLORS.length],
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
      drift: Math.random() < 0.25 ? (Math.random() < 0.5 ? 1 : -1) : 0,
      stepTick: 0,
    });
  }
}

function drawBackground() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle square pixel grid
  ctx.strokeStyle = "rgba(139, 148, 158, 0.07)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= canvas.width; x += CELL) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, canvas.height);
  }
  for (let y = 0; y <= canvas.height; y += CELL) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(canvas.width, y + 0.5);
  }
  ctx.stroke();

  const cols = Math.ceil(canvas.width / CELL);
  pixels.forEach((p) => {
    p.phase += p.speed;
    if (p.drift !== 0) {
      p.stepTick++;
      if (p.stepTick % 45 === 0) {
        p.col = (p.col + p.drift + cols) % cols;
      }
    }
    const alpha = 0.06 + 0.34 * ((Math.sin(p.phase) + 1) / 2);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.col * CELL + 2, p.row * CELL + 2, CELL - 4, CELL - 4);
  });
  ctx.globalAlpha = 1;

  requestAnimationFrame(drawBackground);
}

window.addEventListener("resize", initCanvas);
initCanvas();
drawBackground();
