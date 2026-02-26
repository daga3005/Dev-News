export type Difficulty = 'junior' | 'mid' | 'senior';
export type ContentType = 'article' | 'video' | 'podcast';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
  techStack: string[];      // ['react', 'node', 'devops']
  difficulty: Difficulty;
  contentType: ContentType;
  readTimeMinutes: number;
  isTrending: boolean;
}
