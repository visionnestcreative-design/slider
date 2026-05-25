function loading() {
  window.addEventListener("load", () => {
    setTimeout(() => {
      const loader = document.getElementById("loading");
      loader.style.opacity = "0";
      setTimeout(() => loader.style.display = "none", 500);
    }, 2000);
  });
}
loading();

function countFun() {
  let count = 0;
  const countEle = document.getElementById("count");

  const timeVld = setInterval(() => {
    count++;
    countEle.innerHTML = count < 10 ? `0${count}` : count;

    if (count === 5) {
      clearInterval(timeVld);
    }
  }, 1000);
}
countFun();

const slide = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1511576661531-b34d7da5d0bb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
  },
];

let index = 0;

const box = document.getElementById("slide");
const dotsContainer = document.getElementById("dots");

slide.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  dot.addEventListener("click", () => {
    index = i;
    showSlide();
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide() {
  box.innerHTML = "";
  const img = document.createElement("img");
  img.src = slide[index].image;
  box.appendChild(img);

  dots.forEach((dot) => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % slide.length;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + slide.length) % slide.length;
  showSlide();
}

setInterval(() => {
  nextSlide();
}, 4000);

showSlide();