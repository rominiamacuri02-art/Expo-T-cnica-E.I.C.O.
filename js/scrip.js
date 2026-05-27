// ================= NAVBAR EFECTO SCROLL =================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");
  
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(9, 31, 18, 1)";
      navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
    } else {
      navbar.style.background = "rgba(9, 31, 18, 0.95)";
      navbar.style.boxShadow = "none";
    }
  
  });
  
  
  // ================= ANIMACIÓN DE APARICIÓN =================
  
  const sections = document.querySelectorAll("section");
  
  const mostrarSeccion = () => {
  
    sections.forEach(section => {
  
      const posicion = section.getBoundingClientRect().top;
      const tamañoPantalla = window.innerHeight / 1.3;
  
      if (posicion < tamañoPantalla) {
        section.classList.add("show");
      }
  
    });
  
  };
  
  window.addEventListener("scroll", mostrarSeccion);
  mostrarSeccion();
  
  
  // ================= EFECTO EN IMÁGENES DE GALERÍA =================
  
  const imagenes = document.querySelectorAll(".gallery img");
  
  imagenes.forEach(img => {
  
    img.addEventListener("click", () => {
  
      img.classList.toggle("active");
  
    });
  
  });