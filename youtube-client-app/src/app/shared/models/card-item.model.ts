export interface ICardItem {
  kind: string;
  etag?: string;
  id: string | { kind: string; videoId: string };
  snippet: ISnippet;
  statistics: IStatistics;
}

interface ISnippet {
  publishedAt: string;
  channelId?: string;
  title: string;
  description: string;
  thumbnails: IThumbnails;
  channelTitle?: string;
  tags: string[];
  categoryId?: string;
  liveBroadcastContent?: string;
  defaultLanguage?: string;
  localized?: ILocalized;
  defaultAudioLanguage?: string;
  videoUrl?: string;
}

interface IThumbnailItem {
  url: string;
  width?: number;
  height?: number;
}

interface IThumbnails {
  default?: IThumbnailItem;
  medium: IThumbnailItem;
  high: IThumbnailItem;
  standard?: IThumbnailItem;
  maxres?: IThumbnailItem;
}

interface ILocalized {
  title: string;
  description: string;
}

interface IStatistics {
  viewCount: string;
  likeCount: string;
  dislikeCount?: string;
  favoriteCount: string;
  commentCount: string;
}
