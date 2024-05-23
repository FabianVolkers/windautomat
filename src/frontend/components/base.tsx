import type { RenderedNode } from "../../jsx/types";
import { NavBar } from "./navBar";
import { StatusBar } from "./statusBar";
import { TabBar } from "./tabBar";

const win98cssUrl = "https://unpkg.com/98.css";

export const Base = (props: any): RenderedNode => (
  <html>
    <head>
      <title>WindAutomat</title>

      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      <link rel="stylesheet" href="./assets/styles.css" />
      <link rel="stylesheet" href={win98cssUrl} />
      <link rel="stylesheet" href="/assets/xterm.css" />
      <script
        src="https://unpkg.com/htmx.org@1.9.12/dist/htmx.js"
        integrity="sha384-qbtR4rS9RrUMECUWDWM2+YGgN3U4V4ZncZ0BvUcg9FGct0jqXz3PUdVpU1p0yrXS"
        crossorigin="anonymous"
      ></script>
      <script type="module" src="./assets/draggable.js"></script>
    </head>

    <body class="window">
      <div class="title-bar">
        <div class="title-bar-text" style="width: 100%;">
          WindAutomat
        </div>
      </div>
      <div id="main-window" class="window-body">
        <NavBar />
        <main>{props.children}</main>
      </div>
      <StatusBar />
    </body>
  </html>
);
