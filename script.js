/* ==========================================================
   CONFIGURATION — à renseigner avant le déploiement définitif
   ----------------------------------------------------------
   FORMSPREE_ID : l'identifiant de votre formulaire Formspree.
   Il se trouve dans l'URL de votre formulaire, par exemple :
   https://formspree.io/f/abcdwxyz  ->  FORMSPREE_ID = "abcdwxyz"
   Tant qu'il est vide, le formulaire n'envoie rien et invite
   le visiteur à écrire sur WhatsApp.
   ========================================================== */
const CONFIG = {
  FORMSPREE_ID: "xgayvrey",
  WHATSAPP_NUMBER: "22667576048"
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
  window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}

/* ---------- Apparition au défilement (sections hors hero) ---------- */
const revealTargets = document.querySelectorAll(
  ".section-heading, .project, .service-card, .complementary, .offer, .price-notes, .timeline li, .statement, .pillars article, .contact-copy, .contact-form"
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
    { threshold: 0.1 }
  );
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}

/* ---------- Portfolio : remplace l'aperçu CSS par une vraie capture si elle existe ----------
   Déposez simplement assets/portfolio/spb-international.webp et
   assets/portfolio/luxury-auto-parts.webp (ratio 16:10 conseillé). */
document.querySelectorAll("[data-shot]").forEach((link) => {
  const probe = new Image();
  probe.onload = () => {
    probe.alt = link.dataset.shotAlt || "";
    probe.loading = "lazy";
    probe.decoding = "async";
    link.classList.add("has-shot");
    link.prepend(probe);
  };
  probe.src = link.dataset.shot;
});

/* ---------- Formulaire de contact (Formspree) ---------- */
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
const formSubmit = document.querySelector("[data-form-submit]");

function whatsappUrl(text) {
  return "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function setStatus(type, message, withWhatsApp) {
  if (!formStatus) return;
  formStatus.className = "form-status" + (type ? " is-" + type : "");
  formStatus.textContent = message;
  if (withWhatsApp) {
    const a = document.createElement("a");
    a.href = whatsappUrl("Bonjour DigiPulse, je souhaite présenter mon projet.");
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
    if (value.length < 2) message = "Indiquez votre nom (2 caractères minimum).";
  } else if (field.name === "email") {
    if (!value) message = "Indiquez votre adresse e-mail.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Cette adresse e-mail ne semble pas valide.";
  } else if (field.name === "besoin") {
    if (!value) message = "Choisissez un type de prestation.";
  } else if (field.name === "message") {
    if (value.length < 10) message = "Décrivez votre projet en quelques mots (10 caractères minimum).";
  }
  fieldError(field, message);
  return !message;
}

if (contactForm) {
  const fields = Array.from(contactForm.querySelectorAll("input[name], select[name], textarea[name]"))
    .filter((f) => ["nom", "email", "besoin", "message"].includes(f.name));

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    // Anti-spam (honeypot) : un champ caché rempli signale un robot, on abandonne sans rien envoyer.
    if (formData.get("_gotcha")) return;

    const results = fields.map(validateField);
    const firstInvalid = fields[results.indexOf(false)];
    if (firstInvalid) {
      setStatus("error", "Corrigez les champs indiqués puis renvoyez le formulaire.");
      firstInvalid.focus();
      return;
    }

    const id = (CONFIG.FORMSPREE_ID || "").trim();
    if (!id || /VOTRE|YOUR/i.test(id)) {
      setStatus("error", "Le formulaire n'est pas encore activé : votre message n'a pas été envoyé. Contactez-nous directement :", true);
      return;
    }

    setStatus("loading", "Envoi en cours…");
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

      // Succès affiché uniquement après confirmation de Formspree (réponse 2xx).
      contactForm.reset();
      fields.forEach((f) => fieldError(f, ""));
      setStatus("success", "Merci, votre demande a bien été envoyée. Nous vous répondons dès que possible.");
    } catch (err) {
      setStatus("error", "L'envoi a échoué. Réessayez dans un instant ou contactez-nous directement :", true);
    } finally {
      clearTimeout(timeout);
      if (formSubmit) formSubmit.disabled = false;
    }
  });
}
