export type PostData = { name: string } & (
  | { title: string; date: Date; tags: string[], body: string | undefined }
  | undefined
);

export type FetchRawPostsResponse = { success: true, files: string[] } | { success: false, response: number }
