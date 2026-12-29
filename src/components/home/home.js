// Home page behavior: project arrows, price buttons, the floating Contact
// button, and the form, which opens the visitor's own email app.
import { EMAIL } from "./email";

export default function home() {
  const $ = (s) => document.querySelector(s);
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;

  const row = $(".dm .row"), arrows = $(".dm .arrows");
  const go = (d) => row.scrollBy({ left: d * ($(".dm .card").offsetWidth + 24), behavior: still ? "auto" : "smooth" });
  for (const [text, label, d] of [["←", "Previous project", -1], ["→", "Next project", 1]]) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.setAttribute("aria-label", label);
    b.onclick = () => go(d);
    arrows.append(b);
  }
  const update = () => {
    arrows.children[0].disabled = row.scrollLeft < 8;
    arrows.children[1].disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
  };
  row.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();

  // a price button picks its project type in the form
  for (const a of document.querySelectorAll(".dm [data-type]"))
    a.addEventListener("click", () => { $("#type").value = a.dataset.type; });

  // the floating Contact button hides while the booking button or the form is on screen
  const seen = new Set(), pill = $(".dm .pill");
  const watch = (el, m) =>
    new IntersectionObserver((e) => {
      if (e[0].isIntersecting) seen.add(el);
      else seen.delete(el);
      pill.classList.toggle("off", seen.size > 0);
    }, { rootMargin: m }).observe(el);
  watch($(".dm .cta"), "0px");
  watch($(".dm .contact"), "0px 0px -25% 0px");

  $("#f").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    $("#st").textContent = `Your email app should open with this filled in. If it does not, write to ${EMAIL}.`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry: " + v.type)}&body=${encodeURIComponent(`From: ${v.first} ${v.last}\nEmail: ${v.email}\nProject type: ${v.type}\n\n${v.msg}`)}`;
  });
}
