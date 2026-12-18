function greeting(hour) {
  if (hour < 12) return "Chào buổi sáng!";
  if (hour < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}
const digits = document.querySelectorAll(".digit");
function capNhat() {
  const now = new Date();
  const parts = [now.getHours(), now.getMinutes(), now.getSeconds()];
  parts.forEach((n, i) => {
    [Math.floor(n / 10), n % 10].forEach((value, j) => {
      const image = digits[2 * i + j];
      image.src = "images/0" + value + ".gif";
      image.alt = String(value);
    });
  });
  document
    .querySelector(".clock")
    .setAttribute(
      "aria-label",
      parts.map((n) => String(n).padStart(2, "0")).join(":"),
    );
  document.querySelector("#loi-chao").textContent = greeting(now.getHours());
}
capNhat();
setInterval(capNhat, 1000);
