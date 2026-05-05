// import './style.css'
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
// <section id="center">
//   <div class="hero">
//     <img src="${heroImg}" class="base" width="170" height="179">
//     <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
//     <img src="${viteLogo}" class="vite" alt="Vite logo" />
//   </div>
//   <div>
//     <h1>Get started</h1>
//     <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
//   </div>
//   <button id="counter" type="button" class="counter"></button>
// </section>

// <div class="ticks"></div>

// <section id="next-steps">
//   <div id="docs">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
//     <h2>Documentation</h2>
//     <p>Your questions, answered</p>
//     <ul>
//       <li>
//         <a href="https://vite.dev/" target="_blank">
//           <img class="logo" src="${viteLogo}" alt="" />
//           Explore Vite
//         </a>
//       </li>
//       <li>
//         <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//           <img class="button-icon" src="${javascriptLogo}" alt="">
//           Learn more
//         </a>
//       </li>
//     </ul>
//   </div>
//   <div id="social">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
//     <h2>Connect with us</h2>
//     <p>Join the Vite community</p>
//     <ul>
//       <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
//       <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
//       <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
//       <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
//     </ul>
//   </div>
// </section>

// <div class="ticks"></div>
// <section id="spacer"></section>
// `

// setupCounter(document.querySelector('#counter'))

//==================================

// const canvas = document.getElementById("canvas");
// const ctx = canvas.getContext("2d");
// const textArea = document.getElementById("inputText");
// const sliders = ["red", "green", "blue", "alpha"].map((id) =>
//   document.getElementById(id),
// );
// const sizeSelect = document.getElementById("sizeSelect");
// const patternSelect = document.getElementById("patternSelect");

// function isVowel(ch) {
//   return "aeiouAEIOU".includes(ch);
// }

// function generateImage() {
//   const text = textArea.value;
//   if (!text) {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     return;
//   }

//   const codes = Array.from(text).map((ch) => ch.charCodeAt(0));
//   const red = +document.getElementById("red").value;
//   const green = +document.getElementById("green").value;
//   const blue = +document.getElementById("blue").value;
//   const alpha = +document.getElementById("alpha").value;
//   const mode = patternSelect.value;

//   ctx.clearRect(0, 0, canvas.width, canvas.height);

//   let i = 0;
//   const step = 8;

//   if (mode === "default") {
//     for (let y = 0; y < canvas.height; y += step) {
//       for (let x = 0; x < canvas.width; x += step) {
//         const ch = text[i % text.length];
//         const val = codes[i % codes.length];
//         const r = (val * red) % 256;
//         const g = (val * green) % 256;
//         const b = (val * blue) % 256;
//         const a = alpha / 255;
//         ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

//         if (isVowel(ch)) {
//           ctx.beginPath();
//           ctx.arc(x + step / 2, y + step / 2, step / 2, 0, Math.PI * 2);
//           ctx.fill();
//         } else {
//           ctx.fillRect(x, y, step, step);
//         }
//         i++;
//       }
//     }
//   } else if (mode === "radial") {
//     const cx = canvas.width / 2;
//     const cy = canvas.height / 2;
//     for (let angle = 0; angle < 360; angle += 10) {
//       const ch = text[i % text.length];
//       const val = codes[i % codes.length];
//       const r = (val * red) % 256;
//       const g = (val * green) % 256;
//       const b = (val * blue) % 256;
//       const a = alpha / 255;
//       ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

//       const rad = i % (canvas.width / 2);
//       const x = cx + rad * Math.cos((angle * Math.PI) / 180);
//       const y = cy + rad * Math.sin((angle * Math.PI) / 180);
//       ctx.fillRect(x, y, step, step);
//       i++;
//     }
//   } else if (mode === "diagonal") {
//     for (let y = 0; y < canvas.height; y += step) {
//       for (let x = 0; x < canvas.width; x += step) {
//         const ch = text[(x + y) % text.length];
//         const val = codes[(x + y) % codes.length];
//         const r = (val * red) % 256;
//         const g = (val * green) % 256;
//         const b = (val * blue) % 256;
//         const a = alpha / 255;
//         ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
//         ctx.fillRect(x, y, step, step);
//       }
//     }
//   } else if (mode === "spiral") {
//     const cx = canvas.width / 2;
//     const cy = canvas.height / 2;
//     let angle = 0;
//     let rad = 0;
//     while (rad < canvas.width / 2) {
//       const ch = text[i % text.length];
//       const val = codes[i % codes.length];
//       const r = (val * red) % 256;
//       const g = (val * green) % 256;
//       const b = (val * blue) % 256;
//       const a = alpha / 255;
//       ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

