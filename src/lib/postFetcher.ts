import { parsePost, parsePostName } from "./postParser";
import type { FetchRawPostsResponse, PostData } from "./types";

type PostFile = { name: string } & (
  | {
    type: "file";
    hash: string;
    size: number;
  }
  | { type: "directory"; files: PostFile[] }
);

export async function getPostsRaw(fetch: any): Promise<FetchRawPostsResponse> {
  let response = await fetch(
    "https://data.jsdelivr.com/v1/packages/gh/pizzart/blog@main",
  );
  if (!response.ok) {
    return { success: false, response: response.status }
  }
  let data = await response.json();
  let files: PostFile[] = data.files;
  let mdFiles: string[] = [];
  for (const file of files) {
    if (file.type == "file" && file.name.endsWith(".md")) {
      mdFiles.push(file.name);
    }
  }
  return { success: true, files: mdFiles };
}

export async function getPostStream(postUrl: string, fetch: any) {
  const response = await fetch(postUrl);
  if (!response.ok || response.body === null) {
    return null;
  }
  return response.body;
}

export async function getPostInfo(url: string, name: string, fetch: any) {
  let stream = await getPostStream(url, fetch);
  if (stream === null) {
    return;
  }
  let info = await parsePost(stream, false);
  info.name = parsePostName(name);
  return info;
}

export async function getPostsInfo(postFiles: string[], fetch: any): Promise<PostData[]> {
  let postsInfo = [];
  for (const postFile of postFiles) {
    let info = await getPostInfo(`https://cdn.jsdelivr.net/gh/pizzart/blog/${postFile}`, postFile, fetch);
    if (info !== undefined) {
      postsInfo.push(info);
    }
  }
  return postsInfo;
}
