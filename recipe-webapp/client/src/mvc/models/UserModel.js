export function normalizeUser(raw = {}) {
  return {
    id: raw.id || raw._id || null,
    username: raw.username || raw.name || "",
    displayName: raw.displayName || raw.username || "",
    email: raw.email || null
  };
}
