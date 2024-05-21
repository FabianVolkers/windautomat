import Draggable from "https://cdn.jsdelivr.net/npm/@shopify/draggable/build/esm/Draggable/Draggable.mjs";
const draggableElements = document.querySelectorAll("main"); //document.querySelectorAll(".window");

const draggable = new Draggable(draggableElements, {
  handle: ".title-bar-text",
  delay: 0
});

draggable.on("drag:stop", (evt) => {
  const mirror = document.querySelector(".draggable-mirror");
  const newPosition = mirror.style.transform;
  const currentWindow = evt.data.originalSource;
  const mainRect = document.querySelector("main").getBoundingClientRect();
  const [transformX, transformY] = newPosition
    .replace("translate3d(", "")
    .replace("px", "")
    .split(", ")
    .map((n) => parseInt(n));
  currentWindow.style.left = `${transformX - mainRect.x}px`;
  currentWindow.style.top = `${transformY - mainRect.y}px`;
  currentWindow.style.position = "absolute";
});

window.addEventListener("click", (e) => {
  if (e.target.getAttribute("aria-label") == "Restore") {
    e.target.setAttribute("aria-label", "Maximize");
  } else if (e.target.getAttribute("aria-label") == "Maximize") {
    e.target.setAttribute("aria-label", "Restore");
  }
});
