import { normalizeQuestion } from "./normalizeQuestion";

const MINIMUM_SCORE = 8;

function normalize(value) {
  if (typeof value !== "string") return "";
  return normalizeQuestion(value).trim();
}

function getWords(value) {
  return value.split(/\s+/).filter(Boolean);
}

function includesPhrase(text, phrase) {
  return ` ${text} `.includes(` ${phrase} `);
}

function matchesKeyword(question, keyword) {
  const normalizedKeyword = normalize(keyword);

  if (!normalizedKeyword) return false;

  // Keyword berupa frasa.
  if (normalizedKeyword.includes(" ")) {
    return includesPhrase(question, normalizedKeyword);
  }

  const questionWords = getWords(question);

  return questionWords.some((word) => {
    if (word === normalizedKeyword) return true;

    // Mengakomodasi variasi kata seperti ukir dan ukiran.
    return (
      Math.min(word.length, normalizedKeyword.length) >= 4 &&
      (
        word.startsWith(normalizedKeyword) ||
        normalizedKeyword.startsWith(word)
      )
    );
  });
}

export function matchScenario(question, scenarios = []) {
  const normalizedQuestion = normalize(question);

  if (!normalizedQuestion || !Array.isArray(scenarios)) {
    return null;
  }

  let bestMatch = null;
  let highestScore = 0;

  for (const scenario of scenarios) {
    if (!scenario || scenario.enabled === false) continue;

    let triggerScore = 0;
    let matchedKeywords = 0;
    let specificity = 0;

    const triggers = Array.isArray(scenario.triggers)
      ? scenario.triggers
      : [];

    const keywords = Array.isArray(scenario.keywords)
      ? scenario.keywords
      : [];

    // Pencocokan trigger.
    for (const trigger of triggers) {
      const normalizedTrigger = normalize(trigger);

      if (!normalizedTrigger) continue;

      if (normalizedQuestion === normalizedTrigger) {
        triggerScore = Math.max(triggerScore, 100);
        specificity = Math.max(specificity, normalizedTrigger.length);
      } else if (
        includesPhrase(normalizedQuestion, normalizedTrigger)
      ) {
        triggerScore = Math.max(triggerScore, 60);
        specificity = Math.max(specificity, normalizedTrigger.length);
      }
    }

    // Pencocokan keyword.
    const uniqueKeywords = new Set(
      keywords.map(normalize).filter(Boolean),
    );

    for (const keyword of uniqueKeywords) {
      if (matchesKeyword(normalizedQuestion, keyword)) {
        matchedKeywords += 1;
      }
    }

    // Batasi kontribusi keyword agar tidak mendominasi trigger.
    const keywordScore = Math.min(matchedKeywords, 5) * 5;

    const totalScore = triggerScore + keywordScore;

    if (
      totalScore > highestScore ||
      (
        totalScore === highestScore &&
        specificity > (bestMatch?.specificity ?? 0)
      )
    ) {
      highestScore = totalScore;

      bestMatch = {
        ...scenario,
        specificity,
      };
    }
  }

  if (!bestMatch || highestScore < MINIMUM_SCORE) {
    return null;
  }

  const { specificity, ...scenario } = bestMatch;

  return {
    scenario,
    score: highestScore,
  };
}