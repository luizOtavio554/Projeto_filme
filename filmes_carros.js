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