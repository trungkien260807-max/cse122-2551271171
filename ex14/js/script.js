const wonders = [
  {
    name: "Vịnh Hạ Long",
    img: "ha-long",
    description:
      "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
  },
  {
    name: "Hang Sơn Đoòng",
    img: "son-doong",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
  },
  {
    name: "Thác Bản Giốc",
    img: "ban-gioc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
  },
  {
    name: "Fansipan",
    img: "fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
  },
  {
    name: "Đồng bằng sông Cửu Long",
    img: "mekong",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
  },
  {
    name: "Động Phong Nha",
    img: "phong-nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
  },
];
const grid = document.querySelector(".luoi-ky-quan");
wonders.forEach(({ name, img, description }, i) => {
  const card = document.createElement("article");
  card.className = "the";
  const photo = document.createElement("img");
  photo.src = "images/" + img + ".jpg";
  photo.alt = name;
  const title = document.createElement("h2");
  title.textContent = i + 1 + ". " + name;
  const text = document.createElement("p");
  text.textContent = description;
  card.append(photo, title, text);
  grid.append(card);
});
