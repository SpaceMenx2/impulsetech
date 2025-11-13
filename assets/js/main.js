const isRootPath = window.location.pathname.endsWith("/") || window.location.pathname.endsWith("/index.html") || window.location.pathname.endsWith("");
const hasHash = window.location.hash && window.location.hash !== "#";

document.addEventListener("DOMContentLoaded", function () {
  const curtain = document.getElementById("curtain");
  if (hasHash && curtain) {
    curtain.remove();
  }
  setupTypewriter();
  setupScrollEffect();
  setupCurtainAnimation();
});

function setupCurtainAnimation() {
  const curtain = document.getElementById("curtain");
  if (!curtain) {
    setupNavigationButtons();
    initializeAOS();
    return;
  }

  curtain.style.display = "flex";
  setTimeout(() => {
    curtain.classList.add("open");
    curtain.addEventListener("transitionend", function handler(e) {
      if (e.target === curtain || e.target.classList.contains("curtain-part")) {
        curtain.removeEventListener("transitionend", handler);
        curtain.remove();
        setupNavigationButtons();
        initializeAOS();
      }
    });
    // Fallback por si transitionend no se dispara
    setTimeout(() => {
      if (document.getElementById("curtain")) {
        curtain.remove();
        setupNavigationButtons();
        initializeAOS();
      }
    }, 1500);
  }, 1000);
}
function setupNavigationButtons() {
  const btnPrimary = document.querySelector(".btn-primary");
  const btnSecondary = document.querySelector(".btn-secondary");
  if (btnPrimary) {
    btnPrimary.addEventListener("click", (e) => {
      e.preventDefault();
      const featuresSection = document.getElementById("features");
      if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
  if (btnSecondary) {
    btnSecondary.addEventListener("click", (e) => {
      e.preventDefault();
      const contributorsSection = document.getElementById("contributors");
      if (contributorsSection) {
        contributorsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}
function setupTypewriter() {
  const tagline = document.querySelector(".tagline");
  if (!tagline) {
    return;
  }
  const originalText = tagline.textContent;
  tagline.textContent = "";
  let i = 0;
  function typeWriter() {
    if (i < originalText.length) {
      tagline.textContent += originalText.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  }
  setTimeout(typeWriter, 1000);
}
function setupScrollEffect() {
  window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if (nav) {
      if (window.scrollY > 50) {
        nav.style.background = "rgb(2, 6, 19);";
        nav.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
      } else {
        nav.style.background = "rgb(2, 6, 19);";
        nav.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
      }
    }
  });
}
function initializeAOS() {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1150,
      once: true,
      offset: 100,
    });
  } else {
  }
}
