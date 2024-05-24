import type { RenderedNode } from "../../jsx/types";

export const Window = (
  props: { title: string; children?: RenderedNode | null; width?: string; centered?: boolean } = {
    title: "Title",
    children: null,
    width: "60vw",
    centered: false
  }
) => {
  const width = props.width || "60vw";

  let style;

  if (props.centered) {
    style = `left: 40%; top: 35%`;
  } else {
    style = `width: ${width}; left: 0px; top: 0px; `;
  }

  return (
    <div class="window draggable-source" style={style}>
      <div class="title-bar">
        <div class="title-bar-text" style="width: 100%;">
          {props.title}
        </div>
        <div class="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div class="window-body">{props.children}</div>
    </div>
  );
};
