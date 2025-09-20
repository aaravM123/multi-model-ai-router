import fetch from "node-fetch";

export async function callClaude(prompt) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  // Use mock response if no valid API key
  if (!apiKey || apiKey === "dummy-placeholder-key") {
    return `Mock Claude response to: "${prompt}" (No valid API key provided)`;
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-3-sonnet-20240229",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 300,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return `Claude API error: ${data?.error?.message || JSON.stringify(data)}`;
    }

    return data?.content?.[0]?.text || "Claude gave an empty response.";
  } catch (err) {
    return `Claude request failed: ${err.message}`;
  }
}
