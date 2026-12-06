type UserAvatarProps = {
  username: string;
  size?: "default" | "small";
};

const avatarColors = [
  "bg-red-600",
  "bg-orange-600",
  "bg-amber-600",
  "bg-green-600",
  "bg-teal-600",
  "bg-cyan-600",
  "bg-blue-600",
  "bg-indigo-600",
  "bg-violet-600",
  "bg-purple-600",
  "bg-pink-600",
  "bg-rose-600",
];

export default function UserAvatar({
  username,
  size = "default",
}: UserAvatarProps) {
  const words = username.trim().split(/\s+/).filter(Boolean);
  const initials =
    words.length > 1
      ? words
          .slice(0, 2)
          .map((word) => word[0])
          .join("")
      : (words[0]?.[0] ?? "?");
  const usernameHash = Array.from(username.trim().toLowerCase()).reduce(
    (hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0,
    0,
  );
  const backgroundColor = avatarColors[usernameHash % avatarColors.length];
  const sizeClass =
    size === "small" ? "h-5 w-5 text-[10px]" : "h-7 w-7 text-xs";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold uppercase text-white ${sizeClass} ${backgroundColor}`}
    >
      {initials}
    </span>
  );
}
