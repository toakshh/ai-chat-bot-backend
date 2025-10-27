
const defaultConfig = {
    model: "llama-3.1-8b-instant",
    temperature: 0.7,
    max_tokens: 256,
    top_p: 1,
    frequency_penalty: 0,
    presence_penalty: 0
}
export const callGropAPI = async (prompt, config = defaultConfig) => {
    try {
        const res = await fetch(process.env.GROQ_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: config.model,
                messages: [{ role: "user", content: prompt }],
                temperature: config.temperature,
                max_tokens: config.max_tokens,
                top_p: config.top_p,
                frequency_penalty: config.frequency_penalty,
                presence_penalty: config.presence_penalty
            })
        })
        const data = await res.json()
        return data
    } catch (error) {
        console.log("call Groq API failed ", error)
        return { error: error.message }
    }
}