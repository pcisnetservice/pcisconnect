// 1. Mobile Navigation Toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });
}

// 2. Render News Cards
function renderNews(items) {
  const container = document.getElementById("news-grid");
  if (!container) return;

  container.innerHTML = items.slice(0, 3).map((item) => `
    <article class="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex flex-col">
      <div class="overflow-hidden h-48 bg-slate-200">
        <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover" loading="lazy" />
      </div>
      <div class="p-6 flex-1 flex flex-col">
        <p class="text-xs font-semibold text-gold-600 mb-2">${item.date}</p>
        <h3 class="font-bold text-lg text-navy-900 mb-2">${item.title}</h3>
        <p class="text-sm text-slate-600 leading-relaxed">${item.summary}</p>
      </div>
    </article>
  `).join("");
}

async function loadNews() {
  if (!CONFIG.API_URL || CONFIG.API_URL.includes("YOUR_DEPLOYMENT_ID")) {
    renderNews(CONFIG.FALLBACK_NEWS);
    return;
  }

  try {
    const res = await fetch(CONFIG.API_URL);
    const items = await res.json();
    renderNews(Array.isArray(items) && items.length > 0 ? items : CONFIG.FALLBACK_NEWS);
  } catch {
    renderNews(CONFIG.FALLBACK_NEWS);
  }
}

// 3. Submit Inquiry Form to Google Apps Script
function initInquiryForm() {
  const form = document.getElementById("inquiryForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    const statusEl = form.querySelector(".form-status");

    if (!CONFIG.API_URL || CONFIG.API_URL.includes("YOUR_DEPLOYMENT_ID")) {
      statusEl.textContent = "Setup needed: paste your Google Apps Script Web App URL in js/config.js.";
      statusEl.className = "form-status text-amber-700 font-medium";
      return;
    }

    btn.disabled = true;
    btn.textContent = "Sending...";
    statusEl.textContent = "";

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch(CONFIG.API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const result = await res.json();

      if (result.status === "success") {
        form.reset();
        statusEl.textContent = "Thank you! Your inquiry has been sent and a confirmation email is on its way.";
        statusEl.className = "form-status text-emerald-700 font-medium";
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch {
      statusEl.textContent = "Unable to send right now. Please email admissions@yourschool.edu.sa directly.";
      statusEl.className = "form-status text-red-600 font-medium";
    } finally {
      btn.disabled = false;
      btn.textContent = "Submit Inquiry";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadNews();
  initInquiryForm();
});
