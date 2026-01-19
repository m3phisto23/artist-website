const countries = [
  {
    name: "France",
    flag: "🇫🇷",
    capital: "Paris",
    currency: "Euro",
    aliases: ["french republic"],
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    capital: "Berlin",
    currency: "Euro",
    aliases: ["federal republic of germany"],
  },
  {
    name: "Spain",
    flag: "🇪🇸",
    capital: "Madrid",
    currency: "Euro",
    aliases: ["kingdom of spain"],
  },
  {
    name: "Italy",
    flag: "🇮🇹",
    capital: "Rome",
    currency: "Euro",
    aliases: ["italian republic"],
  },
  {
    name: "Sweden",
    flag: "🇸🇪",
    capital: "Stockholm",
    currency: "Swedish krona",
    aliases: ["kingdom of sweden", "krona", "sek"],
  },
  {
    name: "Norway",
    flag: "🇳🇴",
    capital: "Oslo",
    currency: "Norwegian krone",
    aliases: ["kingdom of norway", "krone", "nok"],
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    capital: "London",
    currency: "Pound sterling",
    aliases: ["uk", "great britain", "britain", "gb", "sterling"],
  },
  {
    name: "Poland",
    flag: "🇵🇱",
    capital: "Warsaw",
    currency: "Polish zloty",
    aliases: ["republic of poland", "zloty", "pln"],
  },
  {
    name: "Greece",
    flag: "🇬🇷",
    capital: "Athens",
    currency: "Euro",
    aliases: ["hellenic republic"],
  },
  {
    name: "Portugal",
    flag: "🇵🇹",
    capital: "Lisbon",
    currency: "Euro",
    aliases: ["portuguese republic"],
  },
  {
    name: "Switzerland",
    flag: "🇨🇭",
    capital: "Bern",
    currency: "Swiss franc",
    aliases: ["swiss confederation", "franc", "chf"],
  },
  {
    name: "Netherlands",
    flag: "🇳🇱",
    capital: "Amsterdam",
    currency: "Euro",
    aliases: ["holland", "kingdom of the netherlands"],
  },
  {
    name: "Belgium",
    flag: "🇧🇪",
    capital: "Brussels",
    currency: "Euro",
    aliases: ["kingdom of belgium"],
  },
  {
    name: "Austria",
    flag: "🇦🇹",
    capital: "Vienna",
    currency: "Euro",
    aliases: ["republic of austria"],
  },
  {
    name: "Ireland",
    flag: "🇮🇪",
    capital: "Dublin",
    currency: "Euro",
    aliases: ["republic of ireland", "eire"],
  },
];

const promptSteps = [
  "Which country does this flag belong to?",
  "Nice! What is the capital city?",
  "Final step: what currency is used there?",
];

const flagEl = document.getElementById("flag");
const promptEl = document.getElementById("prompt");
const formEl = document.getElementById("guess-form");
const inputEl = document.getElementById("guess-input");
const feedbackEl = document.getElementById("feedback");
const summaryEl = document.getElementById("summary");
const summaryTextEl = document.getElementById("summary-text");
const playAgainBtn = document.getElementById("play-again");

let currentCountry = null;
let stepIndex = 0;

const normalize = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

const getAnswerBank = (country, step) => {
  if (step === 0) {
    return [country.name, ...country.aliases];
  }
  if (step === 1) {
    return [country.capital];
  }
  return [country.currency, ...country.aliases];
};

const updateView = () => {
  flagEl.textContent = currentCountry.flag;
  promptEl.textContent = promptSteps[stepIndex];
  feedbackEl.textContent = "";
  feedbackEl.classList.remove("is-error");
  inputEl.value = "";
  inputEl.focus();
};

const startGame = () => {
  const randomIndex = Math.floor(Math.random() * countries.length);
  currentCountry = countries[randomIndex];
  stepIndex = 0;
  summaryEl.hidden = true;
  formEl.closest("section").hidden = false;
  updateView();
};

const showSummary = () => {
  summaryTextEl.textContent = `You identified ${currentCountry.name} — ${currentCountry.capital} — ${currentCountry.currency}.`;
  summaryEl.hidden = false;
  formEl.closest("section").hidden = true;
};

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const guess = normalize(inputEl.value);
  const validAnswers = getAnswerBank(currentCountry, stepIndex).map(normalize);

  if (validAnswers.includes(guess)) {
    feedbackEl.textContent = "Correct!";
    feedbackEl.classList.remove("is-error");
    stepIndex += 1;

    if (stepIndex >= promptSteps.length) {
      showSummary();
    } else {
      updateView();
    }
  } else {
    feedbackEl.textContent = "Not quite — try again.";
    feedbackEl.classList.add("is-error");
  }
});

playAgainBtn.addEventListener("click", () => {
  startGame();
});

startGame();
