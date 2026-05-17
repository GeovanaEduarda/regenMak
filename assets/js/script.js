/* ========================================
   REGENTRAK - NAVBAR MOBILE
   ======================================== */

(function () {
  "use strict";

  var cabecalho = document.getElementById("cabecalho");
  var nav = document.getElementById("cabecalho__nav");
  var hamburger = document.getElementById("cabecalho__hamburger");
  var overlay = document.getElementById("cabecalho__overlay");
  var links = nav ? nav.querySelectorAll(".cabecalho__link") : [];

  function abrirMenu() {
    nav.classList.add("cabecalho__nav--aberto");
    overlay.classList.add("cabecalho__overlay--ativo");
    hamburger.classList.add("cabecalho__hamburger--ativo");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu_aberto");
  }

  function fecharMenu() {
    nav.classList.remove("cabecalho__nav--aberto");
    overlay.classList.remove("cabecalho__overlay--ativo");
    hamburger.classList.remove("cabecalho__hamburger--ativo");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu_aberto");
  }

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      if (nav.classList.contains("cabecalho__nav--aberto")) {
        fecharMenu();
      } else {
        abrirMenu();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener("click", fecharMenu);
  }

  links.forEach(function (link) {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("cabecalho__nav--aberto")) {
      fecharMenu();
    }
  });

  /* Sombra ao rolar */
  function verificarScroll() {
    if (window.scrollY > 20) {
      cabecalho.classList.add("cabecalho--scrolled");
    } else {
      cabecalho.classList.remove("cabecalho--scrolled");
    }
  }

  window.addEventListener("scroll", verificarScroll, { passive: true });
  verificarScroll();
})();

/* ========================================
   REGENTRAK - ANTES E DEPOIS
   ======================================== */

(function () {
  "use strict";

  var servicos = [
    {
      nome: "Cesto da Máquina",
      antes: "assets/images/maquina_antes1.jpeg",
      depois: "assets/images/maquina_depois1.jpeg",
    },
    {
      nome: "Tambor",
      antes: "assets/images/maquina_antes2.jpeg",
      depois: "assets/images/maquina_depois2.jpeg",
    },
    {
      nome: "Borrachas",
      antes: "assets/images/maquina_antes3.jpeg",
      depois: "assets/images/maquina_depois4.jpeg",
    },
    {
      nome: "Geral",
      antes: "assets/images/maquina_antes4.jpeg",
      depois: "assets/images/maquina_depois5.jpeg",
    },
  ];

  var moldura = document.getElementById("moldura_fotos");
  var fotoAntes = document.getElementById("foto_antes");
  var fotoDepois = document.getElementById("foto_depois");
  var alca = document.getElementById("alca_slider");
  var btnAnterior = document.getElementById("nav_anterior");
  var btnProximo = document.getElementById("nav_proximo");
  var indicadores = document.getElementById("nav_indicadores");

  var servicoAtual = 0;
  var arrastando = false;

  function inicializar() {
    servicos.forEach(function (servico, i) {
      // Indicadores (bolinhas)
      var dot = document.createElement("span");
      dot.className = "nav_indicador" + (i === 0 ? " nav_indicador--ativo" : "");
      dot.setAttribute("data-index", i);
      dot.addEventListener("click", function () {
        irParaServico(i);
      });
      indicadores.appendChild(dot);
    });

    posicionarAlca(50);
  }

  function irParaServico(index) {
    if (index === servicoAtual) return;
    servicoAtual = index;

    // Transicao suave
    fotoAntes.style.transition = "opacity 0.4s ease";
    fotoDepois.style.transition = "opacity 0.4s ease";
    fotoAntes.style.opacity = "0";
    fotoDepois.style.opacity = "0";

    setTimeout(function () {
      fotoAntes.src = servicos[index].antes;
      fotoDepois.src = servicos[index].depois;
      posicionarAlca(50);
      fotoAntes.style.opacity = "1";
      fotoDepois.style.opacity = "1";
    }, 200);

    // Atualizar indicadores
    var dots = indicadores.querySelectorAll(".nav_indicador");
    dots.forEach(function (dot, i) {
      dot.classList.toggle("nav_indicador--ativo", i === index);
    });
  }

  function posicionarAlca(percentual) {
    percentual = Math.max(2, Math.min(98, percentual));
    alca.style.left = percentual + "%";
    fotoDepois.style.clipPath = "inset(0 " + (100 - percentual) + "% 0 0)";
  }

  function obterPosicaoX(clientX) {
    var rect = moldura.getBoundingClientRect();
    var x = clientX - rect.left;
    return (x / rect.width) * 100;
  }

  /* Mouse */
  moldura.addEventListener("mousedown", function (e) {
    e.preventDefault();
    arrastando = true;
    posicionarAlca(obterPosicaoX(e.clientX));
  });

  document.addEventListener("mousemove", function (e) {
    if (!arrastando) return;
    posicionarAlca(obterPosicaoX(e.clientX));
  });

  document.addEventListener("mouseup", function () {
    arrastando = false;
  });

  /* Touch */
  moldura.addEventListener(
    "touchstart",
    function (e) {
      arrastando = true;
      posicionarAlca(obterPosicaoX(e.touches[0].clientX));
    },
    { passive: true }
  );

  document.addEventListener(
    "touchmove",
    function (e) {
      if (!arrastando) return;
      posicionarAlca(obterPosicaoX(e.touches[0].clientX));
    },
    { passive: true }
  );

  document.addEventListener("touchend", function () {
    arrastando = false;
  });

  /* Navegacao */
  btnAnterior.addEventListener("click", function () {
    var index = servicoAtual === 0 ? servicos.length - 1 : servicoAtual - 1;
    irParaServico(index);
  });

  btnProximo.addEventListener("click", function () {
    var index = servicoAtual === servicos.length - 1 ? 0 : servicoAtual + 1;
    irParaServico(index);
  });

  inicializar();
})();
