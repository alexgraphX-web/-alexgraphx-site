/* =========================================================
   ALEXGRAPHX – scripts du site
   ========================================================= */

document.documentElement.classList.remove("no-js");
document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Langue de la page (EN ou FR) ---------- */
// Les pages françaises sont dans le dossier fr/ et ont <html lang="fr">
const IS_FR = document.documentElement.lang === "fr";
// Depuis fr/, il faut remonter d'un dossier pour trouver les images
const BASE = IS_FR ? "../" : "";
// Petits textes affichés par le code, dans les deux langues
const TXT = IS_FR
  ? {
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      notFound: "Projet introuvable",
      notFoundText: "Ce projet n'existe pas ou a été déplacé.",
      seeAllWork: "Voir toutes mes réalisations",
      work: "Réalisations",
      breadcrumb: "Fil d'Ariane",
      mission: "La mission",
      seeMore: "Voir d'autres projets",
      copied: "E-mail copié !",
      pressCopy: "Appuyez sur Ctrl+C pour copier",
      portrait: "Portrait d'Alexandra Gohlke",
      illu: "Version illustrée d'Alexandra, qui fait coucou",
      mascot: "Mascotte hamster d'Alexgraphx"
    }
  : {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      notFound: "Project not found",
      notFoundText: "This project doesn't exist or has moved.",
      seeAllWork: "See all my work",
      work: "Work",
      breadcrumb: "Breadcrumb",
      mission: "The Mission",
      seeMore: "See more projects",
      copied: "Email copied!",
      pressCopy: "Press Ctrl+C to copy",
      portrait: "Portrait of Alexandra Gohlke",
      illu: "Illustrated version of Alexandra, waving",
      mascot: "Alexgraphx hamster mascot"
    };

/* ---------- Menu mobile ---------- */
const burger = document.querySelector(".burger");
const nav = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");

function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? TXT.closeMenu : TXT.openMenu);
  siteHeader.classList.toggle("menu-open", open);
}

if (burger && nav && siteHeader) {
  burger.addEventListener("click", () => {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });

  // Ferme le menu quand on clique sur un lien ou qu'on appuie sur Échap
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // Referme le menu si on repasse en grand écran
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenu(false);
  });
}

/* ---------- Bouton de langue EN / FR ---------- */
// La version française (dossier fr/) est en ligne
const FRENCH_READY = true;

const langSwitch = document.querySelector(".lang-switch");
if (langSwitch) {
  const items = langSwitch.querySelectorAll(".lang-switch__item");
  const soon = langSwitch.querySelector(".lang-switch__soon");
  const startsFr = langSwitch.dataset.lang === "fr";
  let busy = false;

  const setLang = (fr) => {
    langSwitch.classList.toggle("is-fr", fr);
    items[0].classList.toggle("is-active", !fr);
    items[1].classList.toggle("is-active", fr);
  };
  setLang(startsFr);

  langSwitch.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    setLang(!startsFr); // la pastille glisse
    const delay = reduceMotion ? 0 : 450;

    if (!startsFr && !FRENCH_READY) {
      // Pas encore de version française : petit message puis retour
      soon.textContent = "French version coming soon";
      langSwitch.classList.add("show-soon");
      setTimeout(() => {
        langSwitch.classList.remove("show-soon");
        setLang(startsFr);
        busy = false;
      }, 1800);
      return;
    }

    // Page équivalente dans l'autre langue
    const page = location.pathname.split("/").pop() || "index.html";
    const target = (startsFr ? "../" : "fr/") + page + location.search + location.hash;
    setTimeout(() => (location.href = target), delay);
  });
}

