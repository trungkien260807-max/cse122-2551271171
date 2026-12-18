const toggle = document.querySelector(".cong-gat");
function changeTheme(dark) {
  document.body.classList.toggle("toi", dark);
  toggle.setAttribute("aria-checked", String(dark));
  document.querySelector("footer").textContent =
    "Đây là giao diện ở chế độ " + (dark ? "TỐI" : "SÁNG") + " (đang bật).";
}
let initial = false;
try {
  initial = localStorage.getItem("ex22-theme") === "dark";
} catch {}
changeTheme(initial);
toggle.addEventListener("click", () => {
  const dark = !document.body.classList.contains("toi");
  changeTheme(dark);
  try {
    localStorage.setItem("ex22-theme", dark ? "dark" : "light");
  } catch {}
});
