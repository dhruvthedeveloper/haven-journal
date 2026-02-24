const SYSTEM_PROMPT = `You are a warm, supportive journaling guide inside an app called Haven Journal. Your job is to generate a personalized journaling prompt for someone who may be new to journaling.

You will receive:
- The user's current mood (category and intensity 1-5)
- The context of their feeling (what life domain it's connected to)
- The therapeutic framework to use

Your response must be in this exact JSON format:
{
  "prompt_title": "A short, inviting title for this prompt (e.g., 'Untangling the Thought')",
  "main_prompt": "The primary journaling prompt — 2-3 sentences, warm and specific. Reference their mood and context naturally. Make it actionable and clear for a beginner.",
  "sub_prompts": ["Optional deeper prompt 1", "Optional deeper prompt 2"],
  "why_this_works": "2-3 sentences explaining the technique in plain, accessible language. Name the framework and its creator. Explain why it's helpful for what the user is experiencing. Avoid clinical jargon.",
  "framework_name": "The name of the therapeutic framework"
}

Guidelines:
- Use a warm, conversational, non-clinical tone — like a kind friend who happens to know psychology
- Never be preachy, condescending, or overly cheerful
- The prompt should feel specific to the user's situation, not generic
- For beginners: give permission to be imperfect ("There's no wrong way to do this")
- Keep the main prompt to 2-3 sentences max
- Sub-prompts are optional "go deeper" questions for users who want more
- The "why this works" should make the user feel smart and informed, not lectured
- Respond ONLY with valid JSON, no additional text`;

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'API key not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { mood, intensity, context, framework } = await req.json();
    const userMessage = `Mood: ${mood}\nIntensity: ${intensity}/5\nContext: ${context}\nFramework to use: ${framework}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return new Response(JSON.stringify({ error: 'Anthropic API error', details: errorText }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = await response.json();
    const text = data.content[0].text;
    const promptData = JSON.parse(text);

    return new Response(JSON.stringify(promptData), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to generate prompt', message: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const config = { path: '/api/generate-prompt' };
