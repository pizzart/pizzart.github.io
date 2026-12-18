import { dev } from "$app/env";
import { Remarkable } from "remarkable";
import { _renderPost } from "./+page.js";
import { parsePostName } from "#lib/postParser.js";

const md = new Remarkable("full", { html: true, breaks: true, typographer: true });

export async function load({ params, fetch }) {
  if (dev) {
    const { read } = await import("$app/server");
    const glob = import.meta.glob("/src/lib/dev/*.md", { import: "default", query: "?url", eager: true })
    const mds = Object.keys(glob);
    for (const file of mds) {
      const name = parsePostName(file)
      if (params.slug == name) {
        console.log("serverside load test");
        const body = await read(file).text();
        return {
          success: true,
          data: { body: md.render(body) },
        }
      }
    }
  }
  return _renderPost(params.slug, fetch);
}
