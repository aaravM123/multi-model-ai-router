export async function callLLaMA(prompt) {
  try {
    const REPLICATE_API_TOKEN = process.env.REPLICATE_API_TOKEN;
    
    if (!REPLICATE_API_TOKEN) {
      console.warn("REPLICATE_API_TOKEN not found, using mock response");
      return `Mock LLaMA response to: "${prompt}"`;
    }

    const response = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Authorization": `Token ${REPLICATE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        version: "meta/meta-llama-3-8b-instruct",
        input: {
          prompt: prompt,
          max_new_tokens: 512,
          prompt_template: "<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n\nYou are a helpful assistant.<|eot_id|><|start_header_id|>user<|end_header_id|>\n\n{prompt}<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n\n"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Replicate API error: ${response.status} ${response.statusText}`);
    }

    const prediction = await response.json();
    
    // Poll for the result
    let result = null;
    let attempts = 0;
    const maxAttempts = 30; // 30 seconds max wait
    
    while (attempts < maxAttempts) {
      const statusResponse = await fetch(prediction.urls.get, {
        headers: {
          "Authorization": `Token ${REPLICATE_API_TOKEN}`,
        }
      });
      
      if (!statusResponse.ok) {
        throw new Error(`Failed to check prediction status: ${statusResponse.status}`);
      }
      
      const statusData = await statusResponse.json();
      
      if (statusData.status === "succeeded") {
        result = statusData.output;
        break;
      } else if (statusData.status === "failed") {
        throw new Error(`Prediction failed: ${statusData.error}`);
      }
      
      // Wait 1 second before next check
      await new Promise(resolve => setTimeout(resolve, 1000));
      attempts++;
    }
    
    if (!result) {
      throw new Error("Prediction timed out");
    }
    
    return Array.isArray(result) ? result.join("") : result;
    
  } catch (error) {
    console.error("LLaMA API error:", error.message);
    // Fallback to mock response
    return `Mock LLaMA response to: "${prompt}" (Error: ${error.message})`;
  }
}
