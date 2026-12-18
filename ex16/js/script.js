const tasks = [
  { name: "Đọc chương HTML5 cơ bản", done: true },
  { name: "Làm bài tập CSS Grid", done: false },
  { name: "Quay video OBS nộp bài", done: false },
];
const form = document.querySelector("form"),
  input = form.querySelector("input"),
  list = document.querySelector("ul");
function render() {
  list.replaceChildren();
  tasks.forEach((task, i) => {
    const row = document.createElement("li");
    const toggle = document.createElement("button"),
      box = document.createElement("span"),
      text = document.createElement("span"),
      remove = document.createElement("button");
    toggle.className = "toggle";
    box.className = "o-kiem";
    text.className = "ten-viec";
    remove.className = "nut-xoa";
    row.classList.toggle("done", task.done);
    toggle.setAttribute("aria-pressed", task.done);
    box.textContent = task.done ? "✓" : "";
    text.textContent = task.name;
    remove.textContent = "Xoá";
    remove.setAttribute("aria-label", "Xoá " + task.name);
    toggle.append(box, text);
    row.append(toggle, remove);
    list.append(row);
    row.addEventListener("click", (event) => {
      if (event.target === remove) tasks.splice(i, 1);
      else task.done = !task.done;
      render();
      (
        list.children[Math.min(i, tasks.length - 1)]?.querySelector(
          ".toggle",
        ) || input
      ).focus();
    });
  });
  document.querySelector(".chan-trang").textContent =
    "Còn " +
    tasks.filter((task) => !task.done).length +
    " việc chưa hoàn thành";
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (name) tasks.push({ name, done: false });
  input.value = "";
  input.focus();
  render();
});
render();
