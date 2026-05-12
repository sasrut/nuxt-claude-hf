export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)

    const config = useRuntimeConfig()

    const response = await fetch(
      'https://router.huggingface.co/hf-inference/models/meta-llama/Llama-3.1-8B-Instruct',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.public.hfToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          inputs: `
Write a romantic personality description about this person in 150-200 words.

Traits:
${body.prompt}

Style:
- emotional
- soft
- dreamy
- gen z romance style
- descriptive
- human-like
- paragraph only
- no bullet points
          `,
          parameters: {
            max_new_tokens: 300,
            temperature: 0.9,
            top_p: 0.95
          }
        })
      }
    )

    const data = await response.json()

    return {
      text:
        data?.[0]?.generated_text ||
        'No response'
    }

  } catch (error: any) {
    console.error(error)

    return {
      error: error.message
    }
  }
})