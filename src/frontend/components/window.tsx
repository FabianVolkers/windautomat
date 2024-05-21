export const Window = (props: any) => (
  <div class="window draggable-source" style="width: 300px; left:0px; top: 0px">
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
