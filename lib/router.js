export async function chooseModel(prompt) {
  const lower = prompt.toLowerCase();

  const isCreative = (
    lower.includes("story") ||
    lower.includes("write") ||
    lower.includes("poem") ||
    lower.includes("fiction")
  );

  const isAnalytical = (
    lower.includes("analyze") ||
    lower.includes("explain") ||
    lower.includes("summarize") ||
    lower.length > 300
  );

  if (isCreative) return "llama";       // good for generative tasks
  if (isAnalytical) return "claude";    // good for reasoning / long-form
  return "openai";                      // default fallback
}
