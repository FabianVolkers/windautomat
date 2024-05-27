import Draggable from "https://cdn.jsdelivr.net/npm/@shopify/draggable/build/esm/Draggable/Draggable.mjs";
import { getTerminal } from "./terminal.js";
const draggableElements = document.querySelectorAll("main"); //document.querySelectorAll(".window");

const draggable = new Draggable(draggableElements, {
  handle: ".title-bar-text",
  delay: 5
});

// draggable.on("mirror:move", (evt) => {
//   const mirror = evt.data.mirror
//   const mirrorRect = mirror.getBoundingClientRect()
//   const windowBody = mirror.querySelector(".window-body")
//   windowBody.style.visibility = "none"
//   windowBody.setAttribute("style", "visibility: none;")
//   console.log(windowBody.style.visibility)
//   // bodyChildren.forEach(el => el.style.visibility="none")
//   // bodyChildren.forEach(el => console.log(el))
// })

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

draggable.on("drag:start", (evt) => {
  const terminalEl = document.getElementById("terminal");
  console.log(terminalEl);
  if (terminalEl) {
    terminalEl.style.display = "none";
  }
});

window.addEventListener("click", (e) => {
  if (e.target.getAttribute("aria-label") == "Restore") {
    e.target.setAttribute("aria-label", "Maximize");
  } else if (e.target.getAttribute("aria-label") == "Maximize") {
    e.target.setAttribute("aria-label", "Restore");
  }
});

document.querySelectorAll("div.window").forEach((el) =>
  el.addEventListener("click", (event) => {
    el.style.zIndex = "1";

    document.querySelectorAll("div.window").forEach((w) => {
      if (w != el) {
        w.style.zIndex = "0";
      }
    });
  })
);

// select tabs
document.querySelectorAll("li[role='tab']").forEach((el) =>
  el.addEventListener("click", (event) => {
    el.setAttribute("aria-selected", "true");
    const tabName = el.firstChild.innerHTML.toLowerCase();

    document.querySelectorAll("li[role='tab']").forEach((e) => {
      if (e != el) e.setAttribute("aria-selected", "false");
    });

    document.querySelectorAll("div[role='tabpanel']").forEach((tabPanel) => {
      if (tabPanel.id != `${tabName}-tab`) {
        tabPanel.style.display = "none";
      } else {
        tabPanel.style.display = "block";
      }
    });

    if (tabName == "shell") {
      getTerminal();
    }
  })
);

// Select tree view element
document.querySelectorAll(".selectable").forEach((el) =>
  el.addEventListener("click", (e) => {
    el.setAttribute("aria-selected", "true");

    document.querySelectorAll(".selectable").forEach((e) => {
      if (e !== el) e.setAttribute("aria-selected", "false");
    });
  })
);
