import { normalizeQuestion } from "./normalizeQuestion";

export function matchScenario(question, scenarios) {
  const normalizedQuestion = normalizeQuestion(question);

  if (!normalizedQuestion) {
    return null;
  }

  let bestMatch = null;
  let highestScore = 0;

  for (const scenario of scenarios) {
    let score = 0;

    const triggers = scenario.triggers || [];
    const keywords = scenario.keywords || [];

    for (const trigger of triggers) {
      const normalizedTrigger = normalizeQuestion(trigger);

      if (normalizedQuestion === normalizedTrigger) {
        score += 10;
      } else if (normalizedQuestion.includes(normalizedTrigger)) {
        score += 7;
      } else if (normalizedTrigger.includes(normalizedQuestion)) {
        score += 4;
      }
    }

    for (const keyword of keywords) {
      const normalizedKeyword = normalizeQuestion(keyword);

      if (normalizedQuestion.includes(normalizedKeyword)) {
        score += 2;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = scenario;
    }
  }

  if (highestScore < 4) {
    return null;
  }

  return {
    scenario: bestMatch,
    score: highestScore,
  };
}