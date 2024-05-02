export const fileHandler = async (req: Request, pathname?: string) => {
    let file
    if(pathname?.startsWith("/assets/")){
        file = Bun.file(`./src/frontend${pathname}`)
    } else {
        file = Bun.file(`./src/frontend${pathname}.html`)
    }
    if (await file.exists()) return new Response(file)
    return new Response("Page not found", {status: 404})
}