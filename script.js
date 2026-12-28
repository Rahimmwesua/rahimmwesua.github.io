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

// Project demo modal
const DEMOS = {
  "pharmacy": {
    title: "Pharmacy Management System",
    subtitle: "Inventory, suppliers, audit logs, and role-based access control.",
    note: "Screenshots from the Pharmacy Management System, with a narrated walkthrough.",
    items: [
      { type: "video", src: "assets/demos/pharmacy/demo.mp4", label: "Screenshot walkthrough (with voiceover)" },
      { type: "image", src: "assets/demos/pharmacy/shot-1.png", alt: "Pharmacy Management System screenshot 1", label: "Screenshot 1" },
      { type: "image", src: "assets/demos/pharmacy/shot-2.png", alt: "Pharmacy Management System screenshot 2", label: "Screenshot 2" },
      { type: "image", src: "assets/demos/pharmacy/shot-3.png", alt: "Pharmacy Management System screenshot 3", label: "Screenshot 3" },
      { type: "image", src: "assets/demos/pharmacy/shot-4.png", alt: "Pharmacy Management System screenshot 4", label: "Screenshot 4" },
      { type: "image", src: "assets/demos/pharmacy/shot-5.png", alt: "Pharmacy Management System screenshot 5", label: "Screenshot 5" },
      { type: "image", src: "assets/demos/pharmacy/shot-6.png", alt: "Pharmacy Management System screenshot 6", label: "Screenshot 6" }
    ]
  },
  "nexus-hub": {
    title: "Nexus Hub (HRMS)",
    subtitle: "HR and staff management with admin control center.",
    note: "Screen recording of the Nexus Hub HRMS.",
    items: [
      { type: "video", src: "assets/demos/nexus-hub/demo.mp4", label: "Nexus Hub walkthrough" }
    ]
  },
  "smart-transit": {
    title: "Smart Transit (STMS)",
    subtitle: "Bus ticketing and route search system.",
    note: "Demo media coming soon.",
    items: []
  },
  "e-invite": {
    title: "e-invite_tz",
    subtitle: "Digital invitation web application with API integration.",
    note: "Demo media coming soon.",
    items: []
  }
};

const demoModalEl = document.getElementById("demoModal");
const demoTitle = document.getElementById("demoModalLabel");
const demoSubtitle = document.getElementById("demoModalSubtitle");
const demoMedia = document.getElementById("demoMedia");
const demoNote = document.getElementById("demoNote");

function renderDemoItem(item) {
  if (item.type === "video") {
    const wrap = document.createElement("div");
    wrap.className = "demo-item";
    const video = document.createElement("video");
    video.className = "demo-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.src = item.src;
    if (item.poster) video.poster = item.poster;
    wrap.appendChild(video);
    if (item.label) {
      const cap = document.createElement("p");
      cap.className = "demo-caption";
      cap.textContent = item.label;
      wrap.appendChild(cap);
    }
    return wrap;
  }

  const wrap = document.createElement("div");
  wrap.className = "demo-item";
  const img = document.createElement("img");
  img.className = "demo-image";
  img.loading = "lazy";
  img.src = item.src;
  img.alt = item.alt || "Project screenshot";
  wrap.appendChild(img);
  if (item.label) {
    const cap = document.createElement("p");
    cap.className = "demo-caption";
    cap.textContent = item.label;
    wrap.appendChild(cap);
  }
  return wrap;
}

function openDemo(key) {
  const demo = DEMOS[key];
  if (!demo || !demoModalEl) return;

  demoTitle.textContent = demo.title;
  demoSubtitle.textContent = demo.subtitle || "";
  demoNote.textContent = demo.note || "";
  demoMedia.innerHTML = "";

  if (!demo.items || demo.items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "demo-empty";
    empty.innerHTML = '<i class="bi bi-images"></i><p class="mb-1 fw-semibold">Demo coming soon</p><p class="mb-0 small">Screenshots or a screen recording will be added here.</p>';
    demoMedia.appendChild(empty);
  } else {
    demo.items.forEach((item) => demoMedia.appendChild(renderDemoItem(item)));
  }

  const modal = bootstrap.Modal.getOrCreateInstance(demoModalEl);
  modal.show();
}

document.querySelectorAll(".js-demo-btn").forEach((btn) => {
  btn.addEventListener("click", () => openDemo(btn.dataset.demo));
});

// Stop video playback when the modal closes
if (demoModalEl) {
  demoModalEl.addEventListener("hidden.bs.modal", () => {
    demoMedia.querySelectorAll("video").forEach((v) => {
      v.pause();
      v.removeAttribute("src");
      v.load();
    });
    // Restore sources on next open by re-rendering; simplest is to clear.
    demoMedia.innerHTML = "";
  });
}