// Phân tích lần lượt ngoặc, dấu âm, phần trăm, nhân chia rồi cộng trừ.
function calculate(text) {
  let i = 0;
  function factor() {
    if (text[i] === "−") {
      i++;
      return -factor();
    }
    let n;
    if (text[i] === "(") {
      i++;
      n = sum();
      if (text[i++] !== ")") throw Error();
    } else {
      const token = text.slice(i).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
      if (!token) throw Error();
      i += token[0].length;
      n = Number(token[0]);
    }
    if (text[i] === "%") {
      n /= 100;
      i++;
    }
    return n;
  }
  function product() {
    let n = factor();
    while (text[i] === "×" || text[i] === "÷") {
      const op = text[i++],
        value = factor();
      if (op === "÷" && value === 0) throw Error("Chia cho 0");
      n = op === "×" ? n * value : n / value;
    }
    return n;
  }
  function sum() {
    let n = product();
    while (text[i] === "+" || text[i] === "−") {
      const op = text[i++],
        value = product();
      n = op === "+" ? n + value : n - value;
    }
    return n;
  }
  const result = sum();
  if (i !== text.length || !Number.isFinite(result)) throw Error();
  return Number(result.toPrecision(12));
}
const display = document.querySelector(".phep-tinh"),
  output = document.querySelector(".ket-qua");
let exp = "",
  finished = false;
function press(key) {
  if (key === "C") {
    exp = "";
    output.textContent = "0";
    finished = false;
  } else if (key === "=") {
    if (!exp || finished) return;
    try {
      output.textContent = calculate(exp);
      finished = true;
    } catch (e) {
      output.textContent = e.message || "Lỗi";
    }
    return;
  } else {
    if (finished)
      exp = /^[+−×÷%]$/.test(key) ? output.textContent.replace(/^-/, "−") : "";
    finished = false;
    if (key === "Backspace") exp = exp.slice(0, -1);
    else {
      if (key.startsWith("(") && key.length > 1) {
        const balance = exp.split("(").length - exp.split(")").length;
        key = balance > 0 && /[\d)%]$/.test(exp) ? ")" : "(";
      }
      if (key === "." && /[\d.]*\.[\d.]*$/.test(exp)) return;
      if (
        (key === "(" && /[\d)%]$/.test(exp)) ||
        (/^\d$/.test(key) && /[)%]$/.test(exp))
      )
        exp += "×";
      exp += key;
    }
    try {
      output.textContent = calculate(exp);
    } catch {
      output.textContent = "0";
    }
  }
  display.textContent = exp.replace(/[+−×÷]/g, " $& ");
}
document
  .querySelectorAll("button")
  .forEach((btn) =>
    btn.addEventListener("click", () => press(btn.textContent)),
  );
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key =
    { "*": "×", "/": "÷", "-": "−", Enter: "=", Escape: "C", c: "C" }[
      event.key
    ] || event.key;
  if (/^[\d()+−×÷.%=C]$/.test(key) || key === "Backspace") {
    event.preventDefault();
    press(key);
  }
});
