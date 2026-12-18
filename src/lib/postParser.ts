import type { PostData } from "./types";

export function parseDate(strippedLine: string) {
  const stringDate = strippedLine.replace("<!--DATE:", "").replace("-->", "");
  let [day, month, year] = stringDate.split('/');
  return new Date(+year, +month - 1, +day);
}

export function parseTags(strippedLine: string) {
  return strippedLine
    .replace("<!--TAGS:", "")
    .replace("-->", "")
    .split(",");
}

export function parseTitle(line: string) {
  return line.replace("# ", "");
}

export function parseLine(line: string) {
  const stripLine = line.replaceAll(" ", "");
  if (stripLine.startsWith("<!--DATE:")) {
    return parseDate(stripLine);
  }
  if (stripLine.startsWith("<!--TAGS:")) {
    return parseTags(stripLine);
  }
  if (line.startsWith("# ")) {
    return parseTitle(line);
  }
}

export async function parsePost(stream: ReadableStream, full: boolean) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let lines = [];
  let totalChars = 0;
  let currentLine = "";
  let date = null;
  let tags: string[] = [];
  let title = "";
  let body = full ? "" : undefined;

  while (totalChars < 300) {
    const { done, value } = await reader.read();
    if (done) break;
    const s = decoder.decode(value, { stream: true });
    currentLine += s;
    if (full) {
      body += s;
    }
    totalChars += s.length;

    const currentLines = currentLine.split("\n");
    if (currentLines.length > 1) {
      for (let i = 0; i < currentLines.length - 1; i++) {
        const line = currentLines[i];
        const stripLine = line.replaceAll(" ", "");
        if (date === null) {
          if (stripLine.startsWith("<!--DATE:")) {
            date = parseDate(stripLine)
          }
        }
        if (tags.length == 0) {
          if (stripLine.startsWith("<!--TAGS:")) {
            tags = parseTags(stripLine);
          }
        }
        if (title === "") {
          if (line.startsWith("# ")) {
            title = parseTitle(line);
          }
        }
        lines.push(line);
      }
    }

    if (date !== null && title !== "" && !full) {
      break;
    }
  }
  await reader.cancel();

  return {
    title,
    date,
    tags,
    body,
  } as PostData;
}

export function parsePostName(path: string) {
  let name = path;
  if (path.includes("/")) {
    const split = path.split("/");
    name = split[split.length - 1];
  }
  name = name.replace(".md", "");
  return name;
}
