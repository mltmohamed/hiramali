/** Limite le nombre de requêtes par adresse sur une fenêtre glissante (en mémoire). */
export function createRateLimiter({ max = 5, windowMs = 10 * 60_000, now = Date.now } = {}) {
  const hits = new Map();

  return function isAllowed(key) {
    const limit = now() - windowMs;
    for (const [other, times] of hits) {
      if (times.at(-1) <= limit) hits.delete(other);
    }
    const recent = (hits.get(key) ?? []).filter((time) => time > limit);
    if (recent.length >= max) return false;
    hits.set(key, [...recent, now()]);
    return true;
  };
}
