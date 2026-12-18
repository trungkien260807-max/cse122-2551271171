const form = document.querySelector(".the-dk");
const fields = Array.from(form.querySelectorAll("input"));
const statusBox = form.querySelector("output");
const checks = [
  (v) => (v.trim().length >= 2 ? "" : "Họ và tên phải có ít nhất 2 ký tự"),
  (v) =>
    /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(v.trim()) &&
    !fields[1].validity.typeMismatch
      ? ""
      : "Email không hợp lệ, hãy kiểm tra tên miền",
  (v) => (v.length >= 6 ? "" : "Mật khẩu phải có ít nhất 6 ký tự"),
  (v) =>
    !v
      ? "Vui lòng nhập lại mật khẩu"
      : v !== fields[2].value
        ? "Mật khẩu xác nhận không khớp"
        : "",
];
function validate(i) {
  const field = fields[i],
    error = checks[i](field.value);
  field.className = error ? "loi" : "ok";
  field.setAttribute("aria-invalid", Boolean(error));
  const message = field.nextElementSibling;
  message.className = "tb " + field.className;
  message.textContent = error ? "✗ " + error : "✓ Hợp lệ";
  return !error;
}
fields.forEach((field, i) =>
  field.addEventListener("input", () => {
    statusBox.textContent = "";
    validate(i);
    if (i === 2 && (fields[3].value || fields[3].className)) validate(3);
  }),
);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const valid = fields.map((field, i) => validate(i));
  if (valid.every(Boolean)) statusBox.textContent = "Thông tin đăng ký hợp lệ.";
  else fields[valid.indexOf(false)].focus();
});
