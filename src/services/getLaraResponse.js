import { matchScenario } from "../data/lara/matchScenario";
import { LARA_FALLBACK } from "../data/lara/fallback";
import { LARA_SOURCES } from "../data/lara/sources";
import { DESTINATION_SCENARIOS } from "../data/lara/scenarios/destinations";

export function getLaraResponse(question) {
  const result = matchScenario(question, DESTINATION_SCENARIOS);

  if (!result) {
    return {
      type: "fallback",
      answer: LARA_FALLBACK.uncertain,
      sources: [],
    };
  }

  const scenario = result.scenario;

  const sources = scenario.sources
    .map((sourceId) => LARA_SOURCES[sourceId])
    .filter(Boolean);

  if (sources.length === 0) {
    return {
      type: "fallback",
      answer: LARA_FALLBACK.uncertain,
      sources: [],
    };
  }

  return {
    type: "answer",
    answer: scenario.answer.trim(),
    category: scenario.category,
    title: scenario.title,
    sources,
    related: scenario.related || [],
  };
}