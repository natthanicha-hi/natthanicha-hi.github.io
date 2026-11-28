// สลับภาษา TH / EN (เปิดครั้งแรกเป็นไทย และจำภาษาที่เลือกไว้)
function setLanguage(lang) {
  const words = window.LANG[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = words[el.dataset.i18n]));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = words[el.dataset.i18nPh]));
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  document.getElementById("form-status").textContent = "";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  window.dispatchEvent(new Event("resize"));
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
let saved = "th";
try { saved = localStorage.getItem("lang") === "en" ? "en" : "th"; } catch (e) {}
setLanguage(saved);
