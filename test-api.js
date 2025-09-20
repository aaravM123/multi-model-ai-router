// Simple test script for your API
async function testAPI() {
  const testPrompts = [
    "Hello, how are you?", // Should use OpenAI
    "Write me a short story about a robot", // Should use LLaMA
    "What is 2+2?", // Should use OpenAI
    "Create a poem about the ocean" // Should use LLaMA
  ];

  for (const prompt of testPrompts) {
    console.log(`\n--- Testing: "${prompt}" ---`);
    
    try {
      const response = await fetch('http://localhost:3000/api/route', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      console.log(`Model used: ${data.model}`);
      console.log(`Response: ${data.response.substring(0, 100)}...`);
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
  }
}

// Run the test if this file is executed directly
if (typeof window === 'undefined') {
  testAPI();
} 