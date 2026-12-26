/* =========================================================
   SITE SETTINGS — edit these once and they update every page.
   Anything wrapped in [square brackets] shows as a yellow
   placeholder until you replace it with the real value.
   ========================================================= */
const SITE = {
  legalName:  "Jacobs Equipment and Supplies Inc.",
  tagline:    "Family-Owned Trucking",
  phone:      "(757) 676-1034",
  email:      "jstrucking757@gmail.com",
  // Driver application: drivers fill out our form first, then Continue sends them to Tenstreet
  applyPage:   "careers.html",
  tenstreetUrl: "https://www.tenstreet.com/drivers",
  // SSN + driver's license fields on the application. Keep false until the
  // secure Google Drive connection is set up; then switch to true.
  collectSensitive: false,
  // Add links to show icons in the footer, e.g. facebook: "https://facebook.com/yourpage"
  // (available icons: facebook, instagram, linkedin, tiktok)
  social: {},
  // Yellow "layout preview" banner at the top of every page.
  showPreviewNote: false
};

/* ---------- helpers ---------- */
const isPlaceholder = (v) => typeof v === "string" && v.startsWith("[") && v.endsWith("]");
const show = (v) => isPlaceholder(v) ? `<span class="ph">${v.slice(1, -1)}</span>` : v;
const telHref = (v) => isPlaceholder(v) ? "#" : "tel:" + v.replace(/[^\d+]/g, "");
const mailHref = (v) => isPlaceholder(v) ? "#" : "mailto:" + v;

const ICONS = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.5V11H7v4h3v9h4v-9h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.4 2.3 1.9 3.8 4 4v3.3c-1.5 0-2.9-.4-4-1.1v6.3a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.4a2.7 2.7 0 1 0 1.8 2.5V3z"/></svg>'
};

const NAV = [
  ["index.html", "Home"],
  ["about.html", "About Us"],
  ["services.html", "Services"],
  ["careers.html", "Apply"],
  ["contact.html", "Contact"]
];

/* ---------- header ---------- */
function renderHeader() {
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const links = NAV.map(([href, label]) =>
    `<a href="${href}"${href.split("#")[0] === here ? ' class="active" aria-current="page"' : ""}>${label}</a>`
  ).join("");

  const note = SITE.showPreviewNote
    ? `<div class="preview-note">Layout preview: anything <span class="ph">highlighted like this</span> is a placeholder waiting on your real info.</div>`
    : "";

  return `${note}
  <div class="topbar">
    <div class="container">
      <div class="topbar__left">
        <a href="${telHref(SITE.phone)}">📞 ${show(SITE.phone)}</a>
      </div>
      <div class="topbar__right">
        <a href="${mailHref(SITE.email)}">${show(SITE.email)}</a>
        <a href="${SITE.applyPage}">Now Hiring CDL-A Drivers →</a>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="index.html" aria-label="${SITE.legalName} home">
        <img src="images/logo.jpg" alt="Jacobs Equipment and Supplies Inc. logo" width="111" height="68">
        <span class="brand__text">
          <span class="brand__name">Jacobs</span>
          <span class="brand__sub">Equipment and Supplies Inc.</span>
        </span>
      </a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span></button>
      <nav class="nav" aria-label="Main">
        ${links}
      </nav>
      <div class="nav-scrim"></div>
    </div>
  </header>`;
}

