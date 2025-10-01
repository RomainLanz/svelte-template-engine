import { createServer } from "node:http";
import { compileView, renderView } from "./src/svelte.ts";
import { cachedEdge, hotEdge } from "./src/edge.ts";

createServer((request, response) => {
  const url = new URL(request.url!, `http://${request.headers.host}`);
  const name = url.searchParams.get("name") ?? "world";

  switch (url.pathname) {
    case "/svelte/compiled": {
      renderCompiled(name).then((html) => {
        response.writeHead(200, { "Content-Type": "text/html" });
        response.end(html);
      });
      break;
    }
    case "/svelte/hot": {
      renderHot(name).then((html) => {
        response.writeHead(200, { "Content-Type": "text/html" });
        response.end(html);
      });
      break;
    }
    case "/edge/compiled": {
      renderEdge(name).then((html) => {
        response.writeHead(200, { "Content-Type": "text/html" });
        response.end(html);
      });
      break;
    }
    case "/edge/hot": {
      renderEdgeHot(name).then((html) => {
        response.writeHead(200, { "Content-Type": "text/html" });
        response.end(html);
      });
      break;
    }
  }
}).listen(3000, () => console.log("Server listening on http://localhost:3000"));

async function renderHot(name: string) {
  const view = "home";

  await compileView(view);
  return renderView(view, { name });
}

function renderCompiled(name: string) {
  return renderView("home", { name });
}

function renderEdge(name: string) {
  return cachedEdge.render("home", { name });
}

function renderEdgeHot(name: string) {
  return hotEdge.render("home", { name });
}
