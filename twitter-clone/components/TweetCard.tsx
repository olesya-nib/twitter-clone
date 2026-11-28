import type { Tweet } from "@/types/tweet";

interface TweetCardProps {
  tweet: Tweet;
}

export default function TweetCard({ tweet }: TweetCardProps) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", margin: "10px" }}>
      <h3 style={{ fontWeight: "bold" }}>{tweet.title}</h3>
      <p>{tweet.body}</p>
      <p>
        👍 {tweet.reactions.likes} | 👎 {tweet.reactions.dislikes}
      </p>
      <p>
        Tags:{" "}
        {tweet.tags.map((t, i) => (
          <span key={i} style={{ color: "#1d9bf0", marginRight: "0.5rem" }}>
            #{t}
          </span>
        ))}
      </p>
    </div>
  );
}
