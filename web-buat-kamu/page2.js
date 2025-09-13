const butterflyBg = document.querySelector(".butterfly-background");

function createButterfly() {
  const butterfly = document.createElement("span");
  butterfly.classList.add("butterfly");
  butterfly.innerHTML = "🦋"; // emoji kupu-kupu
  butterfly.style.left = Math.random() * 100 + "vw";
  butterfly.style.fontSize = Math.random() * 20 + 20 + "px";
  butterfly.style.animationDuration = (Math.random() * 5 + 5) + "s";

  butterflyBg.appendChild(butterfly);

  setTimeout(() => {
    butterfly.remove();
  }, 10000);
}

setInterval(createButterfly, 800);