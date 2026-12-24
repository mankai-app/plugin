import type { Chapter, ChapterImage, DetailedManga } from "../utils/models.ts";

async function getChapter(
  manga: DetailedManga,
  chapter: Chapter,
): Promise<ChapterImage[]> {
  // TODO: Return the chapter's pages in reading order as objects with a url.
  console.log(`Retrieving chapter ${chapter.id} for manga ${manga.title}`);
}

export default getChapter;
