const track = document.getElementById("track");
const slides = document.querySelectorAll(".image-slides");

let currentIndex = 0;

function moveSlide() {
  currentIndex++;

  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }

  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

setInterval(moveSlide, 3000);