//       const x = cx + rad * Math.cos(angle);
//       const y = cy + rad * Math.sin(angle);
//       ctx.fillRect(x, y, step, step);

//       angle += 0.2;
//       rad += 0.5;
//       i++;
//     }
//   }
// }

// textArea.addEventListener("input", generateImage);
// sliders.forEach((slider) => slider.addEventListener("input", generateImage));
// sizeSelect.addEventListener("change", () => {
//   const newSize = +sizeSelect.value;
//   canvas.width = newSize;
//   canvas.height = newSize;
//   generateImage();
// });
// patternSelect.addEventListener("change", generateImage);

// document.getElementById("downloadBtn").addEventListener("click", () => {
//   const link = document.createElement("a");
//   link.download = "text-pixels.png";
//   link.href = canvas.toDataURL();
//   link.click();
// });

//==========================================

// const canvas = document.getElementById("canvas");
// const ctx = canvas.getContext("2d");
// const textArea = document.getElementById("inputText");
// const sliders = ["red", "green", "blue", "alpha"].map((id) =>
//   document.getElementById(id),
// );
// const sizeSelect = document.getElementById("sizeSelect");
// const patternSelect = document.getElementById("patternSelect");

// function isVowel(ch) {
//   return "aeiouAEIOU".includes(ch);
// }

// function generateImage() {
//   const text = textArea.value;
//   if (!text) {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     return;
//   }

//   const codes = Array.from(text).map((ch) => ch.charCodeAt(0));
//   const red = +document.getElementById("red").value;
//   const green = +document.getElementById("green").value;
//   const blue = +document.getElementById("blue").value;
//   const alpha = +document.getElementById("alpha").value;
//   const mode = patternSelect.value;

//   ctx.clearRect(0, 0, canvas.width, canvas.height);

//   let i = 0;
//   const step = 8;

//   if (mode === "default") {
//     for (let y = 0; y < canvas.height; y += step) {
//       for (let x = 0; x < canvas.width; x += step) {
//         const ch = text[i % text.length];
//         const val = codes[i % codes.length];
//         const r = (val * red) % 256;
//         const g = (val * green) % 256;
//         const b = (val * blue) % 256;
//         const a = alpha / 255;
//         ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

//         if (isVowel(ch)) {
//           ctx.beginPath();
//           ctx.arc(x + step / 2, y + step / 2, step / 2, 0, Math.PI * 2);
//           ctx.fill();
//         } else {
//           ctx.fillRect(x, y, step, step);
//         }
//         i++;
//       }
//     }
//   } else if (mode === "radial") {
//     const cx = canvas.width / 2;
//     const cy = canvas.height / 2;
//     for (let angle = 0; angle < 360; angle += 10) {
//       const ch = text[i % text.length];
//       const val = codes[i % codes.length];
//       const r = (val * red) % 256;
//       const g = (val * green) % 256;
//       const b = (val * blue) % 256;
//       const a = alpha / 255;
//       ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

//       const rad = i % (canvas.width / 2);
//       const x = cx + rad * Math.cos((angle * Math.PI) / 180);
//       const y = cy + rad * Math.sin((angle * Math.PI) / 180);
//       ctx.fillRect(x, y, step, step);
//       i++;
//     }
//   } else if (mode === "diagonal") {
//     for (let y = 0; y < canvas.height; y += step) {
//       for (let x = 0; x < canvas.width; x += step) {
//         const ch = text[(x + y) % text.length];
//         const val = codes[(x + y) % codes.length];
//         const r = (val * red) % 256;
//         const g = (val * green) % 256;
//         const b = (val * blue) % 256;
//         const a = alpha / 255;
//         ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
//         ctx.fillRect(x, y, step, step);
//       }
//     }
//   } else if (mode === "spiral") {
//     const cx = canvas.width / 2;
//     const cy = canvas.height / 2;
//     let angle = 0;
//     let rad = 0;
//     while (rad < canvas.width / 2) {
//       const ch = text[i % text.length];
//       const val = codes[i % codes.length];
//       const r = (val * red) % 256;
//       const g = (val * green) % 256;
//       const b = (val * blue) % 256;
//       const a = alpha / 255;
//       ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

