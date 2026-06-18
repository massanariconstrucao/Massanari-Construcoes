document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // MENU MOBILE
  // =========================
  function toggleMenu(){
    document.getElementById("menu").classList.toggle("open");
  }

  window.toggleMenu = toggleMenu;

  // =========================
  // HEADER GLASS NO SCROLL
  // =========================
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if(header){
      if(window.scrollY > 40){
        header.classList.add("glass");
      } else {
        header.classList.remove("glass");
      }
    }
  });

  // =========================
  // MENU ATIVO SCROLL
  // =========================
  const sections = document.querySelectorAll("section[id]");
  const menuLinks = document.querySelectorAll("#menu a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const top = section.offsetTop - 130;
      const height = section.clientHeight;

      if (window.scrollY >= top && window.scrollY < top + height) {
        current = section.getAttribute("id");
      }
    });

    menuLinks.forEach(link => {
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  });

  // =========================
  // CARROSSEL DE IMAGENS
  // =========================
  let imgIndex = 0;

  window.moveSlide = function(direction){
    const imgTrack = document.getElementById("track");
    if(!imgTrack) return;

    const imgs = imgTrack.querySelectorAll("img");

    imgIndex += direction;

    if(imgIndex < 0){
      imgIndex = imgs.length - 1;
    }

    if(imgIndex >= imgs.length){
      imgIndex = 0;
    }

    imgTrack.style.transform = `translateX(-${imgIndex * 100}%)`;
  };

  // =========================
  // DEPOIMENTOS (CARROSSEL)
  // =========================

  let depoIndex = 0;

  const depoTrack = document.querySelector(".track-depo");
  const depoSlides = document.querySelectorAll(".slide");

  function atualizarDepo(){
    if(!depoTrack) return;
    depoTrack.style.transform = `translateX(-${depoIndex * 100}%)`;
  }

  window.moverDepo = function(direction){

    if(!depoSlides.length) return;

    depoIndex += direction;

    if(depoIndex < 0){
      depoIndex = depoSlides.length - 1;
    }

    if(depoIndex >= depoSlides.length){
      depoIndex = 0;
    }

    atualizarDepo();
  };

  // =========================
  // AUTOPLAY DEPOIMENTOS
  // =========================

  if(depoSlides.length > 0 && depoTrack){

    setInterval(() => {
      depoIndex++;

      if(depoIndex >= depoSlides.length){
        depoIndex = 0;
      }

      atualizarDepo();
    }, 1000);

  }

});