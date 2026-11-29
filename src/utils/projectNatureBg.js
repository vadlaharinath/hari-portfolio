import NATURE_BACKGROUND_POOL from "../data/natureBackgroundPool.js";

/**
 * Deterministic 32-bit FNV-1a string hash.
 * Ensures the same project ID/identifier always resolves to the same index.
 */
function hashIdentifier(value) {
  const str = String(value ?? "project");
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Matches an explicit theme string against pool `theme` or `aliases`.
 */
function findByTheme(themeName, pool) {
  if (!themeName || typeof themeName !== "string") return null;
  const normalized = themeName.trim().toLowerCase();
  return (
    pool.find(
      (bg) =>
        bg.theme.toLowerCase() === normalized ||
        bg.aliases?.some((alias) => alias.toLowerCase() === normalized)
    ) || null
  );
}

/**
 * Scores pool backgrounds against project title, description, category, and technologies.
 */
function findByMetadataKeywords(project, pool) {
  const haystack = [
    project.title,
    project.description,
    project.category,
    ...(Array.isArray(project.technologies) ? project.technologies : []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (!haystack) return null;

  let bestBg = null;
  let bestScore = 0;

  for (const bg of pool) {
    if (!Array.isArray(bg.keywords)) continue;
    let score = 0;
    for (const kw of bg.keywords) {
      if (haystack.includes(kw.toLowerCase())) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestBg = bg;
    }
  }

  return bestScore > 0 ? bestBg : null;
}

/**
 * Resolves a single project's nature background deterministically:
 * 1. Explicit `natureTheme` or `backgroundCategory`
 * 2. Metadata keyword match (title, description, technologies, category)
 * 3. Deterministic hash of `project.id` (or `project.title`)
 */
export function resolveSingleProjectBackground(
  project,
  pool = NATURE_BACKGROUND_POOL
) {
  if (!pool || pool.length === 0) return null;
  if (!project) return pool[0];

  // Priority 1: Manual theme override
  const explicitTheme = project.natureTheme || project.backgroundCategory;
  const explicitMatch = findByTheme(explicitTheme, pool);
  if (explicitMatch) return explicitMatch;

  // Priority 2: Metadata keyword match
  const keywordMatch = findByMetadataKeywords(project, pool);
  if (keywordMatch) return keywordMatch;

  // Priority 3: Deterministic hash based on stable identifier (never array index)
  const stableId = project.id ?? project.title ?? "default-project";
  const index = hashIdentifier(stableId) % pool.length;
  return pool[index];
}

/**
 * Assigns nature backgrounds to an entire list of projects deterministically
 * while preventing adjacent cards (and infinite-loop wrap-around) from sharing
 * the exact same background whenever pool.length >= 2.
 */
export function assignProjectBackgrounds(
  projects,
  pool = NATURE_BACKGROUND_POOL
) {
  if (!Array.isArray(projects) || projects.length === 0) return [];
  if (!Array.isArray(pool) || pool.length === 0) return projects.map(() => null);

  const assigned = [];

  for (let i = 0; i < projects.length; i += 1) {
    const project = projects[i];
    const hasExplicitOverride = Boolean(
      findByTheme(project?.natureTheme || project?.backgroundCategory, pool)
    );

    let chosen = resolveSingleProjectBackground(project, pool);

    // Avoid matching previous card's background when pool has alternatives
    if (!hasExplicitOverride && pool.length > 1 && i > 0) {
      const prevBg = assigned[i - 1];
      if (chosen.id === prevBg.id) {
        const startIdx = pool.findIndex((bg) => bg.id === chosen.id);
        const step = (hashIdentifier(project?.id ?? project?.title ?? i) % (pool.length - 1)) + 1;
        chosen = pool[(startIdx + step) % pool.length];
      }
    }

    // For the last card in an infinite slider, also avoid colliding with the first card
    if (
      !hasExplicitOverride &&
      pool.length > 2 &&
      projects.length > 2 &&
      i === projects.length - 1
    ) {
      const prevBg = assigned[i - 1];
      const firstBg = assigned[0];
      if (chosen.id === prevBg.id || chosen.id === firstBg.id) {
        const alt = pool.find((bg) => bg.id !== prevBg.id && bg.id !== firstBg.id);
        if (alt) chosen = alt;
      }
    }

    assigned.push(chosen);
  }

  return assigned;
}