/* ---------- En-tête plus compact au défilement ---------- */
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Lien actif dans le menu ---------- */
let currentPage = location.pathname.split("/").pop() || "index.html";
if (currentPage === "project.html") currentPage = "work.html"; // une page projet fait partie de "Work"
document.querySelectorAll(".site-nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

/* ---------- Cartes projets (à partir de js/projects.js) ---------- */
function createCard(project) {
  const card = document.createElement("a");
  card.className = "work-card reveal reveal--zoom";
  card.href = project.details ? `project.html?p=${project.slug}` : `work.html#${project.slug}`;
  card.id = project.slug;
  card.innerHTML = `
    <img src="${BASE}${project.image}" alt="${project.alt}" loading="lazy" width="1200" height="900">
    <span class="work-card__label">
      <strong>${project.title}</strong>
      <span>${project.type}</span>
    </span>`;
  return card;
}

// Page Work : tous les projets
const allWorkGrid = document.getElementById("all-work");
if (allWorkGrid && window.PROJECTS) {
  window.PROJECTS.forEach((project) => allWorkGrid.appendChild(createCard(project)));
}

const featuredGrid = document.getElementById("featured-work");
if (featuredGrid && window.PROJECTS) {
  window.PROJECTS.filter((p) => p.featured)
    .slice(0, 4)
    .forEach((project) => featuredGrid.appendChild(createCard(project)));
}

/* ---------- Page projet (project.html?p=slug) ---------- */
const projectRoot = document.getElementById("project");
if (projectRoot && window.PROJECTS) {
  const slug = new URLSearchParams(location.search).get("p");
  const project = window.PROJECTS.find((p) => p.slug === slug && p.details);
  const paragraphs = (list = []) => list.map((t) => `<p>${t}</p>`).join("");
  const figure = (img, extra = "") =>
    `<figure class="project-media ${extra} reveal reveal--zoom"><img src="${BASE}${img.image}" alt="${img.alt || ""}" loading="lazy"></figure>`;

  if (!project) {
    projectRoot.innerHTML = `
      <section class="project-head container">
        <h1 class="project-head__title">${TXT.notFound}</h1>
        <p class="project-head__subtitle">${TXT.notFoundText}</p>
        <p><a class="btn btn--light" href="work.html">${TXT.seeAllWork}</a></p>
      </section>`;
  } else {
    const d = project.details;
    document.title = d.subtitle
      ? `${project.title} – ${d.subtitle} | Alexgraphx`
      : `${project.title} – Alexgraphx`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && d.description) meta.setAttribute("content", d.description);
    // Adresse officielle de cette page projet (pour Google)
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = location.origin + location.pathname + "?p=" + project.slug;
    document.head.appendChild(canonical);
    // Même page dans l'autre langue (pour Google)
    const enUrl = location.origin + "/project.html?p=" + project.slug;
    const frUrl = location.origin + "/fr/project.html?p=" + project.slug;
    [["en", enUrl], ["fr", frUrl], ["x-default", enUrl]].forEach(([lang, href]) => {
      const alt = document.createElement("link");
      alt.rel = "alternate";
      alt.hreflang = lang;
      alt.href = href;
      document.head.appendChild(alt);
    });

    const blocks = (d.blocks || [])
      .map((b) => {
        if (b.images) {
          return `<div class="project-block project-block--pair">${b.images.map((img) => figure(img)).join("")}</div>`;
        }
        if (!b.text) {
          return `<div class="project-block project-block--full">${figure(b)}</div>`;
        }
        return `
          <div class="project-block project-block--split${b.reverse ? " is-reverse" : ""}">
            ${figure(b)}
            <div class="project-block__text reveal ${b.reverse ? "reveal--left" : "reveal--right"}">
              ${b.label ? `<p class="project-label">${b.label}</p>` : ""}
              ${b.title ? `<h2 class="project-title">${b.title}</h2>` : ""}
              ${paragraphs(b.text)}
            </div>
          </div>`;
      })
      .join("");

    projectRoot.innerHTML = `
      <section class="project-head container">
        <h1 class="project-head__title reveal">${project.title}</h1>
        <p class="project-head__subtitle reveal">${d.subtitle || project.type}</p>
        <nav class="breadcrumb reveal" aria-label="${TXT.breadcrumb}">
          <a href="work.html">${TXT.work}</a> <span aria-hidden="true">/</span> <span aria-current="page">${project.title}</span>
        </nav>
      </section>

      <hr class="divider container">

      ${d.intro ? `
      <section class="project-intro container">
        ${figure(d.intro)}
        <div class="project-intro__text reveal reveal--right">${paragraphs(d.intro.text)}</div>
      </section>
      <hr class="divider container">` : ""}

      ${d.mission ? `
      <section class="project-mission">
        <img class="project-mission__bg" src="${BASE}${d.mission.image}" alt="" loading="lazy">
        <div class="project-mission__content container reveal reveal--left">
          <h2 class="project-title">${TXT.mission}</h2>
          ${paragraphs(d.mission.text)}
        </div>
      </section>
      <hr class="divider container">` : ""}

      <section class="project-body container">${blocks}</section>

      <div class="project-back container reveal">
        <a class="btn btn--light" href="work.html">${TXT.seeMore}</a>
      </div>`;
  }
}

