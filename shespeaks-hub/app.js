// 1. Mood Buddy Data & Interactivity
const affirmations = {
  inspired: "Your ideas can shape the future of technology. Build something bold today!",
  calm: "Take a deep breath. Steady progress beats rushed perfection.",
  stressed: "It's okay to pause. Break your problem into one small step and start there.",
  proud: "Celebrate your win! Every bug fixed and concept learned is real growth."
};

const moodButtons = document.querySelectorAll(".mood-buttons button");
const moodOutput = document.getElementById("mood-output");

// Restore last saved mood from localStorage
const savedMood = localStorage.getItem("lastMood");
if (savedMood && affirmations[savedMood]) {
  moodOutput.textContent = `Last check-in (${savedMood}): ${affirmations[savedMood]}`;
}

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    moodOutput.textContent = `${mood.toUpperCase()}: ${affirmations[mood]}`;
    localStorage.setItem("lastMood", mood);
  });
});

// 2. Load Local JSON Resources
async function loadResources() {
  const list = document.getElementById("resources-list");
  try {
    const response = await fetch("resources.json");
    const items = await response.json();

    list.innerHTML = items
      .map(
        (item) => `
          <li>
            <strong>${item.title}</strong> (${item.category}):
            <a href="${item.url}" target="_blank" rel="noopener">Visit</a>
          </li>`
      )
      .join("");
  } catch (error) {
    list.innerHTML = "<li>Could not load resources. Make sure you are using a local server (e.g., VS Code Live Server).</li>";
    console.error("JSON Load Error:", error);
  }
}

loadResources();

// 3. Fetch Live Stories from a REST API
const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=4";
const storiesContainer = document.getElementById("stories-container");
const loadBtn = document.getElementById("load-stories-btn");

async function fetchStories() {
  storiesContainer.innerHTML = "<p>Loading live stories...</p>";
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const posts = await response.json();

    storiesContainer.innerHTML = posts
      .map(
        (post) => `
          <article class="story-item">
            <h3>${post.title}</h3>
            <p>${post.body}</p>
          </article>`
      )
      .join("");
  } catch (err) {
    storiesContainer.innerHTML = `<p>Unable to load stories right now. (${err.message})</p>`;
  }
}

loadBtn.addEventListener("click", fetchStories);
fetchStories();

// 4. Register Service Worker for PWA Support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => console.log("Service Worker registered!"))
      .catch((err) => console.error("SW registration failed:", err));
  });
}
