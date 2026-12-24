
const chapters = [...document.querySelectorAll(".chapter")];
const indicator = document.getElementById("chapterIndicator");

let currentChapter = 0;

function showChapter(number) {
  if (number < 0 || number >= chapters.length) return;

  chapters.forEach((chapter, index) => {
    chapter.classList.toggle("active", index === number);
  });

  currentChapter = number;

  if (number === 0) {
    indicator.textContent = "A LITTLE STORY · 01 / 06";
  } else {
    indicator.textContent = `CHAPTER ${String(number).padStart(2, "0")} · 06`;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    showChapter(Number(button.dataset.next));
  });
});

document.getElementById("restartButton").addEventListener("click", () => {
  showChapter(0);
});

document.getElementById("homeLink").addEventListener("click", event => {
  event.preventDefault();
  showChapter(0);
});

// Create background stars
const starContainer = document.getElementById("stars");

for (let i = 0; i < 110; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration = 2 + Math.random() * 4 + "s";
  starContainer.appendChild(star);
}

// Create snowfall
const snowContainer = document.getElementById("snow");

for (let i = 0; i < 32; i++) {
  const snowflake = document.createElement("span");
  snowflake.className = "snowflake";
  snowflake.textContent = "❄";
  snowflake.style.left = Math.random() * 100 + "%";
  snowflake.style.fontSize = 7 + Math.random() * 10 + "px";
  snowflake.style.animationDuration = 8 + Math.random() * 12 + "s";
  snowflake.style.animationDelay = Math.random() * 12 + "s";
  snowContainer.appendChild(snowflake);
}

// Stars in the mountain scene
const mountainStars = document.getElementById("mountainStars");

for (let i = 0; i < 90; i++) {
  const star = document.createElement("span");
  star.className = "mountain-star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 75 + "%";
  star.style.opacity = 0.3 + Math.random() * 0.7;
  mountainStars.appendChild(star);
}

// The little tuc tuc tuc memory
const tucButton = document.getElementById("tucButton");
const tucText = document.getElementById("tucText");
const tucCaption = document.getElementById("tucCaption");

tucButton.addEventListener("click", () => {
  tucText.textContent = "TUC TUC TUC!";
  tucCaption.textContent = "An incoming call from Manal. ❤️";

  tucText.animate(
    [
      { transform: "scale(1)", opacity: 0.5 },
      { transform: "scale(1.12)", opacity: 1 },
      { transform: "scale(1)", opacity: 1 }
    ],
    { duration: 650, easing: "ease-out" }
  );

  tucButton.textContent = "Again? ♡";

  setTimeout(() => {
    tucText.textContent = "tuc tuc tuc...";
    tucCaption.textContent = "A little phrase that always makes me smile.";
  }, 2500);
});

// Look up at the stars
document.getElementById("lookUpButton").addEventListener("click", () => {
  const scene = document.querySelector(".mountain-scene");
  scene.classList.toggle("starry-mode");

  if (scene.classList.contains("starry-mode")) {
    scene.style.boxShadow = "0 0 70px rgba(128, 184, 225, .35)";
    document.getElementById("lookUpButton").textContent =
      "A sky full of stars ✦";
  } else {
    scene.style.boxShadow = "none";
    document.getElementById("lookUpButton").textContent =
      "Look up at the stars ✦";
  }
});

// Sound button: visual toggle only for now
const soundButton = document.getElementById("soundButton");
const soundIcon = document.getElementById("soundIcon");
let soundEnabled = false;

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundIcon.textContent = soundEnabled ? "♪" : "♫";
  soundButton.title = soundEnabled
    ? "Ambient sound selected"
    : "Ambient sound off";
});

showChapter(0);
