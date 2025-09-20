export function checkMissingKeys() {
    const requiredKeys = {
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
      REPLICATE_API_TOKEN: process.env.REPLICATE_API_TOKEN,
      ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    };
  
    const missing = Object.entries(requiredKeys)
      .filter(([_, value]) => !value)
      .map(([key]) => key);
  
    if (missing.length > 0) {
      console.warn(`⚠️ Warning: Missing the following environment variables: ${missing.join(', ')}`);
      console.warn("➡️  Please add them to your .env file to use all models.");
    } else {
      console.log("✅ All required API keys are present.");
    }
  }
  