// ===== การ์ดไทม์ไลน์: เลื่อนเข้าครั้งเดียวตอนเลื่อนมาถึง =====
const slideIn = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove("wait");
    slideIn.unobserve(e.target);
  });
});
document.querySelectorAll(".slide").forEach((el) => {
  if (el.getBoundingClientRect().top < window.innerHeight) return;
  el.classList.add("wait");
  slideIn.observe(el);
});

// ===== เส้นไทม์ไลน์เติมสีตามการเลื่อน =====
const timeline = document.querySelector(".timeline");
function followScroll() {
  const box = timeline.getBoundingClientRect();
  const filled = (window.innerHeight * 0.65 - box.top) / box.height;
  timeline.style.setProperty("--draw", Math.min(1, Math.max(0, filled)).toFixed(3));
}

// ===== เส้นใต้เมนูเลื่อนตามหน้าที่ดูอยู่ =====
const links = [...document.querySelectorAll(".nav-link")];
const line = document.getElementById("nav-line");
function moveLine() {
  const mark = window.scrollY + window.innerHeight * 0.35;
  let current = links[0];
  links.forEach((a) => {
    if (document.querySelector(a.getAttribute("href")).offsetTop <= mark) current = a;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = links[links.length - 1];
  links.forEach((a) => a.classList.toggle("current", a === current));
  line.style.width = current.offsetWidth + "px";
  line.style.left = current.offsetLeft + "px";
}

window.addEventListener("scroll", () => { followScroll(); moveLine(); }, { passive: true });
window.addEventListener("resize", () => { followScroll(); moveLine(); });
document.fonts.ready.then(() => { followScroll(); moveLine(); });
followScroll();
moveLine();

// ===== รูปกิจกรรม: เลื่อนเองช้าๆ และลากเลื่อนเองได้ =====
window.addEventListener("load", () => {
  const gallery = document.querySelector(".gallery");
  const track = document.querySelector(".gallery-track");
  if (!track.children.length) return;

  // รูปแนวนอนจับซ้อนกันเป็นคู่
  let pair = null;
  [...track.children].forEach((img) => {
    if (img.naturalWidth <= img.naturalHeight) { pair = null; return; }
    if (!pair || pair.children.length === 2) {
      pair = document.createElement("div");
      pair.className = "pair";
      track.insertBefore(pair, img);
    }
    pair.appendChild(img);
  });

  const photos = [...track.children];
  const addSet = () => photos.forEach((el) => track.appendChild(el.cloneNode(true)));
  let sets = 1;
  while (track.scrollWidth < gallery.clientWidth && sets < 8) { addSet(); sets++; }
  [...track.children].forEach((el) => track.appendChild(el.cloneNode(true))); // อีกครึ่งไว้วนต่อ
  track.querySelectorAll("img").forEach((img) => (img.draggable = false));

  const SPEED = 30; // พิกเซลต่อวินาที (มาก = เร็ว)
  const auto = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let position = 0, last = 0, hover = false, dragging = false, startX = 0, startScroll = 0, moved = 0;

  function tick(time) {
    const dt = Math.min(time - last, 100) / 1000;
    last = time;
    const half = track.scrollWidth / 2;
    if (auto && !hover && !dragging) {
      position = (position + SPEED * dt) % half;
      gallery.scrollLeft = position;
    } else {
      position = gallery.scrollLeft;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  gallery.addEventListener("pointerenter", () => (hover = true));
  gallery.addEventListener("pointerleave", () => (hover = false));
  gallery.addEventListener("pointercancel", () => (hover = false));
  gallery.addEventListener("pointerdown", (e) => {
    moved = 0;
    if (e.pointerType !== "mouse") return; // มือถือใช้การปัดตามปกติ
    dragging = true; startX = e.clientX; startScroll = gallery.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    moved = Math.abs(e.clientX - startX);
    gallery.scrollLeft = startScroll - (e.clientX - startX);
  });
  window.addEventListener("pointerup", () => (dragging = false));
  gallery.addEventListener("dragstart", (e) => e.preventDefault());
  // ถ้าเป็นการลาก ไม่ต้องเปิดลิงก์
  gallery.addEventListener("click", (e) => { if (moved > 5) e.preventDefault(); });
});