/* ---------- footer ---------- */
function renderFooter() {
  const socials = Object.entries(SITE.social)
    .map(([k, href]) => `<a href="${href}" aria-label="${k}">${ICONS[k]}</a>`).join("");
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-logo" href="index.html"><img src="images/logo.jpg" alt="Jacobs Equipment and Supplies Inc. logo" width="150" height="92"></a>
          <p><strong style="color:#fff">${SITE.legalName}</strong></p>
          <p>${SITE.legalName} is a professional intermodal transportation company specializing in the safe, reliable, and efficient hauling of international import and export shipping containers from maritime ports to regional and inland destinations.</p>
          ${socials ? `<div class="socials">${socials}</div>` : ""}
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="fleet.html">Our Fleet</a></li>
            <li><a href="services.html">Services</a></li>
          </ul>
        </div>
        <div>
          <h4>Get Moving</h4>
          <ul>
            <li><a href="${SITE.applyPage}">Apply to Drive</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="privacy.html">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="${telHref(SITE.phone)}">${show(SITE.phone)}</a></li>
            <li><a href="${mailHref(SITE.email)}">${show(SITE.email)}</a></li>
          </ul>
          <div class="footer-cta">
            <a class="btn btn--gold" href="${telHref(SITE.phone)}">Call Us</a>
            <a class="btn btn--outline" href="${SITE.applyPage}">Apply</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${SITE.legalName} All rights reserved.</span>      </div>
    </div>
  </footer>
  <nav class="mobile-bar" aria-label="Quick actions">
    <a class="primary" href="${telHref(SITE.phone)}">${ICONS.phone}Call</a>
    <a href="${mailHref(SITE.email)}">${ICONS.mail}Email</a>
    <a href="${SITE.applyPage}">${ICONS.truck}Apply to Drive</a>
  </nav>
  <div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"><button aria-label="Close">×</button><img alt=""></div>`;
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.outerHTML = renderHeader();
  if (f) f.outerHTML = renderFooter();

  // Jump to #section links (e.g. careers.html#apply) after the header is in place
  if (location.hash.length > 1) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "auto" }));
  }

  // Fill any [data-site="phone"] etc. in page content
  document.querySelectorAll("[data-site]").forEach(el => {
    const key = el.dataset.site;
    const v = SITE[key];
    if (v === undefined) return;
    el.innerHTML = show(v);
    if (el.tagName === "A") el.href = key === "phone" ? telHref(v) : key === "email" ? mailHref(v) : el.href;
  });

  // Links that should dial or email: <a data-site-href="phone|email">
  document.querySelectorAll("a[data-site-href]").forEach(a => {
    const key = a.dataset.siteHref;
    a.href = key === "phone" ? telHref(SITE.phone) : mailHref(SITE.email);
  });

  // Every "Apply" link goes to our driver form (Careers page)
  document.querySelectorAll("a[data-apply]").forEach(a => {
    a.href = SITE.applyPage;
    a.removeAttribute("target");
    a.removeAttribute("rel");
  });

  // Driver form: step 1 on our site, then Continue sends them to Tenstreet.
  // NOTE: this form does not save or send anything yet. It needs a secure
  // backend before it goes live (see conversation notes).
  const driverForm = document.getElementById("driver-form");
  if (driverForm) {
    // Until secure storage is connected, don't ask for SSN or license
    if (!SITE.collectSensitive) driverForm.querySelectorAll("[data-sensitive]").forEach(el => el.remove());
    const ssn = driverForm.querySelector("#d-ssn");
    const toggle = driverForm.querySelector(".ssn-toggle");
    const file = driverForm.querySelector("#d-license");
    const fileName = driverForm.querySelector(".upload__name");
    const err = driverForm.querySelector(".form-error");
    const MAX_MB = 10;

    // Auto-format SSN as 000-00-0000
    if (ssn) ssn.addEventListener("input", () => {
      const d = ssn.value.replace(/\D/g, "").slice(0, 9);
      ssn.value = d.length > 5 ? `${d.slice(0,3)}-${d.slice(3,5)}-${d.slice(5)}`
                : d.length > 3 ? `${d.slice(0,3)}-${d.slice(3)}` : d;
    });
    if (toggle) toggle.addEventListener("click", () => {
      const showing = ssn.type === "text";
      ssn.type = showing ? "password" : "text";
      toggle.textContent = showing ? "Show" : "Hide";
      toggle.setAttribute("aria-pressed", String(!showing));
    });

    if (file) file.addEventListener("change", () => {
      const f = file.files[0];
      if (!f) { fileName.textContent = ""; return; }
      if (f.size > MAX_MB * 1024 * 1024) {
        file.value = "";
        fileName.textContent = `That file is over ${MAX_MB} MB. Please choose a smaller photo.`;
        fileName.classList.add("bad");
        return;
      }
      fileName.classList.remove("bad");
      fileName.textContent = `✓ ${f.name}`;
    });

    // Clear the red outline as soon as a field is fixed
    const clear = e => (e.target.closest(".upload") || e.target).classList.remove("invalid");
    driverForm.addEventListener("input", clear);
    driverForm.addEventListener("change", clear);

    driverForm.addEventListener("submit", e => {
      e.preventDefault();
      err.textContent = "";
      driverForm.querySelectorAll(".invalid").forEach(el => el.classList.remove("invalid"));
      const bad = [...driverForm.querySelectorAll("input")].filter(i => !i.checkValidity());
      if (bad.length) {
        bad.forEach(i => (i.closest(".upload") || i).classList.add("invalid"));
        err.textContent = "Please fill in every required field before continuing.";
        bad[0].focus();
        return;
      }
      // TODO: securely submit the form data here before redirecting.
      window.location.href = SITE.tenstreetUrl;
    });
  }

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const scrim = document.querySelector(".nav-scrim");
  const setOpen = (open) => {
    document.body.classList.toggle("nav-open", open);
    toggle && toggle.setAttribute("aria-expanded", String(open));
  };
  toggle && toggle.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
  scrim && scrim.addEventListener("click", () => setOpen(false));
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => setOpen(false)));

  // Lightbox for galleries
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const img = lb.querySelector("img");
    document.querySelectorAll("[data-lightbox]").forEach(a => {
      a.addEventListener("click", e => {
        e.preventDefault();
        img.src = a.getAttribute("href");
        img.alt = a.querySelector("img")?.alt || "";
        lb.classList.add("open");
      });
    });
    const close = () => lb.classList.remove("open");
    lb.addEventListener("click", e => { if (e.target !== img) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  // Forms: not connected to a backend yet — show a preview message.
  document.querySelectorAll("form[data-preview-form]").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const ok = form.querySelector(".form-success");
      if (ok) { ok.classList.add("show"); ok.scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
  });
});
