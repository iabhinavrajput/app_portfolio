"use strict";

const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

/* Light and dark: starts with the system, remembers a choice. */
document.querySelector(".theme").addEventListener("click", () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
});

/* Parts appear once, when they are scrolled into view. */
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("shown");
      seen.unobserve(entry.target);
    }
  },
  { rootMargin: "0px 0px -8% 0px" }
);
document.querySelectorAll(".reveal").forEach((part) => seen.observe(part));

/* The menu marks the section on the screen. */
const links = new Map(
  [...document.querySelectorAll(".bar li a")].map((a) => [a.hash.slice(1), a])
);
const where = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const link = links.get(target.id);
      if (isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  },
  { rootMargin: "-50% 0px -49.9% 0px" }
);
links.forEach((_, id) => where.observe(document.getElementById(id)));

/* The release path: a good release goes live, a broken one goes back. */
const release = document.querySelector("[data-release]");
const steps = [...release.querySelectorAll("li")];
const outcome = release.querySelector(".outcome");
const CANARY = 4;
let run = 0;

const wait = (ms) => new Promise((done) => setTimeout(done, calm.matches ? 0 : ms));

async function start(kind) {
  const mine = ++run;
  const set = (i, state) => (steps[i].dataset.state = state);
  steps.forEach((_, i) => set(i, "waiting"));
  outcome.textContent = "On its way…";

  for (let i = 0; i < steps.length; i++) {
    set(i, "running");
    await wait(i === CANARY ? 1100 : 550);
    if (mine !== run) return;
    if (kind === "broken" && i === CANARY) {
      set(i, "back");
      await wait(500);
      if (mine !== run) return;
      set(i + 1, "kept");
      outcome.textContent =
        "The canary failed its tests. The old version stays live. Measured: back in 21 s.";
      return;
    }
    set(i, "done");
  }
  outcome.textContent = "Live. Measured: 23 s, and 0 of 1,876 requests failed.";
}

release.querySelectorAll("[data-run]").forEach((button) =>
  button.addEventListener("click", () => start(button.dataset.run))
);
if (!calm.matches) start("good");
