<!DOCTYPE html>
<html lang="pt-br"> 

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SenaiFlix | Página Inicial</title>
    <link rel="stylesheet" href="style.css" />

</head>

<body>
    <nav class="menu">

        <div class="logo">
            <img src="assets\filmes_img\SENAIFLIX.png" alt="Senaiflix" />
        </div>

        <!-- Botão toggle -->
        <button class="menu-toggle" id="menu-toggle">☰</button>

        <!-- Menu de navegação -->
        <ul id="menu-links">
            <li><a href="">Home |</a></li>
            <li><a href="contato.php">Contato |</a></li>
            <li><a href="sobre.php">Sobre</a></li>
        </ul>
    </nav>
    <div class="title">
        <h1>SENAIFLIX</h1>
    </div>
    <div class="carousel">
  <button id="prev" class="btn">❮</button>
  <div class="carousel-track">
    <a href="./filme_interestelar.html"><img src="https://play-lh.googleusercontent.com/em2griqrHoxmxEss_WM5Fi2iqSEKrEfLNAltjX54lREOR0nz0du__KuSi2bA_YNjS4w" alt=""></a>
    <a href="./filmes_carros.html"><img src="https://www.cafecomfilme.com.br/media/k2/items/cache/e13ee4b62d3db96de4569a439ec6257c_XL.jpg" alt=""></a>
    <a href="./filme_robocop.js"><img src="https://upload.wikimedia.org/wikipedia/pt/7/76/RoboCop_%281987%29.jpg" alt=""></a>
    <a href="./filme_cm.html"><img src="https://m.media-amazon.com/images/M/MV5BOWZlMjQ3NjMtMTFlNi00OGYyLWI1MWQtOWI3M2RkODNlYmQwXkEyXkFqcGc@._V1_.jpgf" alt=""></a><
  </div>
  <button id="next" class="btn">❯</button>
</div>




    <footer class="footer-container">
        <div class="footer">
            <p>&copy; 2025 SENAIFLIX. Todos os direitos reservados.</p>
            <div class="footer-links">
                <a href="#termos">Termos de Uso</a>
                <span>|</span>
                <a href="#privacidade">Política de Privacidade</a>
            </div>
        </div>
    </footer>



    <script type="module" src="script.js"></script>
</body>

</html>