export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event)

        const config = useRuntimeConfig()

        const response = await fetch(
            'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell',
            {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${config.public.hfToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    inputs: body.prompt
                })
            }
        )

        const contentType =
            response.headers.get('content-type')

        // Handle JSON errors
        if (contentType?.includes('application/json')) {
            const json = await response.json()

            console.log('HF ERROR:', json)

            return {
                error: json.error
            }
        }

        // Convert image to base64
        const buffer = await response.arrayBuffer()

        const base64 = Buffer
            .from(buffer)
            .toString('base64')

        return {
            image: base64
        }

    } catch (error: any) {
        console.error(error)

        return {
            error:
                error.statusMessage || error.message
        }
    }
})