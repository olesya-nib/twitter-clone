import { Schema, model, models, Model } from "mongoose";

export interface ITweet {
  content: string;
  author: string;
  upvotes: number;
  downvotes: number;
  likedBy: string[];
  createdAt: Date;
  updatedAt: Date;
}

const TweetSchema = new Schema<ITweet>(
  {
    content: {
      type: String,
      required: true,
      maxlength: [280, "Content must be less than 280 characters"],
    },
    author: { type: String, default: "Anonymous" },
    upvotes: { type: Number, default: 0 },
    downvotes: { type: Number, default: 0 },
    likedBy: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const Tweet: Model<ITweet> =
  (models.Tweet as Model<ITweet>) ?? model<ITweet>("Tweet", TweetSchema);
