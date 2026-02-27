/* AYDAR v2 shared JS (tiny) */
(function(){
  const root = document.documentElement;
  const saved = localStorage.getItem("aydar_theme");
  if(saved){ root.setAttribute("data-theme", saved); }

  // Build nav
  const navHost = document.getElementById("site-nav");
  if(navHost){
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const links = [
      ["Home","index.html"],
      ["Lighting","lighting.html"],
      ["Climate","climate.html"],
      ["Security","security.html"],
      ["App","app.html"],
      ["B2B","b2b.html"],
    ];

    navHost.innerHTML = `
      <header class="site">
        <div class="container">
          <div class="nav">
            <a class="brand" href="index.html" aria-label="AYDAR Home">
              <span class="logo" aria-hidden="true"></span>
              <span>AYDAR</span>
            </a>

            <nav class="navlinks" aria-label="Primary">
              ${links.map(([t,href]) => {
                const current = href === path ? `aria-current="page"` : "";
                return `<a href="${href}" ${current}>${t}</a>`;
              }).join("")}
            </nav>

            <div class="nav-cta">
              <button class="btn themeBtn" id="themeBtn" type="button" aria-label="Toggle theme">🌓</button>
              <a class="btn primary" href="index.html#contact">Get a quote</a>
            </div>
          </div>
        </div>
      </header>
    `;

    const themeBtn = document.getElementById("themeBtn");
    themeBtn?.addEventListener("click", () => {
      const next = (root.getAttribute("data-theme") === "light") ? "" : "light";
      if(next) root.setAttribute("data-theme", next);
      else root.removeAttribute("data-theme");
      localStorage.setItem("aydar_theme", next || "");
    });
  }

  // Smooth scroll for in-page anchors
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if(!a) return;
    const id = a.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    if(!el) return;
    e.preventDefault();
    el.scrollIntoView({behavior:"smooth", block:"start"});
    history.replaceState(null, "", `#${id}`);
  });

  // Fake submit (so site works even without backend)
  const form = document.querySelector("[data-aydar-form]");
  if(form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const out = document.getElementById("formStatus");
      if(out){
        out.textContent = "Thanks — we received your request. (Connect Formspree/Netlify Forms to make it send emails.)";
        out.style.display = "block";
      }
      form.reset();
    });
  }
})();
