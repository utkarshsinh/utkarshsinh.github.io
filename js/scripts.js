const root = document.documentElement;
const header = document.querySelector(".masthead");
const theme = document.querySelector(".theme");
const menu = document.querySelector(".menu-button");
const nav = document.querySelector("nav");
const navLinks = Array.from(nav.querySelectorAll("a"));
const sections = navLinks.map(link => document.querySelector(link.hash));

function updateThemeControl() {
  const night = root.dataset.theme === "night";
  theme.title = night ? "Switch to day theme" : "Switch to night theme";
  theme.setAttribute("aria-label", theme.title);
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--header").trim();
}
theme.hidden = false;
updateThemeControl();
theme.addEventListener("click", () => {
  if (root.dataset.theme === "night") delete root.dataset.theme;
  else root.dataset.theme = "night";
  updateThemeControl();
  try {
    localStorage.setItem("theme", root.dataset.theme || "day");
  } catch { /* The theme still works without persistent storage. */ }
});

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav.classList.toggle("expanded", open);
}
menu.hidden = false;
menu.addEventListener("click", () => {
  const open = !nav.classList.contains("expanded");
  setMenu(open);
  if (open) navLinks[0].focus({ preventScroll: true });
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("expanded")) {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia("(max-width: 960px)").addEventListener("change", () => setMenu(false));

let active;
function markSection() {
  const threshold = header.offsetHeight + window.innerHeight * .23;
  let visible = sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) visible = sections.length - 1;
  if (active === visible) return;
  active = visible;
  navLinks.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
window.addEventListener("load", markSection);

const copy = document.querySelector(".copy-email");
const feedback = document.querySelector(".copy-result");
let clearFeedback;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    clearTimeout(clearFeedback);
    const email = document.querySelector(".email a").textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      copy.classList.add("copied");
      feedback.textContent = "Email address copied";
    } catch {
      feedback.textContent = "Select the address above to copy it.";
    }
    clearFeedback = setTimeout(() => {
      copy.classList.remove("copied");
      feedback.textContent = "";
    }, 3000);
  });
}
document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contactForm");
const send = contactForm.querySelector("button");
const notice = contactForm.querySelector('[role="status"]');

// The GitHub Pages mirror needs a regular cross-origin POST to the Netlify site.
if (location.hostname === "utkarshsinh.github.io") {
  contactForm.action = document.querySelector('link[rel="canonical"]').href;
} else {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (send.disabled) return;
    const fields = contactForm.querySelectorAll("input:not([type=hidden]), textarea");
    const data = new URLSearchParams(new FormData(contactForm));
    data.set("form-name", contactForm.getAttribute("name"));
    send.disabled = true;
    fields.forEach(field => field.readOnly = true);
    send.querySelector("span").textContent = "Sending…";
    notice.classList.remove("error");
    notice.textContent = "";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data,
        signal: controller.signal
      });
      if (!response.ok) throw new Error("Submission failed");
      contactForm.reset();
      notice.textContent = "Thanks! Your message was sent.";
    } catch {
      notice.classList.add("error");
      notice.textContent = "I couldn’t confirm delivery. Please try again or email me directly.";
    } finally {
      clearTimeout(timeout);
      fields.forEach(field => field.readOnly = false);
      send.disabled = false;
      send.querySelector("span").textContent = "Send message";
    }
  });
}

contactForm.addEventListener("input", event => {
  const field = event.target;
  if (field.required) field.setCustomValidity(field.value.trim() ? "" : "Please enter a value.");
  notice.textContent = "";
});
