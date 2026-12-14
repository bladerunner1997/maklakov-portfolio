// Растягивает крупный заголовок ровно от левого до правого края экрана.
const ctx = document.createElement("canvas").getContext("2d");

export function fitTitle(h1) {
  if (!h1) return;
  fitNow(h1);
  // после загрузки шрифта пересчитываем (на canvas и в DOM нужен именно он)
  const cs = getComputedStyle(h1);
  document.fonts
    ?.load(`${cs.fontWeight} 200px ${cs.fontFamily}`, h1.textContent)
    .then(() => fitNow(h1));
}

function fitNow(h1) {
  const text = h1.textContent.trim();
  if (!text) return;

  const cs = getComputedStyle(h1);
  const ref = 200;
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${ref}px ${cs.fontFamily}`;
  ctx.fontKerning = "none";

  const chars = [...text];
  const first = ctx.measureText(chars[0]);
  const last = ctx.measureText(chars[chars.length - 1]);
  // зазоры (side bearings) первой и последней буквы, в долях font-size
  const lb = -first.actualBoundingBoxLeft / ref;
  const rb = (last.width - last.actualBoundingBoxRight) / ref;

  const available = h1.parentElement.clientWidth;
  h1.style.marginLeft = "0px";
  h1.style.width = "max-content";

  // ширина набора в DOM при текущем размере шрифта -> подгоняем итерациями
  let size = parseFloat(cs.fontSize) || 100;
  for (let i = 0; i < 3; i++) {
    h1.style.fontSize = `${size}px`;
    const range = document.createRange();
    range.selectNodeContents(h1);
    const adv = range.getBoundingClientRect().width;
    const ink = adv - (lb + rb) * size;
    size *= available / ink;
  }
  h1.style.fontSize = `${size}px`;
  h1.style.marginLeft = `${-lb * size}px`;
}

export function fitAllTitles() {
  document.querySelectorAll("h1").forEach(fitTitle);
}

window.addEventListener("resize", fitAllTitles);
document.fonts?.ready.then(fitAllTitles);
