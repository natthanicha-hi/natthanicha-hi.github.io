// ===== เมนูสามขีดบนมือถือ =====
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
// กดเลือกหัวข้อ กดนอกเมนู หรือกด Esc แล้วเมนูปิด
document.addEventListener("click", (e) => {
  if (e.target.closest(".nav-link") || !e.target.closest("header")) setMenu(false);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
