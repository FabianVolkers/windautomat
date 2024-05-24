// @ts-ignore
import updatePassword from "../../frontend/update-password.html" with { type: "file" };
// @ts-ignore
import deploymentPage from "../../frontend/deployment.html" with { type: "file" };
// @ts-ignore
import styles from "../../frontend/assets/styles.css" with { type: "file" };
// @ts-ignore
import openSans from "../../frontend/assets/OpenSans-VariableFont_wdth,wght.ttf" with { type: "file" };
// @ts-ignore
import xtermjs from "../../../node_modules/@xterm/xterm/lib/xterm.js" with { type: "file" };
// @ts-ignore
import xtermcss from "../../../node_modules/@xterm/xterm/css/xterm.css" with { type: "file" };
// // @ts-ignore
// import win98 from "../../frontend/win98.html" with { type: "file" };
// @ts-ignore
import homeIcon from "../../frontend/assets/homepage_alt.ico" with { type: "file" };
// @ts-ignore
import deploymentsIcon from "../../frontend/assets/directory_computer.ico" with { type: "file" };
// @ts-ignore
import draggable from "../../frontend/assets/draggable.js" with { type: "file" };
// @ts-ignore
import terminal from "../../frontend/assets/terminal.js" with { type: "file" };
// @ts-ignore
import lock from "../../frontend/assets/lock.js" with { type: "file" };
// @ts-ignore
import unlock from "../../frontend/assets/unlock.js" with { type: "file" };
// @ts-ignore
import updatePassword from "../../frontend/assets/updatePassword.js" with { type: "file" };

const paths: any = {
  "/update-password": updatePassword,
  "/deployment": deploymentPage,
  // "/win98": win98,
  "/assets/xterm.js": xtermjs,
  "/assets/xterm.css": xtermcss,
  "/assets/styles.css": styles,
  "/assets/OpenSans-VariableFont_wdth,wght.ttf": openSans,
  "/assets/directory_computer.ico": deploymentsIcon,
  "/assets/homepage_alt.ico": homeIcon,
  "/assets/terminal.js": terminal,
  "/assets/draggable.js": draggable,
  "/assets/lock.js": lock,
  "/assets/unlock.js": unlock,
  "/assets/updatePassword.js": updatePassword
};

export const fileHandler = async (req: Request, pathname?: string) => {
  let file;
  if (pathname) {
    const path: string = paths[pathname];
    if (path) {
      file = Bun.file(path);
      if (await file.exists()) return new Response(file);
    }
  }
  return new Response("Page not found", { status: 404 });
};