//       const x = cx + rad * Math.cos(angle);
//       const y = cy + rad * Math.sin(angle);
//       ctx.fillRect(x, y, step, step);

//       angle += 0.2;
//       rad += 0.5;
//       i++;
//     }
//   }
// }

// // Event listeners
// textArea.addEventListener("input", generateImage);
// sliders.forEach((slider) => slider.addEventListener("input", generateImage));
// sizeSelect.addEventListener("change", () => {
//   const newSize = +sizeSelect.value;
//   canvas.width = newSize;
//   canvas.height = newSize;
//   generateImage();
// });
// patternSelect.addEventListener("change", generateImage);

// // Randomize Palette
// document.getElementById("randomBtn").addEventListener("click", () => {
//   document.getElementById("red").value = Math.floor(Math.random() * 256);
//   document.getElementById("green").value = Math.floor(Math.random() * 256);
//   document.getElementById("blue").value = Math.floor(Math.random() * 256);
//   document.getElementById("alpha").value = 255;
//   generateImage();
// });

// // Reset Button
// document.getElementById("resetBtn").addEventListener("click", () => {
//   textArea.value = "";
//   document.getElementById("red").value = 255;
//   document.getElementById("green").value = 255;
//   document.getElementById("blue").value = 255;
//   document.getElementById("alpha").value = 255;
//   sizeSelect.value = "256";
//   patternSelect.value = "default";
//   canvas.width = 256;
//   canvas.height = 256;
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
// });

// // Download Button
// document.getElementById("downloadBtn").addEventListener("click", () => {
//   const link = document.createElement("a");
//   link.download = "text-pixels.png";
//   link.href = canvas.toDataURL();
//   link.click();
// });

//=======================================
import "./style.css";
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const previewCanvas = document.getElementById("previewCanvas");
const previewCtx = previewCanvas.getContext("2d");

const textArea = document.getElementById("inputText");
const sliders = ["red", "green", "blue", "alpha"].map((id) =>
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
  alpha,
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
        const a = alpha / 255;
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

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
      const a = alpha / 255;
      ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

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
        const a = alpha / 255;
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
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
      const a = alpha / 255;
      ctx.fillStyle = `rgba(${r},${g},${b},${a})`;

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
  const alpha = +document.getElementById("alpha").value;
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
    alpha,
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
    alpha,
    mode,
    4,
  );
}

//==================
function generatePreview() {
  const text = textArea.value;
  const codes = Array.from(text).map((ch) => ch.charCodeAt(0));
  const red = +document.getElementById("red").value;
  const green = +document.getElementById("green").value;
  const blue = +document.getElementById("blue").value;
  const alpha = +document.getElementById("alpha").value;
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
    alpha,
    mode,
    4,
  );
}

function renderMainCanvas() {
  const text = textArea.value;
  const codes = Array.from(text).map((ch) => ch.charCodeAt(0));
  const red = +document.getElementById("red").value;
  const green = +document.getElementById("green").value;
  const blue = +document.getElementById("blue").value;
  const alpha = +document.getElementById("alpha").value;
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
    alpha,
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
  document.getElementById("alpha").value = 255;
  generateImage();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  textArea.value = "";
  document.getElementById("red").value = 255;
  document.getElementById("green").value = 255;
  document.getElementById("blue").value = 255;
  document.getElementById("alpha").value = 255;
  sizeSelect.value = "256";
  patternSelect.value = "default";
  canvas.width = 256;
  canvas.height = 256;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "mosaic.png";
  link.href = canvas.toDataURL();
  link.click();
});
