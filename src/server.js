import http from "node:http";
import { getTodo, listTodos, updateTodo } from "./store.js";

function sendJson(response, status, value) {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(value));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }
  if (chunks.length === 0) {
    return {};
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function createServer() {
  return http.createServer(async (request, response) => {
    const url = new URL(request.url ?? "/", "http://localhost");

    if (request.method === "GET" && url.pathname === "/todos") {
      sendJson(response, 200, { todos: listTodos() });
      return;
    }

    const todoMatch = url.pathname.match(/^\/todos\/([^/]+)$/);
    if (request.method === "GET" && todoMatch) {
      const todo = getTodo(todoMatch[1]);
      sendJson(response, todo ? 200 : 404, todo ?? { error: "not_found" });
      return;
    }

    if (request.method === "PATCH" && todoMatch) {
      const updated = updateTodo(todoMatch[1], await readJson(request));
      sendJson(response, updated ? 200 : 404, updated ?? { error: "not_found" });
      return;
    }

    sendJson(response, 404, { error: "not_found" });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  createServer().listen(3000);
}
