import { asiaCaptionTags } from './instagram-asia-tags.js';
import { koreaCaptionTags } from './instagram-korea-tags.js';
import { latinCaptionTags } from './instagram-latam-tags.js';
import { usGlobalCaptionTags } from './instagram-us-global-tags.js';

const verifiedTags = new Map(Object.entries({
  ...asiaCaptionTags,
  ...koreaCaptionTags,
  ...latinCaptionTags,
  ...usGlobalCaptionTags,
}));

export function instagramCaptionTags(entry) {
  const tags = new Map();
  const observedTags = Array.isArray(entry.captionHashtags) ? entry.captionHashtags : verifiedTags.get(entry.id) ?? [];
  for (const value of observedTags) {
    if (typeof value !== 'string') continue;
    const tag = value.trim().replace(/^#/, '').normalize('NFC');
    if (/^[\p{L}\p{M}\p{N}_\p{Extended_Pictographic}\p{Emoji_Modifier}\u200D]{1,100}$/u.test(tag)) {
      const key = tag.toLowerCase();
      if (!tags.has(key)) tags.set(key, tag);
    }
  }
  return tags;
}
