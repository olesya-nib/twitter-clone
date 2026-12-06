export type Tweet = {
  _id: string;
  content: string;
  hashtags: string[];
  author: string;
  upvotes: number;
  downvotes: number;
  likedBy: string[];
  createdAt?: string;
  updatedAt?: string;
};

export interface TweetsResponse {
  posts: Tweet[];
  total: number;
  skip: number;
  limit: number;
}
