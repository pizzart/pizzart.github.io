import { getPostsInfo, getPostsRaw } from "#lib/postFetcher.js";
import type { PostData } from "#lib/types.js";
import { browser } from "$app/env";

export async function load({ data, fetch }) {
  let posts: PostData[] = data.success ? data.posts : [];
  if (browser) {
    const postFiles = await getPostsRaw(fetch);
    if (postFiles.success) {
      const clientPosts = await getPostsInfo(postFiles.files, fetch);
      const newPosts = clientPosts.filter((post) =>
        posts.every((serverPost) => serverPost.name !== post.name)
      );
      posts.push(...newPosts)
    }
  }
  posts.sort((a, b) => b.date.valueOf() - a.date.valueOf());
  return { posts };
}
