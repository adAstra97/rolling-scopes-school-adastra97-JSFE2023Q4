export const mockCard = {
  kind: 'youtube#video',
  id: '123',
  snippet: {
    publishedAt: '2023-01-01T00:00:00Z',
    title: 'Test Video',
    description: 'Description of the test video',
    thumbnails: {
      medium: {
        url: 'http://example.com/thumbnail.jpg',
      },
      high: {
        url: 'http://example.com/thumbnail.jpg',
      },
    },
    tags: [],
  },
  statistics: {
    viewCount: '100',
    likeCount: '50',
    favoriteCount: '20',
    commentCount: '30',
  },
};
