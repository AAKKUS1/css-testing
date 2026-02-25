/* texte qui bouge avec la souris*/

const gonMove = document.querySelector(".gonMove");
const movingText = document.getElementById("movingText");

movingText.addEventListener("mousemove", (e) => {
  const rect = movingText.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateY = ((x - centerX) / centerX) * 20;
  const rotateX = -((y - centerY) / centerY) * 20;

  movingText.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});



/* image sur hover */

const hoverText = document.querySelector("#imageAppearingDiv");

let imageAppearing = null;
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

function animate() {
  currentX += (targetX - currentX) * 0.1;
  currentY += (targetY - currentY) * 0.1;

  if (imageAppearing) {
    imageAppearing.style.transform = `translate(${currentX}px, ${currentY}px)`;
  }

  requestAnimationFrame(animate);
}

hoverText.addEventListener("mouseenter", () => {
  if (!imageAppearing) {
    imageAppearing = document.createElement("img");
    imageAppearing.src = "/assets/placeholder.png";
    imageAppearing.classList.add("appearingPlaceholderImg");

    document.body.appendChild(imageAppearing);

    requestAnimationFrame(animate);
  }
});

hoverText.addEventListener("mousemove", (e) => {
  targetX = e.clientX + 400; 
  targetY = e.clientY - 400;
});

hoverText.addEventListener("mouseleave", () => {
  if (imageAppearing) {
    imageAppearing.style.opacity = "0";
    setTimeout(() => {
      imageAppearing.remove();
      imageAppearing = null;
    }, 300);
  }
});