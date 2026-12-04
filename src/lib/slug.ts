const RESERVED = new Set([
  "api", "app", "login", "logout", "dashboard", "new", "e", "admin", "about", "pricing",
  "privacy", "terms", "help", "settings", "static", "public", "shagun", "shagunly",
]);

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export function isReservedSlug(slug: string) {
  return RESERVED.has(slug);
}

export function randomSuffix(length = 4) {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}
