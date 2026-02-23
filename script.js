function mostrarGaleria() {
  document.getElementById('form-container').style.display = 'none';
  document.getElementById('content').style.display = 'block';

  // Corazones flotando
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.innerHTML = "💖";
    heart.style.animationDuration = Math.random() * 5 + 3 + "s";
    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
  }
}

function mostrarTexto() {
  const texto = `Desde que llegaste a mi vida, todo cambió de una forma que jamás imaginé.
No somos novios, pero lo que compartimos va mucho más allá de cualquier etiqueta.
En cada abrazo, en cada beso, en cada mirada tuya, encuentro una paz que no había sentido antes.

Estar contigo, Heidy, me hace sentir que todo tiene sentido.
Tu risa se ha vuelto mi melodía favorita, y tus abrazos, el refugio donde todo lo malo desaparece.

Nunca olvidaré tu cumpleaños… ese día fue especial porque vi en tus ojos la felicidad más pura, y me di cuenta de lo mucho que te amo.
Eres el amor de mi vida, la persona con la que sueño construir una familia, compartir mis días, mis risas y mis silencios.

Gracias por existir, por dejarme ser parte de tu mundo, y por hacerme sentir que, mientras estés conmigo, todo estará bien.

Te amo más de lo que las palabras pueden explicar 💞
`;

  const parrafo = document.getElementById('texto-carta');
  parrafo.innerHTML = ''; // limpiar antes de escribir
  let i = 0;

  function escribir() {
    if (i < texto.length) {
      parrafo.innerHTML += texto.charAt(i);
      i++;
      setTimeout(escribir, 40); // velocidad de escritura
    }
  }

  escribir();
}

function enviarWhatsApp() {
  const mensaje = document.getElementById("mensaje").value.trim();
  if (!mensaje) {
    alert("Por favor, escribe un mensaje antes de enviarlo 💬");
    return;
  }

  const numero = "+593959731254";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}
