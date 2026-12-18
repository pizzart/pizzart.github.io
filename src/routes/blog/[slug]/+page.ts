import { parsePost } from "#lib/postParser.js";
import { browser } from "$app/env";
import { error } from "@sveltejs/kit";
import { Remarkable } from "remarkable";

const md = new Remarkable("full", { html: true, breaks: true, typographer: true });

async function renderPostAtUrl(url: string, fetch: any) {
  const post = await fetch(url);
  if (!post.ok || post.body === null) {
    return { success: false, response: post.status };
  }
  const { title, date, tags, body } = await parsePost(post.body, true);
  const html = md.render(body);
  return { success: true, data: { body: html, title, date, tags } };
}

export async function _renderPost(name: string, fetch: any) {
  return await renderPostAtUrl(`https://cdn.jsdelivr.net/gh/pizzart/blog/${name}.md`, fetch);
}

export async function load({ data, params, fetch }) {
  if (data.success) {
    return data.data;
  }
  if (browser) {
    const post = await _renderPost(params.slug, fetch);
    if (post.success) {
      return post.data;
    }
    error(post.response?.status || 404);
  }
  error(data.response?.status || 404);
}
