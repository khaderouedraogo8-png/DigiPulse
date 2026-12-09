/* ==========================================================
   CONFIGURATION — DigiPulse
   ----------------------------------------------------------
   FORMSPREE_ID : identifiant existant récupéré dans le projet.
   Vérifiez dans votre tableau de bord Formspree que l'URL
   correspond bien à https://formspree.io/f/xgayvrey

   PORTFOLIO_MEDIA : passez à true (ou ajoutez le chemin) dès
   que vous déposez vos fichiers dans assets/portfolio/ afin
   d'éviter toute erreur 404 tant que les fichiers sont absents.
   ========================================================== */
const CONFIG = {
  FORMSPREE_ID: "xgayvrey",
  WHATSAPP_NUMBER: "22667576048",
  PORTFOLIO_MEDIA: {
    spbWebScreenshot: "assets/portfolio/spb-international.webp", // ex: "assets/portfolio/spb-international.webp"
    visuals: [
      { src: "assets/portfolio/visuel-community-manager.webp", title: "Visuel promotionnel — Community management", caption: "Création DigiPulse pour réseaux sociaux" },
      { src: "assets/portfolio/visuel-presence-en-ligne.webp", title: "Visuel promotionnel — Présence en ligne", caption: "Création DigiPulse pour réseaux sociaux" },
      { src: "assets/portfolio/visuel-monday.webp", title: "Visuel d'engagement hebdomadaire", caption: "Publication pour page professionnelle" },
      { src: "assets/portfolio/visuel-ramadan.webp", title: "Visuel de vœux — Ramadan", caption: "Création pour réseaux sociaux" }
    ],
    video: {
      src: "",    // ex: "assets/portfolio/video-pub.mp4"
      poster: ""  // ex: "assets/portfolio/video-poster.webp"
    }
  }
};

/* ---------- Menu mobile ---------- */
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const menuLabel = document.querySelector("[data-menu-label]");

function setMenu(open) {
  if (!menuToggle || !menu) return;
  menu.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  const label = open ? "Fermer le menu" : "Ouvrir le menu";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", label);
  if (menuLabel) menuLabel.textContent = label;
}

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.matchMedia("(min-width: 821px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}

/* ---------- Lien actif dans la navigation ---------- */
const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const trackedSections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && trackedSections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  trackedSections.forEach((sec) => navObserver.observe(sec));
}

/* ---------- Apparition au défilement (sections hors hero) ---------- */
const revealTargets = document.querySelectorAll(
  ".section-heading, .project, .service-card, .featured-entry-offer, .offer, .custom-quotes, .price-notes, .timeline li, .statement, .pillars article, .faq-item, .contact-copy, .contact-form, .marketing-scope, .media-slot"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}

/* ---------- Portfolio : chargement conditionnel des médias ---------- */
if (CONFIG.PORTFOLIO_MEDIA.spbWebScreenshot) {
  const spbLink = document.querySelector('[data-shot="assets/portfolio/spb-international.webp"]');
  if (spbLink) {
    const img = document.createElement("img");
    img.src = CONFIG.PORTFOLIO_MEDIA.spbWebScreenshot;
    img.alt = spbLink.dataset.shotAlt || "Aperçu du site SPB International";
    img.decoding = "async";
    img.onload = () => {
      spbLink.classList.add("has-shot");
      spbLink.prepend(img);
    };
  }
}

const visualSlots = Array.from(document.querySelectorAll("[data-media-slot]"));
(CONFIG.PORTFOLIO_MEDIA.visuals || []).forEach((item, index) => {
  const slot = visualSlots[index];
  if (!slot || !item || !item.src) return;
  const img = document.createElement("img");
  img.src = item.src;
  img.alt = item.title || "Réalisation graphique DigiPulse";
  img.decoding = "async";
  img.onload = () => {
    const grid = slot.closest(".media-showcase-grid");
    if (grid) grid.hidden = false;
    slot.innerHTML = "";
    slot.classList.add("is-populated");
    slot.appendChild(img);
    if (item.title || item.caption) {
      const cap = document.createElement("div");
      cap.className = "media-caption";
      if (item.title) {
        const h4 = document.createElement("h4");
        h4.textContent = item.title;
        cap.appendChild(h4);
      }
      if (item.caption) {
        const p = document.createElement("p");
        p.textContent = item.caption;
        cap.appendChild(p);
      }
      slot.appendChild(cap);
    }
  };
});

if (CONFIG.PORTFOLIO_MEDIA.video && CONFIG.PORTFOLIO_MEDIA.video.src) {
  const videoSlot = document.querySelector("[data-video-slot]");
  if (videoSlot) {
    const video = document.createElement("video");
    video.src = CONFIG.PORTFOLIO_MEDIA.video.src;
    if (CONFIG.PORTFOLIO_MEDIA.video.poster) {
      video.poster = CONFIG.PORTFOLIO_MEDIA.video.poster;
    }
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    const vgrid = videoSlot.closest(".media-showcase-grid");
    if (vgrid) vgrid.hidden = false;
    videoSlot.innerHTML = "";
    videoSlot.classList.add("is-populated");
    videoSlot.appendChild(video);
    const cap = document.createElement("div");
    cap.className = "media-caption";
    cap.innerHTML = "<h4>Vidéo publicitaire courte (15 à 20 s)</h4><p>Montage promotionnel optimisé pour les réseaux sociaux.</p>";
    videoSlot.appendChild(cap);
  }
}

