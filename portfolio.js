const locales = ["en", "fr"];
const translations = [...document.querySelectorAll("[data-fr]")].map((element) => ({
  element, en: element.textContent, fr: element.dataset.fr
}));
const ariaTranslations = [...document.querySelectorAll("[data-fr-aria]")].map((element) => ({
  element, en: element.getAttribute("aria-label"), fr: element.dataset.frAria
}));
const languageButtons = [...document.querySelectorAll("[data-language]")];
const routeButtons = [...document.querySelectorAll("button[data-route]")];
const diagram = document.querySelector(".system");
const example = document.querySelector("#workflow-example");
const explanation = document.querySelector("#workflow-explanation");
const routes = {
  sql: {
    en: ["Which skills appear most often in data engineering postings?", "The router uses SQL for exact counts and trends across the dataset."],
    fr: ["Quelles compétences reviennent le plus souvent dans les offres d’ingénierie des données ?", "Le routeur utilise SQL pour calculer les comptages et les tendances à partir du corpus."]
  },
  vector: {
    en: ["Which postings match a profile with Python and experience building APIs?", "The router searches the embeddings in pgvector to retrieve relevant postings for the grounded answer."],
    fr: ["Quelles offres correspondent à un profil qui connaît Python et sait développer des API ?", "Le routeur interroge les embeddings dans pgvector pour retrouver les offres pertinentes et étayer la réponse."]
  }
};

function setRoute(route) {
  diagram.dataset.route = route;
  for (const button of routeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.route === route));
  }
  const [question, details] = routes[route][document.documentElement.lang];
  example.textContent = question;
  explanation.textContent = details;
}

function setLanguage(language) {
  document.documentElement.lang = language;
  for (const translation of translations) translation.element.textContent = translation[language];
  for (const translation of ariaTranslations) {
    translation.element.setAttribute("aria-label", translation[language]);
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
  setRoute(diagram.dataset.route);
  try { localStorage.setItem("portfolio-language", language); } catch {}
}

for (const button of languageButtons) {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
}
for (const button of routeButtons) {
  button.addEventListener("click", () => setRoute(button.dataset.route));
}

let savedLanguage;
try { savedLanguage = localStorage.getItem("portfolio-language"); } catch {}
if (locales.includes(savedLanguage)) setLanguage(savedLanguage);

const players = [...document.querySelectorAll(".project-demo video")];
for (const player of players) {
  player.addEventListener("play", () => {
    for (const other of players) if (other !== player) other.pause();
  });
}
