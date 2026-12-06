import mongoose, { Schema, model, models, Model } from "mongoose";

export interface ITweet {
  content: string;
  hashtags: string[];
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
    hashtags: { type: [String], default: [], index: true },
    author: { type: String, default: "Anonymous" },
    upvotes: { type: Number, default: 0 },
    downvotes: { type: Number, default: 0 },
    likedBy: { type: [String], default: [] },
  },
  { timestamps: true },
);

const cachedTweetModel = models.Tweet as Model<ITweet> | undefined;
if (cachedTweetModel && !cachedTweetModel.schema.path("hashtags")) {
  mongoose.deleteModel("Tweet");
}

export const Tweet: Model<ITweet> =
  (models.Tweet as Model<ITweet>) ?? model<ITweet>("Tweet", TweetSchema);
