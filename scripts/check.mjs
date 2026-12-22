import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { posix as path } from "node:path";
import { Script } from "node:vm";

function checkFile(base, relative) {
  const file = path.normalize(path.join(base, relative));
  assert(!file.startsWith("../"), file);
  let folder = ".";
  for (const part of file.split("/")) {
    assert(
      readdirSync(folder).includes(part),
      "Kiểm tra tên hoặc đường dẫn: " + file,
    );
    folder = path.join(folder, part);
  }
  return file;
}

const photos = {
  ex25: ["1-vinh-ha-long.jpg", "3-thac-ban-gioc.jpg", "4-fansipan.jpg"],
  ex27: ["2-son-doong.jpg", "5-mekong.jpg", "6-phong-nha.jpg"],
  ex28: ["1-vinh-ha-long.jpg", "2-son-doong.jpg", "3-thac-ban-gioc.jpg"],
};

for (let i = 25; i <= 30; i++) {
  const dir = "ex" + i;
  const html = readFileSync(checkFile(dir, "index.html"), "utf8");
  const css = readFileSync(checkFile(dir, "css/style.css"), "utf8");
  for (const pattern of [
    /^<!doctype html>/i,
    /<html lang="vi"/,
    /name="viewport"/,
    /<main\b/,
    /<h1\b/,
    /href="css\/style.css"/,
  ]) {
    assert.match(html, pattern, dir + " " + pattern);
  }
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  const imageNames = [...html.matchAll(/src="images\/([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(imageNames, photos[dir] ?? [], dir + " sai ảnh hoặc thứ tự ảnh");
  for (const [, file] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    if (!/^(?:https?:\/\/|mailto:|tel:)/i.test(file)) checkFile(dir, file);
  }
  for (const [, file] of css.matchAll(/url\(["']?([^#"'()]+)["']?\)/g)) {
    checkFile(dir + "/css", file);
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    for (const attribute of ["alt", "width", "height"])
      assert(tag.includes(attribute + "="), dir + " " + attribute);
  }
  const cdn = "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/";
  assert(html.includes(cdn + "css/bootstrap.min.css"), dir);
  assert(html.includes(cdn + "js/bootstrap.bundle.min.js"), dir);
  assert(html.indexOf(cdn) < html.indexOf('href="css/style.css"'), dir);
  assert.match(html, /<script\s+type="module"\s+src=/);

  if (i === 26) {
    assert.match(html, /src="js\/script.js"/);
    const filename = checkFile(dir, "js/script.js");
    new Script(readFileSync(filename, "utf8"), { filename });
  }
  for (const [, source] of html.matchAll(/<script type="module">([^]*?)<\/script>/g)) {
    new Script(source, { filename: dir + "/index.html" });
  }

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, dir + " có id trùng");
  for (const [, id] of html.matchAll(/(?:data-bs-target|href)="#([^"]+)"/g)) {
    assert(ids.includes(id), dir + " thiếu đích #" + id);
  }
  console.log(dir + " OK");
}
