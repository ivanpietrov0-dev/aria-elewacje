const SITE_CONTACT = Object.freeze({
  phone: "532 207 648",
  phoneHref: "+48532207648",
  email: "kamilkasprzak001@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61574496834024",
  address: "Droga Męczenników Majdanka 34/42, Lublin, Poland",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Droga%20M%C4%99czennik%C3%B3w%20Majdanka%2034%2F42%2C%20Lublin%2C%20Poland",
  location: "Lublin i okolice",
});

const FORM_SUBJECT = "Zapytanie o elewację — ARIA";

const contactTextNodes = document.querySelectorAll("[data-contact]");
const contactLinks = document.querySelectorAll("[data-contact-link]");
const form = document.querySelector("#quoteForm");
const statusNode = document.querySelector("#formStatus");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#primaryNav");
const filterButtons = document.querySelectorAll("[data-filter]");
const portfolioCards = document.querySelectorAll("[data-category]");

function setContactData() {
  contactTextNodes.forEach((node) => {
    const key = node.dataset.contact;

    if (key && SITE_CONTACT[key]) {
      node.textContent = SITE_CONTACT[key];
    }
  });

  contactLinks.forEach((link) => {
    const type = link.dataset.contactLink;

    if (type === "phone") {
      link.href = `tel:${SITE_CONTACT.phoneHref}`;
    }

    if (type === "email") {
      link.href = `mailto:${SITE_CONTACT.email}`;
    }

    if (type === "maps") {
      link.href = SITE_CONTACT.mapsUrl;
    }

    if (type === "facebook") {
      link.href = SITE_CONTACT.facebook;
    }
  });
}

function fieldValue(formData, key) {
  return String(formData.get(key) || "").trim();
}

function buildEmailBody(formData) {
  const lines = [
    "Dzień dobry,",
    "",
    "Proszę o kontakt w sprawie wyceny elewacji.",
    "",
    `Imię i nazwisko: ${fieldValue(formData, "name")}`,
    `Telefon: ${fieldValue(formData, "phone")}`,
    `Miejscowość: ${fieldValue(formData, "city")}`,
    `Typ budynku: ${fieldValue(formData, "building")}`,
    `Powierzchnia elewacji: ${fieldValue(formData, "area")}`,
    `Interesujący styl: ${fieldValue(formData, "style")}`,
    `Zakres prac: ${fieldValue(formData, "scope")}`,
    `Planowany termin: ${fieldValue(formData, "timeline")}`,
    "",
    "Wiadomość:",
    fieldValue(formData, "message") || "Brak dodatkowej wiadomości.",
    "",
    "Wysłane z formularza strony ARIA Kamil Kasprzak.",
  ];

  return lines.join("\n");
}

function buildMailtoUrl(formData) {
  const subject = encodeURIComponent(FORM_SUBJECT);
  const body = encodeURIComponent(buildEmailBody(formData));

  return `mailto:${SITE_CONTACT.email}?subject=${subject}&body=${body}`;
}

function handleQuoteSubmit(event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    statusNode.textContent = "Uzupełnij wymagane pola formularza, żeby przygotować zapytanie.";
    statusNode.className = "form-status is-error";
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const mailtoUrl = buildMailtoUrl(formData);
  const name = fieldValue(formData, "name");

  statusNode.innerHTML = "";

  const message = document.createElement("span");
  message.textContent = `${name}, dziękujemy. Przygotowaliśmy gotową wiadomość e-mail z danymi z formularza.`;

  const link = document.createElement("a");
  link.href = mailtoUrl;
  link.textContent = "Otwórz wiadomość ponownie";

  statusNode.className = "form-status is-success";
  statusNode.append(message, " ", link);

  window.location.href = mailtoUrl;
}

function setMobileMenu(open) {
  document.body.classList.toggle("nav-open", open);
  navToggle?.setAttribute("aria-expanded", String(open));
}

function initMobileMenu() {
  if (!navToggle || !nav) {
    return;
  }

  navToggle.addEventListener("click", () => {
    setMobileMenu(!document.body.classList.contains("nav-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });
}

function initPortfolioFilters() {
  if (!filterButtons.length || !portfolioCards.length) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";

      filterButtons.forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });

      portfolioCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const visible = filter === "all" || categories.includes(filter);

        card.classList.toggle("is-hidden", !visible);
      });
    });
  });
}

setContactData();
initMobileMenu();
initPortfolioFilters();

if (form && statusNode) {
  form.addEventListener("submit", handleQuoteSubmit);
}
