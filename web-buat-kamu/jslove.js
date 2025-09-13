const loveBg = document.querySelector(".love-background");

function createLove() {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw"; 
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

  loveBg.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createLove, 500);