import lock from "../../frontend/lock.html" with { type: "file" };
import unlock from "../../frontend/unlock.html" with { type: "file" };
import updatePassword from "../../frontend/update-password.html" with { type: "file" };
import styles from "../../frontend/assets/styles.css" with { type: "file" };
import openSans from "../../frontend/assets/OpenSans-VariableFont_wdth,wght.ttf" with { type: "file" };

const paths: any = {
  "/lock": lock,
  "/unlock": unlock,
  "/update-password": updatePassword,
  "/assets/styles.css": styles,
  "/assets/OpenSans-VariableFont_wdth,wght.ttf": openSans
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
