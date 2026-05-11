export function buildPrompt({ topic, tone, audience, type }) {
  const typeInstructions = {
    blog: `Write a compelling, well-structured blog post with:
- An engaging headline (H1)
- A hook introduction (2-3 sentences that grab attention)
- 3–4 informative sections with bold subheadings
- Practical, specific advice or insights in each section
- A conclusion with a clear call-to-action
Use markdown formatting with ## for subheadings and **bold** for key terms.`,

    email: `Write a professional email with:
- Subject line on the first line prefixed exactly as "Subject: ..."
- A warm, contextual greeting
- A concise opening that states the purpose immediately
- A clear value proposition or request in the body (2–3 paragraphs)
- A specific call-to-action
- A professional sign-off
Format it exactly as a real email would appear.`,

    social: `Write 3 distinct social media captions labeled clearly:

**LinkedIn:** (professional tone, storytelling, 150–250 words, end with a question to drive comments)
**Twitter/X:** (punchy hook, max 280 characters, 3–5 relevant hashtags)
**Instagram:** (conversational, relatable, emojis used tastefully, 5–8 hashtags at the end)

Each should feel native to its platform — not copy-pasted between them.`,

    summary: `Write a crisp executive summary structured as:
- **Overview:** One powerful sentence that encapsulates the entire topic
- **Key Points:** Exactly 3 bullet points, each starting with a bold term
- **Why It Matters:** One sentence on the broader implication or opportunity
- **Recommended Action:** One clear, specific next step

Keep the entire summary under 200 words. Every word should earn its place.`,

    ad: `Write 3 high-converting ad copy variations labeled clearly:

**Google Search Ad:**
Headline 1 (max 30 chars): ...
Headline 2 (max 30 chars): ...
Description (max 90 chars): ...

**Facebook/Meta Ad:**
Headline: ...
Primary Text: (2 sentences — hook + benefit)
CTA: ...

**Display Banner:**
Hook (5 words max): ...
Supporting line (1 sentence): ...
Button text (3 words max): ...`,
  };

  return `You are a world-class content strategist, copywriter, and brand voice expert with 15 years of experience across B2B SaaS, media, and consumer brands.

TASK:
${typeInstructions[type] || typeInstructions.blog}

PARAMETERS:
- Topic: "${topic}"
- Tone: ${tone}
- Target Audience: ${audience}

QUALITY STANDARDS:
- The tone must be unmistakably ${tone.toLowerCase()} from the very first sentence
- Write as if you deeply understand ${audience} — their language, pain points, and aspirations
- Be specific and concrete — avoid clichés, buzzwords, and generic statements
- Every sentence must add value; cut anything that doesn't
- Do NOT add preamble like "Here's your content:" — begin the content immediately
- Output must be publication-ready, requiring minimal editing`;
}

export async function generateContent(prompt) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("API key not found. Please add VITE_GROQ_API_KEY to your .env file.");
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1200,
      temperature: 0.75,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Request failed (${response.status})`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || "";
}