import { getPostsInfo, getPostsRaw } from "#lib/postFetcher.js";
import { parsePost, parsePostName } from "#lib/postParser.js";
import { dev } from "$app/env";

async function loadDevPosts() {
  const { createReadableStream } = await import("@sveltejs/kit/node");
  const glob = import.meta.glob("/src/lib/dev/*.md", { import: "default", query: "?url", eager: true })
  const mds = Object.keys(glob);
  let postsInfo = [];
  for (const file of mds) {
    const stream = createReadableStream(file.replace("/", ""))
    let info = await parsePost(stream, false);
    info.name = parsePostName(file);
    postsInfo.push(info);
  }
  return postsInfo;
}

export async function load({ fetch }) {
  const postFiles = await getPostsRaw(fetch);
  if (!postFiles.success) {
    return postFiles;
  }
  let posts = await getPostsInfo(postFiles.files, fetch);
  if (dev) {
    const devPosts = await loadDevPosts();
    posts.push(...devPosts);
  }
  // posts.sort((a, b) => b.date.valueOf() - a.date.valueOf());
  return { success: true, posts };
}
