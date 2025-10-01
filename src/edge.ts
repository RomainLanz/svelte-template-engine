import { Edge } from "edge.js";

export const cachedEdge = Edge.create({
  cache: true,
});

export const hotEdge = Edge.create({
  cache: false,
});

cachedEdge.mount(new URL("../views", import.meta.url));
hotEdge.mount(new URL("../views", import.meta.url));
