function descargarPDF() {
  window.location.href = "para_el_amor_de_mi_vida.pdf";
}

// Corazones flotando
setInterval(() => {
  const heart = document.createElement("div");
  heart.innerText = "❤️";
  heart.classList.add("floating-heart");

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}, 300);
