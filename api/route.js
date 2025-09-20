export const config = {
  runtime: 'edge',
}

export default async function handler(req) {
  // ✅ Import + run key check (must be inside function for Edge runtime)
  const { checkMissingKeys } = await import('../lib/keyChecker.js')
  checkMissingKeys()

  if (req.method !== 'POST') {
    return new Response('Only POST requests are supported', { status: 405 })
  }

  let prompt = "default"
  try {
    const body = await req.json()
    if (body?.prompt) prompt = body.prompt
  } catch {
    return new Response('Invalid or missing JSON body', { status: 400 })
  }

  const { chooseModel } = await import('../lib/router.js')
  const model = await chooseModel(prompt)

  try {
    let aiResponse = "No response"

    if (model === 'openai') {
      const { callOpenAI } = await import('../lib/openai.js')
      aiResponse = await callOpenAI(prompt)
    } else if (model === 'llama') {
      const { callLLaMA } = await import('../callLLaMA.js')
      aiResponse = await callLLaMA(prompt)
    } else if (model === 'claude') {
      const { callClaude } = await import('../lib/claude.js')
      aiResponse = await callClaude(prompt)
    }

    const { logInteraction } = await import('../lib/logger.js')
    await logInteraction({ prompt, model, success: true })

    return new Response(
      JSON.stringify({
        model,
        response: aiResponse,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  } catch (err) {
    const { logInteraction } = await import('../lib/logger.js')
    await logInteraction({ prompt, model, success: false })

    return new Response(
      JSON.stringify({ error: "Model failed", details: err.message }),
      { status: 500 }
    )
  }
}
