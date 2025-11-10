// script.js (corrigido)
const menuToggle = document.getElementById('menu-toggle'); // corresponde ao id do HTML
const menuList = document.getElementById('menu-links');    // corresponde ao id do HTML

// Previna erros caso os elementos não existam
if (menuToggle && menuList) {

  // Adiciona evento de clique no botão toggle
  menuToggle.addEventListener('click', function (event) {
    event.stopPropagation(); // evita que o clique propague para document
    menuList.classList.toggle('show');

    // Altera o ícone do botão
    if (menuList.classList.contains('show')) {
      menuToggle.textContent = '✕';
    } else {
      menuToggle.textContent = '☰';
    }
  });

  // Fecha o menu ao clicar em um link (melhora UX)
  const menuLinks = document.querySelectorAll('#menu-links li a');
  menuLinks.forEach(link => {
    link.addEventListener('click', function () {
      menuList.classList.remove('show');
      menuToggle.textContent = '☰';
    });
  });

  // Fecha o menu ao clicar fora dele
  document.addEventListener('click', function (event) {
    const isClickInsideMenu = menuToggle.contains(event.target) || menuList.contains(event.target);
    if (!isClickInsideMenu && menuList.classList.contains('show')) {
      menuList.classList.remove('show');
      menuToggle.textContent = '☰';
    }
  });

} else {
  console.error('menuToggle ou menuList não encontrados no DOM. Verifique os IDs no HTML.');
}



document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel-track");
  const images = document.querySelectorAll(".carousel img");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  let current = 0;

  function updateCarousel() {
    images.forEach((img, i) => {
      img.classList.remove("active", "left", "right", "hidden");
      const diff = i - current;

      if (diff === 0) {
        img.classList.add("active");
      } else if (diff === -1 || diff === images.length - 1) {
        img.classList.add("left");
      } else if (diff === 1 || diff === -(images.length - 1)) {
        img.classList.add("right");
      } else {
        img.classList.add("hidden");
      }
    });

    // Centraliza a imagem ativa no meio da tela
    const imgWidth = images[0].offsetWidth + 50; // 50px = gap entre imagens
    const offset = -(current * imgWidth) + (track.offsetWidth / 2) - (images[0].offsetWidth / 2);
    track.style.transform = `translateX(${offset}px)`;
  }

  function nextImage() {
    current = (current + 1) % images.length;
    updateCarousel();
  }

  function prevImage() {
    current = (current - 1 + images.length) % images.length;
    updateCarousel();
  }

  // Clique nas imagens laterais
  images.forEach((img, i) => {
    img.addEventListener("click", () => {
      current = i;
      updateCarousel();
    });
  });

  // Navegação com botões
  nextBtn.addEventListener("click", nextImage);
  prevBtn.addEventListener("click", prevImage);

  // Navegação com setas do teclado
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  });

  updateCarousel();
});
