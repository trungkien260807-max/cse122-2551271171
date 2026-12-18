function greeting(hour) {
  if (hour < 12) return "Chào buổi sáng!";
  if (hour < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}
const form = document.querySelector("#form-lich");
const today = new Date();
form.elements.day.value = today.getDate();
form.elements.month.value = today.getMonth() + 1;
form.elements.year.value = today.getFullYear();
function printCalendar() {
  const { day, month, year } = form.elements;
  const d = day.valueAsNumber,
    m = month.valueAsNumber,
    y = year.valueAsNumber;
  const date = new Date(y, m - 1, d);
  if (y < 100) date.setFullYear(y, m - 1, d);
  const error = document.querySelector("#error");
  if (
    date.getDate() !== d ||
    date.getMonth() !== m - 1 ||
    date.getFullYear() !== y
  ) {
    error.textContent = "Ngày không tồn tại. Vui lòng kiểm tra lại.";
    return;
  }
  error.textContent = "";
  document.querySelector(".nam").textContent = y;
  document.querySelector(".thang").textContent = "Tháng " + m;
  document.querySelector(".ngay").textContent = d;
  document.querySelector(".thu").textContent = new Intl.DateTimeFormat(
    "vi-VN",
    { weekday: "long" },
  ).format(date);
  document.querySelector("#loi-chao").textContent = greeting(
    new Date().getHours(),
  );
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  printCalendar();
});
printCalendar();
