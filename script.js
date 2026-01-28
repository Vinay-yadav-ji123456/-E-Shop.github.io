function toggleSearch() {
  const search = document.getElementById("searchBox");
  search.style.display = search.style.display === "block" ? "none" : "block";
}

function openNav() {
  document.getElementById("profileNav").style.width = "280px";
}

function closeNav() {
  document.getElementById("profileNav").style.width = "0";
}



const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const position = card.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
      card.style.transition = "0.4s ease";
    }
  });
});



const track = document.querySelector(".banner-track");
const banners = document.querySelectorAll(".banner");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function slideBanner() {
  track.style.transform = `translateX(${-index * 100}%)`;
}

nextBtn.addEventListener("click", () => {
  index++;
  if (index >= banners.length) {
    index = 0;
  }
  slideBanner();
});

prevBtn.addEventListener("click", () => {
  index--;
  if (index < 0) {
    index = banners.length - 1;
  }
  slideBanner();
});

/* Auto Slide */
setInterval(() => {
  index++;
  if (index >= banners.length) {
    index = 0;
  }
  slideBanner();
}, 4000);

const slider = document.getElementById("slider");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let slideWidth = 300;

// Manual controls
next.onclick = () => {
  slider.scrollBy({ left: slideWidth, behavior: "smooth" });
};

prev.onclick = () => {
  slider.scrollBy({ left: -slideWidth, behavior: "smooth" });
};

// Auto slide
setInterval(() => {
  slider.scrollBy({ left: slideWidth, behavior: "smooth" });

  // loop back
  if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
    slider.scrollTo({ left: 0, behavior: "smooth" });
  }
}, 3000);

document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = "0.4s";
  });
});















