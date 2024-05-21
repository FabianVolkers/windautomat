import type { RenderedNode } from "../../jsx/types";
import { NavBar } from "./navBar";
import { TabBar } from "./tabBar";

const win98cssUrl = "https://unpkg.com/98.css";

export const Base = (props: any): RenderedNode => (
  <html>
    <head>
      <title>WindAutomat</title>

      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      <link rel="stylesheet" href="./assets/styles.css" />
      <link rel="stylesheet" href={win98cssUrl} />
    </head>

    <body>
      <NavBar />
      <main>{props.children}</main>
      <script
        src="https://unpkg.com/htmx.org@1.9.12/dist/htmx.js"
        integrity="sha384-qbtR4rS9RrUMECUWDWM2+YGgN3U4V4ZncZ0BvUcg9FGct0jqXz3PUdVpU1p0yrXS"
        crossorigin="anonymous"
      ></script>
      <script src="./assets/draggable.js"></script>
    </body>
  </html>
);
