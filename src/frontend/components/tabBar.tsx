import type { RenderedNode } from "../../jsx/types";

export const TabBar = (props: any): RenderedNode => (
  <menu role="tablist">
    <li role="tab" aria-selected="true">
      <a href="#tabs">Desktop</a>
    </li>
    <li role="tab">
      <a href="#tabs">My computer</a>
    </li>
    <li role="tab">
      <a href="#tabs">Control panel</a>
    </li>
    <li role="tab">
      <a href="#tabs">Devices manager</a>
    </li>
    <li role="tab">
      <a href="#tabs">Hardware profiles</a>
    </li>
    <li role="tab">
      <a href="#tabs">Performance</a>
    </li>
  </menu>
);
