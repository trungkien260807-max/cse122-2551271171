const form = document.getElementById("frmCLB");
const result = document.getElementById("ketQua");
function clearResult() {
  result.classList.add("d-none");
  result.textContent = "";
}
form.addEventListener("input", clearResult);
form.addEventListener("reset", clearResult);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  const name = data.get("hoTen").trim();
  const studentId = data.get("maSV").trim();
  result.textContent = `Đăng ký thành công: ${name} (${studentId} - ${data.get("lop")}) | Kỹ năng: ${data.get("kn")}`;
  result.classList.remove("d-none");
});
