export interface ICustomCard {
  kind: string;
  id: string;
  snippet: ICustomSnippet;
  statistics: ICustomStatistics;
  tags: string[];
}

interface ICustomSnippet {
  title: string;
  description?: string;
  videoUrl: string;
  publishedAt: string;
  thumbnails: ICustomThumbnails;
}

interface ICustomThumbnails {
  high: ICustomThumbnailItem;
  medium: ICustomThumbnailItem;
}
interface ICustomThumbnailItem {
  url: string;
  width?: number;
  height?: number;
}

interface ICustomStatistics {
  viewCount: string;
  likeCount: string;
  dislikeCount: string;
  favoriteCount: string;
  commentCount: string;
}
