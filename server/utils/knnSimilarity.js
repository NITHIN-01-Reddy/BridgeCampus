/**
 * server/utils/knnSimilarity.js
 *
 * Shared KNN building blocks for skill-based matching (mentors, alumni, etc).
 * This mirrors the normalize -> vectorize -> Euclidean-distance approach used
 * in knnRecommendationModule.js, applied here as KNN *ranking/retrieval*
 * (find the K closest people to a query point) rather than KNN
 * *classification* (predict a label by majority vote). Same underlying
 * algorithm, different application — this is the standard pattern behind
 * "people similar to you" style recommenders.
 *
 * See server/docs/KNN_RECOMMENDATION_ENGINE.md for the full write-up.
 */

/**
 * Turn a comma-separated skills string into a clean array of lowercase,
 * trimmed, de-duplicated tags. Safe against null/undefined/empty input.
 */
export const parseSkills = (skillsString = "") => {
  if (!skillsString || typeof skillsString !== "string") return [];
  return [
    ...new Set(
      skillsString
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
    ),
  ];
};

/**
 * Build a shared vocabulary (sorted unique skill list) from a set of
 * skill-array inputs. Every profile is vectorized against this same
 * vocabulary so distances are computed on a like-for-like basis.
 */
export const buildVocabulary = (skillArrays = []) => {
  const vocab = new Set();
  skillArrays.forEach((skills) => skills.forEach((s) => vocab.add(s)));
  return [...vocab].sort();
};

/**
 * Convert a skill array into a binary feature vector over the vocabulary:
 * 1 if the profile has that skill, 0 otherwise.
 */
export const toVector = (skills, vocabulary) => {
  const skillSet = new Set(skills);
  return vocabulary.map((skill) => (skillSet.has(skill) ? 1 : 0));
};

/**
 * Standard Euclidean distance between two equal-length vectors.
 */
export const euclideanDistance = (v1, v2) => {
  let sum = 0;
  for (let i = 0; i < v1.length; i++) {
    sum += (v1[i] - v2[i]) ** 2;
  }
  return Math.sqrt(sum);
};

/**
 * Rank a list of candidates by K-nearest-neighbor similarity to a query
 * skill set, using binary skill vectors + Euclidean distance.
 *
 * @param {string} querySkillsString  - the student's raw `skills` field (CSV string)
 * @param {Array}  candidates         - array of documents (mentors/alumni/etc)
 * @param {Object} options
 * @param {(candidate) => string} options.getSkills - extracts the candidate's raw skills string
 * @param {number} options.k          - how many top matches to return (default 5)
 * @returns {Array<{ item: any, score: number, sharedSkills: string[] }>}
 *          sorted descending by score (0-100), highest similarity first
 */
export const knnRankBySkills = (
  querySkillsString,
  candidates,
  { getSkills, k = 5 } = {}
) => {
  const querySkills = parseSkills(querySkillsString);

  // Build one shared vocabulary across the query + every candidate so all
  // vectors live in the same space.
  const allSkillArrays = [
    querySkills,
    ...candidates.map((c) => parseSkills(getSkills(c))),
  ];
  const vocabulary = buildVocabulary(allSkillArrays);
  const queryVector = toVector(querySkills, vocabulary);

  const ranked = candidates.map((candidate) => {
    const candidateSkills = parseSkills(getSkills(candidate));
    const candidateVector = toVector(candidateSkills, vocabulary);

    const distance = euclideanDistance(queryVector, candidateVector);

    // Max possible distance between this pair is sqrt(|A| + |B|), reached
    // when they share zero skills. Used to turn distance into an intuitive
    // 0-100 similarity percentage, same pattern as the placement KNN engine.
    const maxDistance = Math.sqrt(querySkills.length + candidateSkills.length);
    const score =
      maxDistance === 0
        ? 0
        : Math.max(0, Math.min(100, Math.round((1 - distance / maxDistance) * 100)));

    const sharedSkills = candidateSkills.filter((s) => querySkills.includes(s));

    return { item: candidate, score, sharedSkills, distance };
  });

  // Sort ascending by distance (= descending similarity) and take the K
  // nearest neighbors — this IS the "KNN" step.
  ranked.sort((a, b) => a.distance - b.distance);

  return ranked.slice(0, k).map(({ item, score, sharedSkills }) => ({
    item,
    score,
    sharedSkills,
  }));
};