
export function getRandomCategory(categories) {
  const randomIndex = Math.floor(Math.random() * categories.length);
  return randomIndex;
}

export function getRandomChallenge(challenges, categoryId, previousChallengeId = null) {
  const categoryChallenges = challenges.filter(
    (challenge) => challenge.categoryId === categoryId
  );

  if (categoryChallenges.length === 0) {
    return null;
  }

  let availableChallenges = categoryChallenges.filter(
    (challenge) => challenge.id !== previousChallengeId
  );

  // If there is only one challenge, allow it to be selected again.
  if (availableChallenges.length === 0) {
    availableChallenges = categoryChallenges;
  }

  const randomIndex = Math.floor(
    Math.random() * availableChallenges.length
  );

  return availableChallenges[randomIndex];
}
