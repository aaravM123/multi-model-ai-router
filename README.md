# Smart AI Edge Router

A Vercel Edge Function that intelligently routes prompts between OpenAI and LLaMA models based on content type.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create a `.env` file** in the project root:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   REPLICATE_API_TOKEN=your_replicate_token_here
   ```

3. **Get your API keys:**
   - OpenAI API key: https://platform.openai.com/api-keys
   - Replicate API token: https://replicate.com/account/api-tokens

## Running Locally

1. **Start the development server:**
   ```bash
   vercel dev
   ```

2. **Test the API:**
   ```bash
   node test-api.js
   ```

   Or use curl:
   ```bash
   curl -X POST http://localhost:3000/api/route \
     -H "Content-Type: application/json" \
     -d '{"prompt": "Write me a story"}'
   ```

## How it Works

- **Short/Simple prompts** → Uses OpenAI (faster, cheaper)
- **Creative/Long prompts** → Uses LLaMA 3 (better for creative tasks)

The router automatically chooses based on:
- Keywords: "story", "write", "poem", "fiction"
- Length: Prompts > 200 characters

## Deployment

1. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

2. **Add environment variables** in your Vercel project settings:
   - `OPENAI_API_KEY`
   - `REPLICATE_API_TOKEN`

## Troubleshooting

- **FUNCTION_INVOCATION_FAILED**: Usually means missing environment variables
- **Mock responses**: Appears when API keys are missing (app still works)
- **Timeouts**: LLaMA predictions can take up to 30 seconds

## Files

- `api/route.js` - Main API endpoint
- `lib/router.js` - Model selection logic
- `lib/openai.js` - OpenAI API integration
- `callLLaMA.js` - Replicate/LLaMA API integration
- `test-api.js` - Local testing script 