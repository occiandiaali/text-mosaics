import "./style.css";
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const previewCanvas = document.getElementById("previewCanvas");
const previewCtx = previewCanvas.getContext("2d");

const textArea = document.getElementById("inputText");
// const sliders = ["red", "green", "blue", "alpha"].map((id) =>
//   document.getElementById(id),
// );
const sliders = ["red", "green", "blue"].map((id) =>
  document.getElementById(id),
);
const sizeSelect = document.getElementById("sizeSelect");
const patternSelect = document.getElementById("patternSelect");

function isVowel(ch) {
  return "aeiouAEIOU".includes(ch);
}

function drawPattern(
  ctx,
  width,
  height,
  text,
  codes,
  red,
  green,
  blue,
  // alpha,
  mode,
  step = 8,
) {
  ctx.clearRect(0, 0, width, height);
  if (!text) return;

  let i = 0;

  if (mode === "default") {
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const ch = text[i % text.length];
        const val = codes[i % codes.length];
        const r = (val * red) % 256;
        const g = (val * green) % 256;
        const b = (val * blue) % 256;
        // const a = alpha / 255;
        // ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.fillStyle = `rgba(${r},${g},${b})`;

        if (isVowel(ch)) {
          ctx.beginPath();
          ctx.arc(x + step / 2, y + step / 2, step / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(x, y, step, step);
        }
        i++;
      }
    }
  } else if (mode === "radial") {
    const cx = width / 2;
    const cy = height / 2;
    for (let angle = 0; angle < 360; angle += 10) {
      const ch = text[i % text.length];
      const val = codes[i % codes.length];
      const r = (val * red) % 256;
      const g = (val * green) % 256;
      const b = (val * blue) % 256;
      // const a = alpha / 255;
      //ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
      ctx.fillStyle = `rgba(${r},${g},${b})`;

      const rad = i % (width / 2);
      const x = cx + rad * Math.cos((angle * Math.PI) / 180);
      const y = cy + rad * Math.sin((angle * Math.PI) / 180);
      ctx.fillRect(x, y, step, step);
      i++;
    }
  } else if (mode === "diagonal") {
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const ch = text[(x + y) % text.length];
        const val = codes[(x + y) % codes.length];
        const r = (val * red) % 256;
        const g = (val * green) % 256;
        const b = (val * blue) % 256;
        //  const a = alpha / 255;
        //ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.fillStyle = `rgba(${r},${g},${b})`;
        ctx.fillRect(x, y, step, step);
      }
    }
  } else if (mode === "spiral") {
    const cx = width / 2;
    const cy = height / 2;
    let angle = 0;
    let rad = 0;
    while (rad < width / 2) {
      const ch = text[i % text.length];
      const val = codes[i % codes.length];
      const r = (val * red) % 256;
      const g = (val * green) % 256;
      const b = (val * blue) % 256;
      //  const a = alpha / 255;
      //ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
      ctx.fillStyle = `rgba(${r},${g},${b})`;

      const x = cx + rad * Math.cos(angle);
      const y = cy + rad * Math.sin(angle);
      ctx.fillRect(x, y, step, step);

      angle += 0.2;
      rad += 0.5;
      i++;
    }
  }
}

function generateImage() {
  const text = textArea.value;
  const codes = Array.from(text).map((ch) => ch.charCodeAt(0));
  const red = +document.getElementById("red").value;
  const green = +document.getElementById("green").value;
  const blue = +document.getElementById("blue").value;
  // const alpha = +document.getElementById("alpha").value;
  const mode = patternSelect.value;

  drawPattern(
    ctx,
    canvas.width,
    canvas.height,
    text,
    codes,
    red,
    green,
    blue,
    // alpha,
    mode,
    8,
  );
  drawPattern(
    previewCtx,
    previewCanvas.width,
    previewCanvas.height,
    text,
    codes,
    red,
    green,
    blue,
    // alpha,
    mode,
    4,
  );
}

//==================
function generatePreview() {
  previewCanvas.style.display = "block";

  const text = textArea.value;
  const codes = Array.from(text).map((ch) => ch.charCodeAt(0));
  const red = +document.getElementById("red").value;
  const green = +document.getElementById("green").value;
  const blue = +document.getElementById("blue").value;
  // const alpha = +document.getElementById("alpha").value;
  const mode = patternSelect.value;

  // Only draw preview
  drawPattern(
    previewCtx,
    previewCanvas.width,
    previewCanvas.height,
    text,
    codes,
    red,
    green,
    blue,
    // alpha,
    mode,
    4,
  );
}

function renderMainCanvas() {
  canvas.style.display = "block";
  const text = textArea.value;
  const codes = Array.from(text).map((ch) => ch.charCodeAt(0));
  const red = +document.getElementById("red").value;
  const green = +document.getElementById("green").value;
  const blue = +document.getElementById("blue").value;
  // const alpha = +document.getElementById("alpha").value;
  const mode = patternSelect.value;

  // Draw main canvas
  drawPattern(
    ctx,
    canvas.width,
    canvas.height,
    text,
    codes,
    red,
    green,
    blue,
    // alpha,
    mode,
    8,
  );
}

//================

// Event listeners
//textArea.addEventListener("input", generateImage);
textArea.addEventListener("input", generatePreview);
//sliders.forEach((slider) => slider.addEventListener("input", generateImage));
sliders.forEach((slider) => slider.addEventListener("input", generatePreview));
sizeSelect.addEventListener("change", () => {
  const newSize = +sizeSelect.value;
  canvas.width = newSize;
  canvas.height = newSize;
  generateImage();
});
//patternSelect.addEventListener("change", generateImage);
patternSelect.addEventListener("change", generatePreview);

// Main canvas only updates when user clicks Render
document
  .getElementById("renderBtn")
  .addEventListener("click", renderMainCanvas);

document.getElementById("randomBtn").addEventListener("click", () => {
  document.getElementById("red").value = Math.floor(Math.random() * 256);
  document.getElementById("green").value = Math.floor(Math.random() * 256);
  document.getElementById("blue").value = Math.floor(Math.random() * 256);
  // document.getElementById("alpha").value = 255;
  generateImage();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  textArea.value = "";
  document.getElementById("red").value = 255;
  document.getElementById("green").value = 255;
  document.getElementById("blue").value = 255;
  // document.getElementById("alpha").value = 255;
  sizeSelect.value = "300";
  patternSelect.value = "default";
  canvas.width = 300;
  canvas.height = 300;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
  previewCanvas.style.display = "none";
  canvas.style.display = "none";
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "mosaic.png";
  link.href = canvas.toDataURL();
  link.click();
});
