const images = document.querySelectorAll(".rotation-image");

for (let i = 0; i < images.length; i++) {
  images[i].addEventListener("mouseenter", function () {
    images[i].style.transition = "transform 0.5s ease";
    images[i].style.transform = "rotate(5deg) scale(1.05)";
  });

  images[i].addEventListener("mouseleave", function () {
    images[i].style.transform = "rotate(0deg) scale(1)";
  });
}
const boutons = document.querySelectorAll(
  ".btn, .rotation-btn, .lien-navigation",
);

for (let i = 0; i < boutons.length; i++) {
  boutons[i].addEventListener("mouseenter", function () {
    boutons[i].style.transition = "transform 0.3s ease";
    boutons[i].style.transform = "rotate(3deg) scale(1.05)";
  });

  boutons[i].addEventListener("mouseleave", function () {
    boutons[i].style.transform = "rotate(0deg) scale(1)";
  });
}