/* ---------- Carte About : photo -> illustration -> mascotte ---------- */
const flipCard = document.querySelector(".flip-card");
if (flipCard) {
  // Les 3 faces de la carte, dans l'ordre
  const FACES = [
    { cls: "is-photo", html: `<span class="flip-card__bg"><img src="${BASE}images/portrait.webp" alt="${TXT.portrait}"></span>` },
    { cls: "is-illu", html: `<span class="flip-card__bg"></span><img class="flip-card__pop" src="${BASE}images/about-illustration.webp" alt="${TXT.illu}">` },
    { cls: "is-mascot", html: `<span class="flip-card__bg"><img src="${BASE}images/about-mascot.webp" alt="${TXT.mascot}"></span>` }
  ];
  const AUTO_DELAY = 3500; // temps entre deux retournements (ms)

  const inner = flipCard.querySelector(".flip-card__inner");
  const sides = [
    flipCard.querySelector(".flip-card__face--front"),
    flipCard.querySelector(".flip-card__face--back")
  ];
  const dots = document.querySelectorAll(".flip-dots span");
  let index = 0; // face affichée
  let turns = 0; // nombre de demi-tours
  let timer = null;
  let paused = false;
  let visible = false;

  // Précharge les images pour un retournement fluide
  ["images/about-illustration.webp", "images/about-mascot.webp"].forEach((src) => {
    const img = new Image();
    img.src = BASE + src;
  });

  const fill = (side, face) => {
    side.className = side.className.replace(/\bis-\w+/g, "").trim() + " " + face.cls;
    side.innerHTML = face.html;
  };

  const flip = () => {
    index = (index + 1) % FACES.length;
    const hidden = sides[(turns + 1) % 2]; // le côté qui va apparaître
    fill(hidden, FACES[index]);
    turns += 1;
    inner.style.transform = `rotateY(${turns * 180}deg)`;
    dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
  };
  const start = () => {
    stop();
    if (!reduceMotion && !paused && visible) timer = setInterval(flip, AUTO_DELAY);
  };

  flipCard.addEventListener("click", () => {
    flip();
    start(); // repart de zéro après un clic
  });
  // Pause quand la souris est sur la carte (pas sur téléphone)
  flipCard.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") { paused = true; stop(); }
  });
  flipCard.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") { paused = false; start(); }
  });

  // Ne tourne que quand la carte est visible à l'écran
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  }, { threshold: 0.4 }).observe(flipCard);
}

/* ---------- Page Contact : copier l'email ---------- */
const emailBtn = document.querySelector(".contact__email");
if (emailBtn) {
  const status = document.querySelector(".contact__copied");
  emailBtn.addEventListener("click", async () => {
    const email = emailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = TXT.copied;
    } catch (e) {
      // Si la copie automatique est bloquée, on sélectionne le texte
      const range = document.createRange();
      range.selectNodeContents(emailBtn.querySelector(".contact__email-text"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      status.textContent = TXT.pressCopy;
    }
    clearTimeout(emailBtn._t);
    emailBtn._t = setTimeout(() => (status.textContent = ""), 2500);
  });
}

/* ---------- Apparition des éléments au défilement ---------- */
const revealItems = document.querySelectorAll(".reveal");
const brushes = document.querySelectorAll(".brush");

// Chaque coup de pinceau part au hasard vers la droite ou vers la gauche
brushes.forEach((brush) => {
  if (Math.random() < 0.5) brush.classList.add("brush--flip");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible", "is-painted");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item, index) => {
    // Petit décalage pour les éléments d'une même rangée
    item.style.transitionDelay = `${(index % 3) * 100}ms`;
    observer.observe(item);
  });

  // Les coups de pinceau se peignent quand ils arrivent à l'écran
  brushes.forEach((brush) => observer.observe(brush));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
  brushes.forEach((brush) => brush.classList.add("is-painted"));
}

/* ---------- Effet de profondeur sur la photo du haut ---------- */
const heroImg = document.querySelector(".hero__bg img");
if (heroImg && !reduceMotion) {
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        heroImg.style.setProperty("--parallax", `${y * 0.25}px`);
        ticking = false;
      });
    },
    { passive: true }
  );
}
