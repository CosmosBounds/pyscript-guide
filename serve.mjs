import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.argv[2] ?? 8000);
const host = "127.0.0.1";
const types = {
    html: "text/html",
    css: "text/css",
    js: "text/javascript",
    py: "text/plain",
    png: "image/png",
};
const assets = new Set([
    "/index.html",
    "/demos.html",
    "/assets/studio.css",
    "/assets/studio.js",
    "/python/task.py",
    "/python/demos.py",
    "/playground.html",
    "/assets/site.css",
    "/assets/book.css",
    "/assets/favicon.png",
    "/assets/editor.js",
    "/python/progress.py",
    "/python/runner.py",
    "/python/playground.py",
    ...Array.from({ length: 18 }, (_, i) => "/python/examples/" + String(i + 1).padStart(2, "0") + ".py"),
]);

const server = createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
        response.writeHead(405, { Allow: "GET, HEAD" }).end();
        return;
    }

    const path = request.url.split("?")[0];
    const asset = path === "/" ? "/index.html" : path;
    if (!assets.has(asset)) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
            .end("Страница не найдена.");
        return;
    }

    try {
        const content = await readFile(new URL("." + asset, import.meta.url));
        const extension = asset.split(".").at(-1);
        response.writeHead(200, {
            "Content-Type": types[extension] + "; charset=utf-8",
            "Cache-Control": "no-cache",
        });
        response.end(request.method === "HEAD" ? undefined : content);
    } catch (error) {
        console.error(error.message);
        response.writeHead(500).end();
    }
});

server.on("error", error => {
    console.error(error.code === "EADDRINUSE"
        ? "Порт занят. Выберите другой, например: node serve.mjs 8001"
        : error.message);
    process.exitCode = 1;
});

server.listen(port, host, () => {
    console.log("PyStudio доступен по адресу " + "http://" + host + ":" + server.address().port + "/");
});