/* ---------- Pré-remplissage du formulaire depuis les services / offres ---------- */
const serviceSelect = document.getElementById("f-besoin");
const messageInput = document.getElementById("f-message");
const nameInput = document.getElementById("f-nom");

document.querySelectorAll("[data-prefill-service]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const service = trigger.getAttribute("data-prefill-service");
    const note = trigger.getAttribute("data-prefill-note");
    if (serviceSelect && service) {
      serviceSelect.value = service;
      serviceSelect.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (messageInput && note && !messageInput.value.trim()) {
      messageInput.value = note;
      messageInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 350);
    }
  });
});

/* ---------- Formulaire de contact (Formspree) ---------- */
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
const formSubmit = document.querySelector("[data-form-submit]");

let isSubmitting = false;
let cooldownUntil = 0;

function whatsappUrl(text) {
  return "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function setStatus(type, message, withWhatsApp) {
  if (!formStatus) return;
  formStatus.className = "form-status" + (type ? " is-" + type : "");
  formStatus.textContent = message;
  if (withWhatsApp) {
    const a = document.createElement("a");
    a.href = whatsappUrl("Bonjour DigiPulse, je souhaite présenter mon projet et demander un devis.");
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "Écrire sur WhatsApp";
    formStatus.append(" ", a);
  }
}

function fieldError(field, message) {
  const el = contactForm.querySelector('[data-error-for="' + field.name + '"]');
  if (el) el.textContent = message;
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}

function validateField(field) {
  const value = field.value.trim();
  let message = "";

  if (field.name === "nom") {
    if (value.length < 2) message = "Indiquez votre nom complet (2 caractères minimum).";
  } else if (field.name === "email") {
    if (!value) message = "Indiquez votre adresse e-mail.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Cette adresse e-mail ne semble pas valide.";
  } else if (field.name === "whatsapp") {
    const digits = value.replace(/\D/g, "");
    if (!value) message = "Indiquez votre numéro WhatsApp.";
    else if (digits.length < 8 || digits.length > 15) message = "Indiquez un numéro WhatsApp valide (ex. +226 67 57 60 48).";
  } else if (field.name === "besoin") {
    if (!value) message = "Choisissez le service recherché.";
  } else if (field.name === "message") {
    if (value.length < 10) message = "Décrivez votre besoin en quelques mots (10 caractères minimum).";
  }

  fieldError(field, message);
  return !message;
}

if (contactForm) {
  const requiredNames = ["nom", "email", "whatsapp", "besoin", "message"];
  const fields = Array.from(contactForm.querySelectorAll("input[name], select[name], textarea[name]"))
    .filter((f) => requiredNames.includes(f.name));

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) return;
    if (Date.now() < cooldownUntil) {
      setStatus("error", "Votre demande vient déjà d'être envoyée. Patientez quelques secondes avant un nouvel envoi.");
      return;
    }

    const formData = new FormData(contactForm);

    // Anti-spam (honeypot)
    if (formData.get("_gotcha")) return;

    const results = fields.map(validateField);
    const firstInvalid = fields[results.indexOf(false)];
    if (firstInvalid) {
      setStatus("error", "Merci de corriger les champs indiqués avant l'envoi.");
      firstInvalid.focus();
      return;
    }

    const id = (CONFIG.FORMSPREE_ID || "").trim();
    if (!id || /VOTRE|YOUR/i.test(id)) {
      setStatus("error", "Le formulaire n'est pas encore activé : votre message n'a pas été envoyé. Contactez-nous directement :", true);
      return;
    }

    isSubmitting = true;
    setStatus("loading", "Envoi de votre demande en cours…");
    if (formSubmit) formSubmit.disabled = true;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("https://formspree.io/f/" + encodeURIComponent(id), {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        signal: controller.signal
      });

      if (!response.ok) {
        let detail = "";
        try {
          const data = await response.json();
          if (data && Array.isArray(data.errors) && data.errors.length) {
            detail = data.errors.map((e) => e.message).join(" ");
          }
        } catch (_) { /* réponse non JSON */ }
        throw new Error(detail || "HTTP " + response.status);
      }

      contactForm.reset();
      fields.forEach((f) => fieldError(f, ""));
      cooldownUntil = Date.now() + 5000;
      setStatus("success", "Merci ! Votre demande a bien été transmise. DigiPulse vous répondra dès que possible.");
    } catch (err) {
      setStatus("error", "L'envoi a échoué pour le moment. Réessayez dans un instant ou contactez-nous directement :", true);
    } finally {
      clearTimeout(timeout);
      isSubmitting = false;
      if (formSubmit) formSubmit.disabled = false;
    }
  });
}
