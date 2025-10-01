import { readFile, writeFile } from "node:fs/promises";
import { compile } from "svelte/compiler";
import { render } from "svelte/server";

export async function compileView(name: string) {
  const source = await readFile(`./views/${name}.svelte`, "utf-8");

  const { js } = compile(source, { generate: "server" });
  await writeFile(`./views/${name}.compiled.js`, js.code);
}

export async function renderView(name: string, props: Record<string, any>) {
  const { default: Component } = await import(`../views/${name}.compiled.js`);
  const { body } = render(Component, { props });

  return body;
}
