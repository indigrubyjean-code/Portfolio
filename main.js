const $ = selector => document.querySelector(selector);
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const escapeHTML = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const tags = values => values.map(value => `<li>${escapeHTML(value)}</li>`).join("");
const image = item => `<img loading="lazy" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}">`;

$("#profile").src = portfolio.portrait;
$("#profile").alt = portfolio.portraitAlt;
$(".bio").textContent = portfolio.introduction;
$("#background").innerHTML = portfolio.about.map(p => `<p>${escapeHTML(p)}</p>`).join("");
$("#education").textContent = portfolio.education;
$("#skills").innerHTML = tags(portfolio.skills);
$("#year").textContent = new Date().getFullYear();

function repository(item) {
  return item.repository
    ? `<a class="repo" target="_blank" rel="noopener noreferrer" href="${escapeHTML(item.repository)}">${icon("github")} View on GitHub ${icon("up-right")}</a>`
    : `<span class="repo pending">${icon("github")} Repository coming soon</span>`;
}

function certificate(item, index) {
  if (item.image) return image(item);
  const color = ["#906b3e", "#455a9d", "#47715d"][index % 3];
  return `<div class="mock" style="--accent:${color}">
    <div class="mock-inner">
      <svg aria-hidden="true"><use href="#star"/></svg>
      <strong>Certificate</strong>
      <small>of completion</small>
      <span>${escapeHTML(item.title)}</span>
      <b>Sample preview</b>
    </div>
  </div>`;
}

function caption(item) {
  return escapeHTML(item.image ? [item.issuer,item.date].filter(Boolean).join(" · ") : "Sample certificate");
}

const zoom = `<span class="zoom">${icon("zoom")}</span>`;
$("#project-list").innerHTML = portfolio.projects.map((item, i) => `
  <article class="project">
    <button type="button" class="thumbnail" data-preview="projects" data-index="${i}" aria-label="Preview ${escapeHTML(item.title)}">
      ${image(item)}${zoom}
    </button>
    <div class="project-body">
      <h3>${escapeHTML(item.title)}${item.sample ? '<span class="sample">Sample</span>' : ""}</h3>
      <p>${escapeHTML(item.description)}</p>
      <ul class="tags">${tags(item.technologies)}</ul>
      ${repository(item)}
    </div>
  </article>`).join("");

$("#certificate-list").innerHTML = portfolio.certificates.map((item, i) => `
  <button type="button" class="certificate" data-preview="certificates" data-index="${i}" aria-label="Enlarge ${escapeHTML(item.title)}">
    <div class="thumbnail">${certificate(item, i)}${zoom}</div>
    <h3>${escapeHTML(item.title)}</h3><p>${caption(item)}</p>
  </button>`).join("");

const { email, github, linkedin } = portfolio.contact;
const contacts = [
  ["Email", "mail", email && "mailto:" + email],
  ["GitHub", "github", github],
  ["LinkedIn", "linkedin", linkedin]
];
$(".contact-links").innerHTML = contacts.map(([label, symbol, href]) => href
  ? `<a class="pill ${symbol === "mail" ? "primary" : "secondary"}" href="${escapeHTML(href)}">${icon(symbol)}${label}${icon("up-right")}</a>`
  : `<span class="pill pending">${icon(symbol)}${label} <small>Coming soon</small></span>`
).join("");

// Native dialog provides focus containment, focus restoration and Escape.
const dialog = $("dialog");
let collection, current;
function showPreview(index) {
  const entries = portfolio[collection];
  const project = collection === "projects";
  current = (index + entries.length) % entries.length;
  const item = entries[current];
  $("#position").textContent = `${project ? "Project" : "Certificate"} ${current + 1} / ${entries.length}`;
  $("#preview-title").textContent = item.title;
  $("#preview-media").innerHTML = project ? image(item) : certificate(item, current);
  $("#preview-info").innerHTML = project ? repository(item) : caption(item);
  $(".controls").style.display = entries.length > 1 ? "" : "none";
  if (!dialog.open) dialog.showModal();
}
document.querySelectorAll("[data-preview]").forEach(button => {
  button.onclick = () => {
    collection = button.dataset.preview;
    showPreview(Number(button.dataset.index));
  };
});
$(".prev").onclick = () => showPreview(current - 1);
$(".next").onclick = () => showPreview(current + 1);
$(".close").onclick = () => dialog.close();
dialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showPreview(current - 1);
  if (event.key === "ArrowRight") showPreview(current + 1);
});
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const menu = $(".menu-toggle");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", open);
  $("nav").classList.toggle("open", open);
}
menu.onclick = () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  toggleMenu(open);
  if (open) $("nav a").focus({preventScroll: true});
};
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("nav").classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

