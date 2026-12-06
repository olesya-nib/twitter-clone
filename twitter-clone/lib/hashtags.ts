export type HashtagMatch = {
  start: number;
  end: number;
  text: string;
  hashtag: string;
};

export function normalizeHashtag(value: string): string | null {
  const hashtag = value.replace(/^#/, "").toLowerCase();
  return /^[\p{L}\p{N}_]+$/u.test(hashtag) ? hashtag : null;
}

export function findHashtags(text: string): HashtagMatch[] {
  return Array.from(text.matchAll(/#([\p{L}\p{N}_]+)/gu), (match) => ({
    start: match.index,
    end: match.index + match[0].length,
    text: match[0],
    hashtag: match[1].toLowerCase(),
  }));
}

export function extractHashtags(text: string): string[] {
  return Array.from(new Set(findHashtags(text).map(({ hashtag }) => hashtag)));
}
