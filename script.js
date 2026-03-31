const lines = document.querySelectorAll(".line");

// Show poem line by line
lines.forEach((line, index) => {
  setTimeout(() => {
    line.style.opacity = 1;
    line.style.transform = "translateY(0)";
  }, index * 2000); // 2 seconds per line
});

// Create floating star particles
function createStar() {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.top = Math.random() * window.innerHeight + "px";
  star.style.left = Math.random() * window.innerWidth + "px";
  star.style.width = 1 + Math.random() * 3 + "px";
  star.style.height = star.style.width;
  document.body.appendChild(star);

  setTimeout(() => star.remove(), 5000);
}

// Make stars appear continuously
setInterval(createStar, 200);
// Create floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = 8 + Math.random() * 12 + "px"; // vary size
  heart.style.animationDuration = 3 + Math.random() * 4 + "s"; // vary speed
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

// Make hearts appear continuously
setInterval(createHeart, 400);

lines.forEach((line, index) => {
  setTimeout(() => {
    line.style.opacity = 1;
    line.style.transform = "translateY(0)";
  }, index * 3000);
});
const btn = document.getElementById('play-btn');
const iframe = document.getElementById('spotify-audio');

const music = document.getElementById('bg-music');
music.volume = 0; // start silent
music.play();

let vol = 0;
const fade = setInterval(() => {
  if (vol < 0.5) { // adjust max volume (0-1)
    vol += 0.01;
    music.volume = vol;
  } else {
    clearInterval(fade);
  }
}, 100); // increases volume gradually