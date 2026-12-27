const phrases = [
  "full-stack web applications.",
  "secure Flask & SQLite systems.",
  "clean Bootstrap interfaces."
];

const el = document.getElementById("typewriter");
let p = 0, i = 0, deleting = false;

function tick() {
  const text = phrases[p];
  el.textContent = text.slice(0, deleting ? --i : ++i);

  let delay = deleting ? 45 : 85;
  if (!deleting && i === text.length) { deleting = true; delay = 1600; }
  else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 350; }

  setTimeout(tick, delay);
}

tick();