// A bundle of offset Bézier curves. Anchor the loops to the actual layout
// so the artwork adapts to changes in copy, image size, and card count.
const main = $("main");
const thread = $(".thread");
const mobile = matchMedia("(max-width:760px)");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let highlight;
function drawThread() {
  const w = main.clientWidth;
  const center = w / 2;
  const y = id => $(id).offsetTop;
  const photo = $(".portrait");
  const x = photo.offsetLeft;
  const top = y(".portrait");
  const width = photo.offsetWidth;
  const height = photo.offsetHeight;
  const base = top + height;
  const about = y("#about");
  const projects = y("#projects");
  const certificates = y("#certificates");
  const contact = y("#contact");
  const end = contact + parseFloat(getComputedStyle($("#contact")).paddingTop) + 20;
  const buttons = $(".intro").offsetTop + $(".intro").offsetHeight;
  const paths = [`<defs><linearGradient id="accent" gradientUnits="userSpaceOnUse" x1="0" y1="-230" x2="0" y2="230">
    <stop stop-color="currentColor"/><stop offset=".5" class="thread-highlight"/><stop offset="1" stop-color="currentColor"/>
  </linearGradient></defs>`];
  const strands = 16;

  for (let i = 0; i <= strands; i++) {
    const t = i / strands;
    const spread = t - .45;
    const offset = spread * Math.min(85, w * .07);
    const gap = x - width * .025;
    const edge = w * .96;
    const mid = top + height * .62;
    const low = buttons + Math.min(108, (about - buttons) * .72);
    const col = w * .517;
    const loop = gap - 12 + offset * .32;
    const crest = mid + 28 + offset * .45;
    const route = mobile.matches ? `
      M -30 ${mid+offset*2.5}
      C ${x+85} ${mid+45+offset*2} ${w*.69} ${base-35+offset} ${w+20} ${mid+offset*2}
      S ${w+offset} ${about-40} ${w*.975+offset*.5} ${about+85}
      C ${w*.955+offset*.5} ${about+280} ${w+35} ${projects-35} ${w*.75} ${projects-20+offset}
      S ${w*.025+offset*.4} ${projects-25+offset} ${w*.025+offset*.4} ${projects+105}
      C ${w*.025+offset*.4} ${projects+325} ${-w*.09} ${certificates-55} ${w*.24} ${certificates-18+offset}
      S ${w*.98+offset*.5} ${certificates-12+offset} ${w*.98+offset*.5} ${certificates+150}
      C ${w*.98+offset*.5} ${certificates+400} ${w*1.19} ${contact} ${center} ${end}
    ` : `
      M -60 ${buttons + 8 + offset*1.25}
      C ${w*.15} ${low + offset*1.35} ${gap-42} ${low+45+offset*.8} ${gap+35+offset*.45} ${mid+40}
      C ${gap+74+offset*.67} ${mid+40-(low+5+offset*.8-mid)*.5} ${loop-64} ${crest-135+offset*.6} ${loop} ${crest}
      C ${loop+height*.08} ${crest+height*.16-offset*.35} ${edge-130} ${mid+height*.09-offset} ${w+60} ${mid+offset}
      C ${w+240} ${mid-90} ${w*1.08} ${about-38+offset} ${w*.94} ${about+offset}
      C ${w*.8} ${about+38+offset} ${col} ${about-50} ${col+offset*.45} ${about+210}
      S ${col+offset} ${projects-80} ${w*.75} ${projects+offset}
      S ${w*1.35} ${certificates-56} ${center} ${certificates-18+offset*.75}
      C ${-w*.35} ${certificates+20+offset} ${-w*.22} ${contact-30} ${center} ${end}
    `;
    const primary = i === 6;
    paths.push(`<path d="${route}" stroke="${primary ? "url(#accent)" : "currentColor"}" stroke-width="${primary ? 1.35 : .7}" opacity="${primary ? .75 : .27}"/>`);
  }
  thread.innerHTML = paths.join("");
  highlight = $("#accent");
  onScroll();
}

const navLinks = [...document.querySelectorAll("nav a, .talk")];
const sections = [...document.querySelectorAll("main > section")];
function onScroll() {
  $("header").classList.toggle("scrolled", scrollY > 8);
  const last = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const active = last ? sections.at(-1) : sections.findLast(s => s.getBoundingClientRect().top <= innerHeight * .35);
  for (const link of navLinks) {
    if (link.hash === "#" + active?.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  if (!reduced.matches) {
    highlight?.setAttribute("gradientTransform", `translate(0 ${scrollY + innerHeight * .48})`);
  }
}
mobile.addEventListener("change", () => toggleMenu(false));
window.addEventListener("scroll", onScroll, {passive: true});
const layout = new ResizeObserver(drawThread);
sections.forEach(section => layout.observe(section));
layout.observe(main);
document.fonts.ready.then(drawThread);
