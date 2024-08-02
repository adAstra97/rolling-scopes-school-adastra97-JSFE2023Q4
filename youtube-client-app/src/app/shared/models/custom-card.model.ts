export interface ICustomCard {
  id: string;
  snippet: ICustomSnippet;
  imageUrl: string;
  videoUrl: string;
  statistics: ICustomStatistics;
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
